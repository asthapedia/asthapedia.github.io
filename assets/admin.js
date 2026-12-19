/* Panel admin: login, rekap, kelola produk, pesanan, pengeluaran, pengaturan */
const $ = id => document.getElementById(id);
let rekapOrders = [];
let rekapExpenses = [];

/* ---------- tanggal (zona waktu Jakarta) ---------- */
function todayJakarta() { return new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" }); }
function monthStartJakarta() { return todayJakarta().slice(0, 8) + "01"; }
function rangeIso(from, to) {
  return { start: new Date(from + "T00:00:00+07:00").toISOString(),
           end: new Date(to + "T23:59:59.999+07:00").toISOString() };
}

/* ---------- login ---------- */
async function init() {
  if (await auth.isAdmin()) {
    showPanel();
  } else {
    auth.logout();
    showLogin();
  }
}
function showLogin() {
  document.body.classList.remove("logged-in");
  $("admin-login").style.display = "block";
  $("admin-main").style.display = "none";
  $("logout-btn").style.display = "none";
}
function showPanel() {
  document.body.classList.add("logged-in");
  $("admin-login").style.display = "none";
  $("admin-main").style.display = "block";
  $("logout-btn").style.display = "inline-flex";
  $("rk-from").value = monthStartJakarta();
  $("rk-to").value = todayJakarta();
  loadRekap();
  loadProducts();
  loadOrders();
  loadExpenses();
  loadSettings();
}

$("login-form").addEventListener("submit", async e => {
  e.preventDefault();
  const err = $("login-error");
  err.style.display = "none";
  try {
    await auth.login($("login-email").value.trim(), $("login-pass").value);
    if (await auth.isAdmin()) {
      $("login-pass").value = "";
      showPanel();
    } else {
      auth.logout();
      err.textContent = "Akun ini tidak punya akses admin.";
      err.style.display = "block";
    }
  } catch (ex) {
    err.textContent = ex.message === "Invalid login credentials" ? "Email atau password salah." : ex.message;
    err.style.display = "block";
  }
});

$("logout-btn").addEventListener("click", () => { auth.logout(); showLogin(); });

/* ---------- tab ---------- */
document.querySelectorAll("[data-tab]").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("active", b.dataset.tab === btn.dataset.tab));
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === btn.dataset.tab));
  window.scrollTo({ top: 0, behavior: "smooth" });
}));

/* ---------- rekap ---------- */
async function loadRekap() {
  const from = $("rk-from").value, to = $("rk-to").value;
  if (!from || !to) return showToast("Isi tanggal dulu.");
  const { start, end } = rangeIso(from, to);
  try {
    rekapOrders = await api.select("orders",
      `select=*&status=eq.Selesai&paid_at=gte.${encodeURIComponent(start)}&paid_at=lte.${encodeURIComponent(end)}&order=paid_at.desc`);
    rekapExpenses = await api.select("expenses",
      `select=*&created_at=gte.${encodeURIComponent(start)}&created_at=lte.${encodeURIComponent(end)}&order=created_at.desc`);
  } catch (ex) { return showToast("Gagal memuat rekap: " + ex.message); }

  const omzet = rekapOrders.reduce((s, o) => s + o.total_price, 0);
  const modal = rekapOrders.reduce((s, o) => s + o.cost, 0);
  const exp = rekapExpenses.reduce((s, e) => s + e.amount, 0);
  $("st-omzet").textContent = formatRp(omzet);
  $("st-modal").textContent = formatRp(modal);
  $("st-expense").textContent = formatRp(exp);
  $("st-profit").textContent = formatRp(omzet - modal - exp);

  const byProd = {};
  rekapOrders.forEach(o => {
    const k = o.product_name;
    byProd[k] ??= { qty: 0, omzet: 0, profit: 0 };
    byProd[k].qty += 1;
    byProd[k].omzet += o.total_price;
    byProd[k].profit += o.total_price - o.cost;
  });
  const prodRows = Object.entries(byProd).sort((a, b) => b[1].omzet - a[1].omzet);
  $("rk-by-product").innerHTML = prodRows.length
    ? `<table><tr><th>Produk</th><th>Terjual</th><th>Omzet</th><th>Profit Kotor</th></tr>` +
      prodRows.map(([n, v]) => `<tr><td>${esc(n)}</td><td>${v.qty}</td><td>${formatRp(v.omzet)}</td><td>${formatRp(v.profit)}</td></tr>`).join("") + `</table>`
    : `<p style="color:var(--text-muted);">Tidak ada transaksi lunas pada periode ini.</p>`;

  $("rk-orders").innerHTML = rekapOrders.length
    ? `<table><tr><th>Tanggal Lunas</th><th>Invoice</th><th>Pembeli</th><th>Produk</th><th>Total</th></tr>` +
      rekapOrders.map(o => `<tr><td>${formatDate(o.paid_at)}</td><td>${esc(o.invoice)}</td><td>${esc(o.customer)}</td><td>${esc(o.product_name)}</td><td>${formatRp(o.total_price)}</td></tr>`).join("") + `</table>`
    : `<p style="color:var(--text-muted);">Belum ada transaksi.</p>`;
}

