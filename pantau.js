/* Pantau Pesanan: memantau status pesanan secara langsung.
   Invoice dibaca dari alamat (?inv=...), kontak dibaca dari penyimpanan perangkat ini,
   sehingga pembeli tidak perlu mengetik apa pun. Kontak tidak pernah ditaruh di alamat halaman. */
(function () {
  const POLL_MS = 8000;                 // jeda pengecekan
  const MAX_MS = 3 * 60 * 60 * 1000;    // berhenti otomatis setelah 3 jam
  const WARRANTY_LEFT_FIELD = "r_warranty_left";   // nama kolom sisa hari garansi di fungsi lookup_order
  const $ = id => document.getElementById(id);

  let current = null;       // { invoice, contact }
  let timer = null;
  let startedAt = 0;
  let lastStage = null;
  let active = false;

  /* ---------- tahap pesanan ---------- */
  function stageOf(row) {
    const st = row.r_status;
    const delivered = !!(row.r_delivered && String(row.r_delivered).trim());
    if (st === "Dibatalkan") return "cancelled";
    if (st === "Perlu Refund") return "refund";
    if (st === "Menunggu Pembayaran") return "waiting";
    if (delivered) return "delivered";
    return "preparing";   // lunas, admin sedang menyiapkan akun
  }

  function stepsFor(stage) {
    const paid = (state) => ({ state, title: "Pembayaran QRIS Terverifikasi", desc: "Pembayaran sudah diterima.", time: "" });
    const wait = { state: "", title: "Menunggu Pembayaran", desc: "Transfer sesuai nominal termasuk kode unik.", time: "" };
    if (stage === "waiting") return [
      { ...wait, state: "active" },
      { state: "", title: "Pembayaran Diterima", desc: "Otomatis terdeteksi setelah transfer.", time: "" },
      { state: "", title: "Admin Menyiapkan Akun", desc: "Akun disiapkan setelah pembayaran lunas.", time: "" },
      { state: "", title: "Akun Terkirim", desc: "Detail akun tampil di halaman ini.", time: "" }
    ];
    if (stage === "preparing") return [
      paid("done"),
      { state: "active", title: "Admin Sedang Menyiapkan Akun", desc: "Mohon tunggu, halaman ini terbarui otomatis.", time: "" },
      { state: "", title: "Akun Terkirim", desc: "Detail akun akan tampil di sini.", time: "" }
    ];
    if (stage === "delivered") return [
      paid("done"),
      { state: "done", title: "Akun Disiapkan", desc: "Akun sudah disiapkan oleh admin.", time: "" },
      { state: "done", title: "Akun Terkirim", desc: "Detail akun ada di bawah.", time: "" }
    ];
    if (stage === "refund") return [{ state: "active", title: "Perlu Refund", desc: "Hubungi admin untuk proses refund.", time: "" }];
    return [{ state: "active", title: "Pesanan Dibatalkan", desc: "Pesanan ini dibatalkan. Buat pesanan baru bila perlu.", time: "" }];
  }

  const LABELS = {
    waiting: "Menunggu Pembayaran",
    preparing: "Akun Sedang Disiapkan",
    delivered: "Akun Sudah Dikirim",
    refund: "Perlu Refund",
    cancelled: "Dibatalkan"
  };

  /* ---------- tampilan ---------- */
  function setLive(on, text) {
    const bar = $("liveBar");
    bar.style.display = "flex";
    $("liveBadge").classList.toggle("off", !on);
    $("liveText").textContent = text;
  }

  function render(row) {
    const stage = stageOf(row);
    const deadline = stage === "waiting" ? paymentDeadline(row, null) : null;
    const card = createOrderCardHTML({
      orderId: row.r_invoice, product: escHtml(row.r_product), buyer: "Pelanggan", channel: "Web",
      total: row.r_total, status: stage === "delivered" ? "sent" : "processing",
      statusLabel: LABELS[stage], steps: stepsFor(stage)
    });

    let extra = "";
    if (stage === "delivered") {
      extra = `
        ${warrantyHTML(row)}
        <div class="akun-grid">
          <div class="akun-box">
            <p style="font-weight:800;">📦 Detail akun Anda</p>
            <pre id="akunText">${escHtml(row.r_delivered)}</pre>
            <button type="button" class="pill-btn solid" id="copyAkunBtn">📋 Salin Detail Akun</button>
            <p style="font-size:.8rem;opacity:.8;margin-top:10px;">Simpan detail ini dengan aman. Jangan mengubah password akun.</p>
          </div>
          <div class="guide-box">
            <p style="font-weight:800;">📘 Petunjuk Pemakaian</p>
            <div id="usageGuideBody" style="font-size:.9rem;margin-top:8px;">Memuat petunjuk…</div>
          </div>
        </div>`;
    } else if (stage === "preparing") {
      extra = `<div class="wait-box">⏳ Pembayaran sudah diterima. Admin sedang menyiapkan akun Anda. Biarkan halaman ini terbuka, detail akun akan muncul sendiri.</div>`;
    } else if (stage === "waiting") {
      extra = (deadline ? countdownHTML(deadline) : "") + `<div class="info-box">Belum ada pembayaran terdeteksi. Setelah transfer, status berubah otomatis dalam beberapa detik. Sudah bayar tapi belum berubah? ${confirmButtonsHTML(row.r_invoice, row.r_product, row.r_total, false)}</div>`;
    } else if (stage === "refund") {
      extra = `<div class="info-box">Pesanan ini perlu direfund. Silakan hubungi admin lewat WhatsApp atau Discord.</div>`;
    }

    if (stage === "delivered" || stage === "preparing") {
      const claimMsg = `Halo Admin Asthapedia, saya ingin klaim garansi.\nInvoice: ${row.r_invoice}\nProduk: ${row.r_product}\nKendala: `;
      extra += `<a href="https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(claimMsg)}" target="_blank" rel="noopener noreferrer" class="pill-btn outline" style="display:flex;margin-top:12px;">🛡️ Klaim Garansi via WhatsApp</a>`;
    }

    $("pantauBody").innerHTML = card + extra;
    if (stage === "delivered") loadUsageGuide(row.r_product);
    const copyBtn = $("copyAkunBtn");
    if (copyBtn) copyBtn.addEventListener("click", () => {
      const text = $("akunText").textContent;
      if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
      showToast("Detail akun disalin");
    });
  }

  function warrantyHTML(row) {
    const left = row[WARRANTY_LEFT_FIELD];
    if (left === undefined || left === null || left === "") return "";
    const n = Math.floor(Number(left));
    return n > 0
      ? `<p class="garansi-line">🛡️ Sisa garansi: <strong>${n} hari</strong></p>`
      : `<p class="garansi-line">🛡️ Masa garansi sudah berakhir</p>`;
  }

  // Petunjuk pemakaian per produk diambil dari tabel products (kolom usage_guide)
  const guideCache = new Map();
  async function loadUsageGuide(productName) {
    const key = String(productName || "");
    let text = guideCache.get(key);
    if (text === undefined) {
      try {
        const rows = await sbSelect("products", `select=usage_guide&name=eq.${encodeURIComponent(key)}&limit=1`);
        text = rows && rows[0] && rows[0].usage_guide ? String(rows[0].usage_guide).trim() : "";
        guideCache.set(key, text);
      } catch (e) {
        text = "";   // gangguan sementara: tampilkan teks cadangan, coba lagi saat render berikutnya
      }
    }
    const body = $("usageGuideBody");
    if (!body) return;
    body.innerHTML = text
      ? `<div style="white-space:pre-wrap;">${escHtml(text)}</div>`
      : `<p>Belum ada petunjuk untuk produk ini. Tanyakan ke admin lewat WhatsApp atau Discord bila perlu.</p>`;
  }

  function renderChips() {
    const list = getLocalOrders();
    const box = $("pantauChips");
    if (list.length < 2) { box.innerHTML = ""; return; }
    box.innerHTML = list.map(o =>
      `<button type="button" class="pill-btn outline ${current && current.invoice === o.invoice ? "active" : ""}" data-inv="${escHtml(o.invoice)}">${escHtml(o.invoice)}</button>`
    ).join("");
    box.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
      const item = getLocalOrders().find(o => o.invoice === b.dataset.inv);
      if (item) { history.replaceState(null, "", "pantau.html?inv=" + encodeURIComponent(item.invoice)); start(item); }
    }));
  }

  function showContactForm(invoice, message) {
    stop();
    $("liveBar").style.display = "none";
    $("pantauBody").innerHTML = `
      <div class="pantau-form">
        <p style="font-weight:800;">Konfirmasi kontak pemesanan</p>
        <p style="font-size:.88rem;opacity:.85;">${message ? escHtml(message) : "Pesanan ini belum tersimpan di perangkat ini. Masukkan kontak yang Anda pakai saat memesan."}</p>
        <input type="text" id="pcInvoice" class="pill-input" placeholder="Nomor invoice" value="${escHtml(invoice || "")}" />
        <input type="text" id="pcContact" class="pill-input" placeholder="Nomor WhatsApp / username Telegram" />
        <button type="button" class="pill-btn solid" id="pcGo" style="width:100%;padding:12px;">📡 Mulai Pantau</button>
      </div>`;
    $("pcGo").addEventListener("click", () => {
      const inv = $("pcInvoice").value.trim().toUpperCase();
      const contact = $("pcContact").value.trim();
      if (!inv || !contact) return showToast("Isi invoice dan kontak");
      start({ invoice: inv, contact });
    });
  }

  function showEmpty() {
    stop();
    $("liveBar").style.display = "none";
    $("pantauBody").innerHTML = `
      <div class="empty-state">
        <div style="font-size:1.8rem;margin-bottom:8px;">📡</div>
        <strong>Belum ada pesanan di perangkat ini</strong>
        <p style="font-size:.85rem;margin:6px 0 12px;">Setelah Anda memesan di toko, pesanan akan muncul di sini dan dipantau otomatis.</p>
        <a href="katalog.html" class="pill-btn solid">🛒 Lihat Katalog</a>
        <a href="pesanan.html" class="pill-btn outline" style="margin-left:6px;">Cek dengan invoice</a>
      </div>`;
  }

  /* ---------- pemantauan ---------- */
  function stop() { active = false; clearTimeout(timer); timer = null; }

  async function fetchOnce() {
    try {
      const rows = await sbRpc("lookup_order", { p_invoice: current.invoice, p_contact: current.contact });
      if (!rows || !rows.length) return { notFound: true };
      return { row: rows[0] };
    } catch (e) {
      return { error: e.message || "Gagal terhubung" };
    }
  }

  function notify(stage) {
    if (stage === "preparing") showToast("✅ Pembayaran diterima. Admin menyiapkan akun Anda.");
    if (stage === "delivered") {
      showToast("🎉 Akun Anda sudah dikirim!");
      document.title = "✅ Akun siap — Asthapedia";
      try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (_) {}
    }
  }

  async function tick() {
    if (!active) return;
    if (Date.now() - startedAt > MAX_MS) {
      stop(); setLive(false, "Pemantauan berhenti. Tekan Perbarui untuk lanjut."); return;
    }
    if (document.hidden) { timer = setTimeout(tick, POLL_MS); return; }   // hemat kuota saat tab tidak dilihat

    const res = await fetchOnce();
    if (!active) return;

    if (res.notFound) {
      // Jangan mengulang: kontak yang salah akan dihitung sebagai percobaan gagal.
      showContactForm(current.invoice, "Pesanan tidak ditemukan dengan kontak tersebut. Periksa invoice dan kontak Anda.");
      return;
    }
    if (res.error) {
      if (/terlalu banyak/i.test(res.error)) { stop(); setLive(false, "Terlalu banyak percobaan. Coba lagi 15 menit lagi."); return; }
      setLive(false, "Koneksi terganggu, mencoba lagi…");
      timer = setTimeout(tick, POLL_MS);
      return;
    }

    const row = res.row;
    const stage = stageOf(row);
    if (lastStage && stage !== lastStage) notify(stage);
    lastStage = stage;
    render(row);
    saveLocalOrder(current.invoice, current.contact);

    const now = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    if (stage === "delivered" || stage === "cancelled" || stage === "refund") {
      stop(); setLive(false, "Selesai • diperbarui " + now); return;
    }
    setLive(true, "Memantau langsung • diperbarui " + now);
    timer = setTimeout(tick, POLL_MS);
  }

  function start(target) {
    stop();
    current = { invoice: String(target.invoice).toUpperCase().trim(), contact: target.contact || "" };
    if (!current.contact) { showContactForm(current.invoice); return; }
    lastStage = null;
    startedAt = Date.now();
    active = true;
    document.title = "Pantau Pesanan — Asthapedia";
    $("pantauBody").innerHTML = `<p style="opacity:.8;">Memuat status pesanan…</p>`;
    setLive(true, "Memuat…");
    renderChips();
    tick();
  }

  /* ---------- awal ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    $("refreshBtn").addEventListener("click", () => { if (current) start(current); });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && active) { clearTimeout(timer); tick(); }   // segarkan langsung saat tab dibuka lagi
    });

    const inv = (new URLSearchParams(location.search).get("inv") || "").trim().toUpperCase();
    const locals = getLocalOrders();
    if (inv) {
      const hit = locals.find(o => o.invoice.toUpperCase() === inv);
      start(hit || { invoice: inv, contact: "" });
    } else if (locals.length) {
      start(locals[0]);
    } else {
      showEmpty();
    }
  });
})();