function exportCsv() {
  if (!rekapOrders.length) return showToast("Tampilkan rekap dulu.");
  const cell = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [["Tanggal Lunas", "Invoice", "Pembeli", "Kontak", "Produk", "Modal", "Harga Dasar", "Kode Unik", "Total"].map(cell).join(",")];
  rekapOrders.forEach(o => lines.push([formatDate(o.paid_at), o.invoice, o.customer, o.contact, o.product_name, o.cost, o.base_price, o.unique_code, o.total_price].map(cell).join(",")));
  lines.push("");
  lines.push(["Pengeluaran", "Nominal", "Tanggal"].map(cell).join(","));
  rekapExpenses.forEach(e => lines.push([e.note, e.amount, formatDate(e.created_at)].map(cell).join(",")));
  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `rekap-${$("rk-from").value}-sd-${$("rk-to").value}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
}
$("rk-apply").addEventListener("click", loadRekap);
$("rk-export").addEventListener("click", exportCsv);

/* ---------- produk ---------- */
let adminProducts = [];

async function loadProducts() {
  try {
    adminProducts = await api.select("products", "select=*&order=created_at.desc");
  } catch (ex) { return showToast("Gagal memuat produk: " + ex.message); }
  $("prod-table").innerHTML = adminProducts.length
    ? `<table><tr><th>Nama</th><th>Kategori</th><th>Modal</th><th>Jual</th><th>Stok</th><th>Tampil</th><th>Aksi</th></tr>` +
      adminProducts.map(p => `<tr>
        <td>${esc(p.name)}</td><td>${esc(p.category)}</td><td>${formatRp(p.cost)}</td><td>${formatRp(p.price)}</td>
        <td>${p.stock}</td><td>${p.active ? "Ya" : "Tidak"}</td>
        <td>
          <button class="btn btn-outline btn-sm" data-edit="${esc(p.id)}">Edit</button>
          <button class="btn btn-danger btn-sm" data-del="${esc(p.id)}">Hapus</button>
        </td></tr>`).join("") + `</table>`
    : `<p style="color:var(--text-muted);">Belum ada produk.</p>`;
}

function resetProductForm() {
  $("prod-form").reset();
  $("p-id").value = "";
  $("p-category").value = "Umum";
  $("p-old").value = 0;
  $("p-stock").value = 10;
  $("p-warranty").value = 30;
  $("p-active").checked = true;
  $("prod-form-title").textContent = "Tambah Produk";
}

$("p-reset").addEventListener("click", resetProductForm);

$("prod-form").addEventListener("submit", async e => {
  e.preventDefault();
  const row = {
    name: $("p-name").value.trim(),
    category: $("p-category").value.trim() || "Umum",
    cost: Number($("p-cost").value || 0),
    price: Number($("p-price").value || 0),
    old_price: Number($("p-old").value || 0),
    stock: Math.max(0, Number($("p-stock").value || 0)),
    warranty_days: Number($("p-warranty").value || 30),
    flash_sale: $("p-flash").checked,
    bundle: $("p-bundle").checked,
    description: $("p-desc").value.trim(),
    usage_guide: $("p-usage").value.trim(),
    active: $("p-active").checked,
    updated_at: new Date().toISOString()
  };
  const id = $("p-id").value;
  try {
    if (id) await api.update("products", `id=eq.${encodeURIComponent(id)}`, row);
    else await api.insert("products", row);
    resetProductForm();
    await loadProducts();
    showToast("Produk disimpan.");
  } catch (ex) { showToast("Gagal menyimpan: " + ex.message); }
});

$("prod-table").addEventListener("click", async e => {
  const edit = e.target.closest("[data-edit]");
  const del = e.target.closest("[data-del]");
  if (edit) {
    const p = adminProducts.find(x => x.id === edit.dataset.edit);
    if (!p) return;
    $("p-id").value = p.id;
    $("p-name").value = p.name;
    $("p-category").value = p.category;
    $("p-cost").value = p.cost;
    $("p-price").value = p.price;
    $("p-old").value = p.old_price;
    $("p-stock").value = p.stock;
    $("p-warranty").value = p.warranty_days;
    $("p-desc").value = p.description;
    $("p-usage").value = p.usage_guide || "";
    $("p-flash").checked = p.flash_sale;
    $("p-bundle").checked = p.bundle;
    $("p-active").checked = p.active;
    $("prod-form-title").textContent = "Edit: " + p.name;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  if (del) {
    const p = adminProducts.find(x => x.id === del.dataset.del);
    if (!p || !confirm(`Hapus produk "${p.name}"? Riwayat pesanan tetap tersimpan.`)) return;
    try {
      await api.remove("products", `id=eq.${encodeURIComponent(p.id)}`);
      await loadProducts();
      showToast("Produk dihapus.");
    } catch (ex) { showToast("Gagal menghapus: " + ex.message); }
  }
});

/* ---------- pesanan ---------- */
let adminOrders = [];

async function loadOrders() {
  const f = $("ord-filter").value;
  const filter = f ? `&status=eq.${encodeURIComponent(f)}` : "";
  try {
    adminOrders = await api.select("orders", `select=*${filter}&order=created_at.desc&limit=300`);
  } catch (ex) { return showToast("Gagal memuat pesanan: " + ex.message); }
  $("ord-table").innerHTML = adminOrders.length
    ? `<table><tr><th>Invoice</th><th>Tanggal</th><th>Pembeli</th><th>Produk</th><th>Total</th><th>Status</th><th>Aksi</th></tr>` +
      adminOrders.map(o => `<tr>
        <td>${esc(o.invoice)}</td><td>${formatDate(o.created_at)}</td><td>${esc(o.customer)}<br><small>${esc(o.contact)}</small></td>
        <td>${esc(o.product_name)}</td><td>${formatRp(o.total_price)}</td>
        <td><span class="badge ${o.status === "Selesai" ? "badge-ok" : "badge-wait"}">${esc(o.status)}</span></td>
        <td>
          ${o.status === "Menunggu Pembayaran" ? `<button class="btn btn-primary btn-sm" data-paid="${esc(o.invoice)}">Tandai Lunas</button>
          <button class="btn btn-danger btn-sm" data-cancel="${esc(o.invoice)}">Batalkan</button>` : ""}
          ${o.status === "Selesai" ? `<button class="btn btn-primary btn-sm" data-kirim="${esc(o.invoice)}">${o.delivered_data ? "Ubah Akun" : "Kirim Akun"}</button>
          ${o.delivered_data ? `<div style="font-size:.75rem;color:var(--success);margin-top:4px;">✔ Akun sudah dikirim</div><button class="btn btn-outline btn-sm" data-kabari="${esc(o.invoice)}" style="margin-top:6px;">📨 Kabari WA</button>` : `<div style="font-size:.75rem;color:#b45309;margin-top:4px;">Belum ada akun</div>`}` : ""}
        </td></tr>`).join("") + `</table>`
    : `<p style="color:var(--text-muted);">Tidak ada pesanan.</p>`;
}

$("ord-filter").addEventListener("change", loadOrders);

$("ord-table").addEventListener("click", async e => {
  const paid = e.target.closest("[data-paid]");
  const cancel = e.target.closest("[data-cancel]");
  const kirim = e.target.closest("[data-kirim]");
  if (kirim) {
    const inv = kirim.dataset.kirim;
    const order = adminOrders.find(x => x.invoice === inv);
    const text = prompt(`Data akun untuk ${inv}${order ? " (" + order.product_name + ")" : ""}.\nFormat bebas, contoh: email|password`, order && order.delivered_data ? order.delivered_data : "");
    if (text === null) return;
    if (!text.trim()) return showToast("Data akun tidak boleh kosong");
    try {
      const updated = await api.update("orders", `invoice=eq.${encodeURIComponent(inv)}`, { delivered_data: text.trim() });
      if (!Array.isArray(updated) || updated.length === 0) throw new Error("Tidak ada data yang tersimpan (cek izin/RLS tabel orders di Supabase)");
      showToast("Akun dikirim ke halaman Cek Pesanan pembeli.");
      await loadOrders();
      if (order) showKabariBox(order);
    } catch (ex) { showToast("Gagal mengirim akun: " + ex.message); }
    return;
  }
  const kabari = e.target.closest("[data-kabari]");
  if (kabari) {
    const order = adminOrders.find(x => x.invoice === kabari.dataset.kabari);
    if (order) showKabariBox(order);
    return;
  }
  try {
    if (paid) {
      if (!confirm("Tandai pesanan ini sudah dibayar?")) return;
      await api.update("orders", `invoice=eq.${encodeURIComponent(paid.dataset.paid)}`,
        { status: "Selesai", paid_at: new Date().toISOString() });
      showToast("Pesanan ditandai lunas.");
    }
    if (cancel) {
      if (!confirm("Batalkan pesanan ini? Stok produk akan dikembalikan.")) return;
      await api.rpc("cancel_order", { p_invoice: cancel.dataset.cancel });
      showToast("Pesanan dibatalkan.");
    }
    if (paid || cancel) await loadOrders();
  } catch (ex) { showToast("Gagal: " + ex.message); }
});

/* ---------- pengeluaran ---------- */
let adminExpenses = [];

async function loadExpenses() {
  try {
    adminExpenses = await api.select("expenses", "select=*&order=created_at.desc&limit=300");
  } catch (ex) { return showToast("Gagal memuat pengeluaran: " + ex.message); }
  $("exp-table").innerHTML = adminExpenses.length
    ? `<table><tr><th>Tanggal</th><th>Keterangan</th><th>Nominal</th><th>Aksi</th></tr>` +
      adminExpenses.map(x => `<tr><td>${formatDate(x.created_at)}</td><td>${esc(x.note)}</td><td>${formatRp(x.amount)}</td>
        <td><button class="btn btn-danger btn-sm" data-exp="${x.id}">Hapus</button></td></tr>`).join("") + `</table>`
    : `<p style="color:var(--text-muted);">Belum ada pengeluaran.</p>`;
}

$("exp-form").addEventListener("submit", async e => {
  e.preventDefault();
  try {
    await api.insert("expenses", { note: $("exp-note").value.trim(), amount: Number($("exp-amount").value || 0) });
    e.target.reset();
    await loadExpenses();
    showToast("Pengeluaran dicatat.");
  } catch (ex) { showToast("Gagal: " + ex.message); }
});

$("exp-table").addEventListener("click", async e => {
  const b = e.target.closest("[data-exp]");
  if (!b || !confirm("Hapus pengeluaran ini?")) return;
  try {
    await api.remove("expenses", `id=eq.${b.dataset.exp}`);
    await loadExpenses();
  } catch (ex) { showToast("Gagal: " + ex.message); }
});

/* ---------- pengaturan ---------- */
async function loadSettings() {
  try {
    const rows = await api.select("settings", "select=key,value");
    const s = Object.fromEntries(rows.map(r => [r.key, r.value]));
    $("set-qris").value = s.qris_static || "";
    $("set-max").value = s.unique_code_max ?? "25";
  } catch (ex) { showToast("Gagal memuat pengaturan: " + ex.message); }
}

$("set-form").addEventListener("submit", async e => {
  e.preventDefault();
  try {
    await api.upsert("settings", [
      { key: "qris_static", value: $("set-qris").value.trim() },
      { key: "unique_code_max", value: String(Math.min(99, Math.max(0, Number($("set-max").value || 25)))) }
    ], "key");
    showToast("Pengaturan disimpan.");
  } catch (ex) { showToast("Gagal menyimpan: " + ex.message); }
});

document.addEventListener("DOMContentLoaded", init);

/* ---------- kabari pembeli setelah akun dikirim ---------- */
function pantauLink(invoice) {
  return new URL("pantau.html?inv=" + encodeURIComponent(invoice), location.href).href;
}

// Hanya nomor WhatsApp yang bisa dikirimi lewat wa.me; @username Telegram dikembalikan null
function toWaNumber(contact) {
  const raw = String(contact || "").trim();
  if (!/^\+?[\d\s()-]{8,}$/.test(raw)) return null;
  let d = raw.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("0")) d = "62" + d.slice(1);
  else if (d.startsWith("8")) d = "62" + d;
  return d.startsWith("62") && d.length >= 10 ? d : null;
}

function kabariMessage(order) {
  return `Halo ${order.customer || "Kak"}, akun untuk pesanan Anda sudah siap.\n\n` +
    `Produk: ${order.product_name}\nInvoice: ${order.invoice}\n\n` +
    `Lihat detailnya di halaman Pantau Pesanan:\n${pantauLink(order.invoice)}\n\n` +
    `Jika diminta, masukkan nomor WhatsApp yang Anda pakai saat memesan.\nTerima kasih 🙏 Asthapedia`;
}

function showKabariBox(order) {
  document.getElementById("kabariBox")?.remove();
  const msg = kabariMessage(order);
  const wa = toWaNumber(order.contact);
  const box = document.createElement("div");
  box.id = "kabariBox";
  box.className = "kabari-box";
  box.innerHTML = `
    <div class="kabari-head"><strong>Kabari pembeli</strong><button type="button" class="kabari-close" aria-label="Tutup">✕</button></div>
    <p class="kabari-sub">${esc(order.invoice)} • ${esc(order.customer || "-")} • ${esc(order.contact || "-")}</p>
    <textarea class="form-control" rows="7" readonly></textarea>
    <div class="kabari-actions">
      ${wa
        ? `<a class="btn btn-primary" target="_blank" rel="noopener noreferrer" href="https://wa.me/${wa}?text=${encodeURIComponent(msg)}">💬 Kabari via WhatsApp</a>`
        : `<span class="kabari-note">Kontak ini bukan nomor WhatsApp (mungkin Telegram). Salin pesan lalu kirim manual.</span>`}
      <button type="button" class="btn btn-outline" data-copy-kabari>📋 Salin Pesan</button>
    </div>`;
  box.querySelector("textarea").value = msg;
  box.querySelector(".kabari-close").onclick = () => box.remove();
  box.querySelector("[data-copy-kabari]").onclick = () => {
    if (!navigator.clipboard) return showToast("Browser tidak mendukung salin otomatis");
    navigator.clipboard.writeText(msg).then(() => showToast("Pesan disalin.")).catch(() => showToast("Gagal menyalin, salin manual."));
  };
  document.body.appendChild(box);
}
