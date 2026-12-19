
// =========================================================================
// SUPABASE: katalog, pesanan, dan pembayaran QRIS (sumber data sama dengan bot)
// =========================================================================
async function sbRequest(path, { method = "GET", body, headers = {} } = {}) {
  const res = await fetch(STORE_CONFIG.supabaseUrl + path, {
    method,
    headers: { apikey: STORE_CONFIG.supabaseKey, Authorization: "Bearer " + STORE_CONFIG.supabaseKey, "Content-Type": "application/json", ...headers },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!res.ok) throw new Error((data && (data.message || data.msg || data.hint)) || ("Error " + res.status));
  return data;
}
const sbSelect = (table, query) => sbRequest(`/rest/v1/${table}?${query}`);
const sbRpc = (name, body = {}) => sbRequest(`/rest/v1/rpc/${name}`, { method: "POST", body });

async function loadSettings() {
  const rows = await sbSelect("settings", "select=key,value");
  return Object.fromEntries(rows.map(r => [r.key, r.value]));
}

function mapCatalogItem(p, sold) {
  const manual = p.delivery_mode === "manual";
  const hasOld = Number(p.old_price) > Number(p.price);
  const discount = hasOld ? `-${Math.round((1 - p.price / p.old_price) * 100)}%` : null;
  const available = manual || p.stock > 0;
  return {
    id: p.id,
    cat: String(p.category || "UMUM").toUpperCase(),
    title: p.name,
    price: p.price,
    oldPrice: hasOld ? p.old_price : null,
    discount,
    sold: sold || 0,
    stock: manual ? "Proses manual" : (p.stock > 0 ? `Stok ${p.stock}` : "Stok habis"),
    available,
    featured: false,
    manual,
    fromBot: String(p.id).startsWith("BOT-"),
    icon: p.icon || "",
    desc: String(p.description || "").replace(/\*\*/g, "").trim(),
    warranty: Number(p.warranty_days || 0)
  };
}


// Tab kategori dibuat dari data bot (termasuk kategori Umum, Manual, dll.)
let categoryTabsReady = false;
function titleCase(text) {
  return String(text).toLowerCase().replace(/(^|[\s&])(\S)/g, (m, p, c) => p + c.toUpperCase());
}
function renderCategoryTabs() {
  const box = document.getElementById("categoryTabs");
  if (!box) return;
  const counts = {};
  catalogData.forEach(i => { counts[i.cat] = (counts[i.cat] || 0) + 1; });
  const cats = Object.keys(counts).sort();
  const btn = (cat, label, count) =>
    `<button type="button" class="tab-btn ${currentCategory === cat ? "active" : ""}" data-cat="${String(cat).replace(/"/g, "&quot;")}">${label} (${count})</button>`;
  box.innerHTML = btn("all", "Semua", catalogData.length) + cats.map(c => btn(c, titleCase(c), counts[c])).join("");
  if (!categoryTabsReady) {
    box.addEventListener("click", e => {
      const b = e.target.closest("[data-cat]");
      if (b) filterCat(b.dataset.cat, b);
    });
    categoryTabsReady = true;
  }
}

async function loadCatalog() {
  try {
    const [products, stats] = await Promise.all([
      sbSelect("products", "select=*&active=eq.true&order=created_at.desc"),
      sbRpc("product_stats").catch(() => [])
    ]);
    const soldMap = Object.fromEntries((stats || []).map(s => [s.product_id, s.sold]));
    catalogData = products.map(p => mapCatalogItem(p, soldMap[p.id]));
    catalogData.filter(i => i.discount).sort((a, b) => b.sold - a.sold).slice(0, 2).forEach(i => { i.featured = true; });
  } catch (e) {
    showToast("Gagal memuat katalog: " + e.message);
  }
  // Pilih kategori dari URL (?cat=...) jika ada
  const urlCat = new URLSearchParams(window.location.search).get("cat");
  if (urlCat && catalogData.some(i => i.cat === urlCat)) currentCategory = urlCat;

  renderCategoryTabs();
  const more = document.querySelector(".bento-view-more");
  if (more) more.textContent = `Lihat Semua (${catalogData.length})`;
  renderBentoFeatured();
  renderCatalog();
}

// Pembuatan QRIS dinamis (sama dengan website uji coba)
function qrisCRC16(str) {
  let crc = 0xFFFF;
  for (let i = 0; i < str.length; i++) {
    crc ^= str.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) & 0xFFFF : (crc << 1) & 0xFFFF;
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}
function buildDynamicQris(staticQris, amount) {
  if (!staticQris || !staticQris.startsWith("000201")) return "";
  let clean = staticQris.trim();
  const crcIdx = clean.lastIndexOf("6304");
  if (crcIdx !== -1) clean = clean.slice(0, crcIdx);
  clean = clean.replace("010211", "010212");
  const nominal = String(Math.round(Number(amount || 0)));
  const tag54 = "54" + String(nominal.length).padStart(2, "0") + nominal;
  const idx = clean.indexOf("5802ID");
  if (idx === -1) return "";
  const payload = clean.slice(0, idx) + tag54 + clean.slice(idx) + "6304";
  return payload + qrisCRC16(payload);
}
function qrImageUrl(payload) {
  return "https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=10&data=" + encodeURIComponent(payload);
}

// =========================================================================
// KONFIGURASI ASTHAPEDIA
// Katalog dan pesanan dibaca dari Supabase yang sama dengan bot Discord.
// =========================================================================
const STORE_CONFIG = {
  supabaseUrl: "https://dmesvkvgqmkffmbejwja.supabase.co",
  supabaseKey: "sb_publishable_hTrjSrwCYxV8ukXY-pz2Pw_kTV1wORN", // Publishable key (BUKAN secret key)
  discordInviteUrl: "https://discord.gg/mw7rJ5QQGf",
  telegramUser: "asthapedia",
  whatsappNumber: "6285142295560"
};

const heroSlides = [
  {
    title: "Asthapedia",
    desc: "Pusat aplikasi premium, tools produktivitas, layanan streaming, dan lisensi original bergaransi penuh 24/7.",
    linkText: "Jelajahi Katalog",
    linkHref: "katalog.html"
  },
  {
    title: "Proses Instan",
    desc: "Pembayaran otomatis via QRIS DANA, OVO, GoPay, ShopeePay & Mobile Banking. Pesanan langsung diproses tanpa antre.",
    linkText: "Cek Status Pesanan",
    linkHref: "pesanan.html"
  },
  {
    title: "Garansi Penuh",
    desc: "Setiap layanan dilindungi garansi resmi sesuai masa aktif paket dengan dukungan admin via Discord, Telegram & WA.",
    linkText: "Baca Panduan",
    linkHref: "panduan.html"
  },
  {
    title: "51+ Layanan",
    desc: "Tersedia Canva Pro, CapCut Pro, ChatGPT Plus, Spotify, Netflix, hingga Microsoft Office 365 harga terjangkau.",
    linkText: "Lihat Semua Produk",
    linkHref: "katalog.html"
  }
];

let currentSlideIdx = 0;

function updateHeroSlide(idx) {
  const titleEl = document.getElementById("heroTitle");
  const descEl = document.getElementById("heroDesc");
  const linkEl = document.getElementById("heroLink");
  if (!titleEl || !descEl || !linkEl) return;

  currentSlideIdx = (idx + heroSlides.length) % heroSlides.length;
  const slide = heroSlides[currentSlideIdx];

  titleEl.style.opacity = 0;
  descEl.style.opacity = 0;
  setTimeout(() => {
    titleEl.textContent = slide.title;
    descEl.textContent = slide.desc;
    linkEl.textContent = slide.linkText;
    linkEl.href = slide.linkHref;
    titleEl.style.opacity = 1;
    descEl.style.opacity = 1;
  }, 150);

  document.querySelectorAll("#heroIndicators .ind-bar").forEach((bar, i) => {
    bar.classList.toggle("active", i === currentSlideIdx);
  });
}

function prevHeroSlide() {
  updateHeroSlide(currentSlideIdx - 1);
}

function nextHeroSlide() {
  updateHeroSlide(currentSlideIdx + 1);
}

function goHeroSlide(idx) {
  updateHeroSlide(idx);
}

let catalogData = []; // diisi dari Supabase (hasil sinkronisasi bot)

let ordersData = [];

let currentCategory = "all";
let searchQuery = "";
let currentOrderStatus = "all";
let activeModalProduct = null;

function formatRupiah(num) {
  return "Rp " + Number(num || 0).toLocaleString("id-ID");
}


// =========================================================================
// SIDEBAR MENU (garis tiga), gaya sama dengan website uji coba
// =========================================================================
function injectDrawer() {
  if (document.getElementById("astDrawer")) return;
  const css = `
    .ast-drawer-backdrop{position:fixed;inset:0;background:rgba(15,23,42,.45);opacity:0;pointer-events:none;transition:opacity .2s;z-index:300}
    .ast-drawer-backdrop.open{opacity:1;pointer-events:auto}
    .ast-drawer{position:fixed;top:0;left:0;bottom:0;width:min(300px,82vw);background:#ffffff;color:#1e293b;transform:translateX(-105%);transition:transform .25s ease;z-index:301;padding:18px 16px;overflow-y:auto;box-shadow:0 20px 50px -20px rgba(15,23,42,.5)}
    .ast-drawer.open{transform:none}
    [data-theme="night"] .ast-drawer{background:#0f172a;color:#e2e8f0}
    .ast-drawer-top{display:flex;align-items:center;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid rgba(148,163,184,.3)}
    .ast-drawer-top button{border:1px solid rgba(148,163,184,.5);background:transparent;color:inherit;border-radius:999px;padding:6px 14px;font-weight:600;cursor:pointer}
    .ast-drawer-sec{margin:18px 0 6px;font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:#64748b;font-weight:700}
    .ast-drawer-links{display:flex;flex-direction:column;gap:6px}
    .ast-drawer-links a{display:flex;align-items:center;gap:12px;padding:12px;border-radius:14px;text-decoration:none;color:inherit;background:rgba(148,163,184,.12);font-weight:600;font-size:.95rem;white-space:nowrap}
    .ast-drawer-links a.active{background:rgba(79,70,229,.18);color:#4f46e5}
    .ast-drawer-ico{width:34px;height:34px;flex:0 0 34px;border-radius:10px;display:grid;place-items:center;background:linear-gradient(135deg,#4f46e5,#0ea5e9);color:#fff;font-size:1rem}
    .ast-drawer-lbl{flex:1;overflow:hidden;text-overflow:ellipsis}
    .ast-drawer-arr{opacity:.45}`;
  const page = document.body.dataset.page || "";
  const menu = [
    { href: "index.html", label: "Beranda", ico: "🏠", id: "beranda" },
    { href: "katalog.html", label: "Katalog", ico: "🛒", id: "katalog" },
    { href: "pesanan.html", label: "Cek Pesanan & Garansi", ico: "📦", id: "pesanan" },
    { href: "panduan.html", label: "Panduan Cara Beli", ico: "📘", id: "panduan" },
    { href: "sk.html", label: "Syarat & Ketentuan", ico: "📜", id: "sk" }
  ];
  const contact = [
    { href: `https://wa.me/${STORE_CONFIG.whatsappNumber}`, label: "WhatsApp Admin", ico: "💬" },
    { href: STORE_CONFIG.discordInviteUrl, label: "Server Discord", ico: "🎮" },
    { href: `https://t.me/${STORE_CONFIG.telegramUser}`, label: "Bot Telegram", ico: "✈️" }
  ];
  const row = (m, ext) => `<a href="${m.href}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ""} class="${!ext && m.id === page ? "active" : ""}">
      <span class="ast-drawer-ico">${m.ico}</span><span class="ast-drawer-lbl">${m.label}</span><span class="ast-drawer-arr">&rsaquo;</span></a>`;
  document.head.insertAdjacentHTML("beforeend", `<style>${css}</style>`);
  document.body.insertAdjacentHTML("beforeend", `
    <div class="ast-drawer-backdrop" id="astBackdrop" onclick="closeSideMenu()"></div>
    <aside class="ast-drawer" id="astDrawer" aria-label="Menu">
      <div class="ast-drawer-top"><strong>Menu Asthapedia</strong><button type="button" onclick="closeSideMenu()">Tutup</button></div>
      <div class="ast-drawer-links" style="margin-top:12px">${menu.map(m => row(m, false)).join("")}</div>
      <div class="ast-drawer-sec">Kontak Admin</div>
      <div class="ast-drawer-links">${contact.map(m => row(m, true)).join("")}</div>
    </aside>`);
}

function openSideMenu() {
  document.getElementById("astDrawer").classList.add("open");
  document.getElementById("astBackdrop").classList.add("open");
}

function closeSideMenu() {
  const d = document.getElementById("astDrawer");
  const b = document.getElementById("astBackdrop");
  if (d) d.classList.remove("open");
  if (b) b.classList.remove("open");
}

function initTopNavigation() {
  const page = document.body.dataset.page || "beranda";

  const navbarHTML = `
    <header class="top-navbar">
      <div class="nav-left-icons">
        <button type="button" class="icon-square-btn dark" onclick="openSideMenu()" aria-label="Menu" title="Menu">☰</button>
        <button type="button" class="icon-square-btn soft-blue" id="themeToggle" onclick="toggleTheme()" title="Ganti Tema">🌙</button>
      </div>

      <nav class="nav-center-links" aria-label="Menu Utama">
        <a href="index.html" class="top-link ${page === 'beranda' ? 'active' : ''}">Beranda</a>
        <a href="katalog.html" class="top-link ${page === 'katalog' ? 'active' : ''}">Katalog</a>
        <a href="pesanan.html" class="top-link ${page === 'pesanan' ? 'active' : ''}">Pesanan</a>
        <a href="panduan.html" class="top-link ${page === 'panduan' ? 'active' : ''}">Panduan</a>
      </nav>

      <div class="nav-right-pills">
        <a href="${STORE_CONFIG.discordInviteUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn outline">Discord</a>
        <a href="https://wa.me/${STORE_CONFIG.whatsappNumber}" target="_blank" rel="noopener noreferrer" class="pill-btn solid">WhatsApp</a>
      </div>
    </header>
  `;

  const mobileBottomHTML = `
    <nav class="mobile-bottom-nav" aria-label="Navigasi Mobile">
      <a href="index.html" class="mob-nav-btn ${page === 'beranda' ? 'active' : ''}">
        <span class="ico">🪐</span><span>Beranda</span>
      </a>
      <a href="katalog.html" class="mob-nav-btn ${page === 'katalog' ? 'active' : ''}">
        <span class="ico">🛒</span><span>Katalog</span>
      </a>
      <a href="pesanan.html" class="mob-nav-btn ${page === 'pesanan' ? 'active' : ''}">
        <span class="ico">📦</span><span>Pesanan</span>
      </a>
      <a href="panduan.html" class="mob-nav-btn ${page === 'panduan' ? 'active' : ''}">
        <span class="ico">📘</span><span>Panduan</span>
      </a>
    </nav>
    <div class="toast" id="toast">Tersalin!</div>
  `;

  injectDrawer();

  const shell = document.querySelector(".page-shell");
  if (shell) shell.insertAdjacentHTML("afterbegin", navbarHTML);
  document.body.insertAdjacentHTML("beforeend", mobileBottomHTML);
}

// Render 2 kartu vertikal di Bento Grid Beranda (seperti 2 kartu Artwork di referensi)
function renderBentoFeatured() {
  const container = document.getElementById("bentoFeaturedPair");
  if (!container) return;

  const topTwo = catalogData.filter(item => item.featured).slice(0, 2);
  container.innerHTML = topTwo.map(item => `
    <div class="vertical-prod-card" onclick="openItem('${item.id}')">
      <div class="vp-top">
        <span class="vp-cat">${item.cat}</span>
        ${item.discount ? `<span class="vp-disc">${item.discount}</span>` : ''}
      </div>
      <div class="vp-mid">
        <div class="vp-title">${item.title}</div>
        <div class="vp-price">Mulai ${formatRupiah(item.price)}</div>
      </div>
      <div class="vp-bottom-tag">${item.stock} • Order</div>
    </div>
  `).join("");
}

function createProductCardHTML(item) {
  return `
    <div class="prod-card ${item.available ? '' : 'soldout'}" onclick="openItem('${item.id}')">
      <div>
        <div class="p-top">
          <span class="p-badge">${item.cat}</span>
          <span class="stock-tag ${item.available ? '' : 'out'}">● ${item.stock}</span>
        </div>
        <div class="p-title-row">
          <div class="p-title">${item.title}</div>
          ${item.discount ? `<span class="disc-pill">${item.discount}</span>` : ''}
        </div>
        <div class="p-meta">
          <span class="stars">★★★★★</span>
          <span>• ${item.sold.toLocaleString("id-ID")} Terjual</span>
        </div>
      </div>
      <div>
        ${item.oldPrice ? `<span class="p-old-price">${formatRupiah(item.oldPrice)}</span>` : ''}
        <div class="p-price">Mulai ${formatRupiah(item.price)}</div>
        <div class="p-foot">
          <span>${item.available ? 'Pilih kanal order' : 'Lihat detail produk'}</span>
          <span>→</span>
        </div>
      </div>
    </div>
  `;
}

function renderCatalog() {
  const grid = document.getElementById("prodGrid");
  if (!grid) return;

  const sortSelect = document.getElementById("sortSelect");
  const stockSelect = document.getElementById("stockSelect");
  const sortMode = sortSelect ? sortSelect.value : "default";
  const stockMode = stockSelect ? stockSelect.value : "all";

  let filtered = catalogData.filter(item => {
    const matchCat = currentCategory === "all" || item.cat === currentCategory;
    const matchStock =
      stockMode === "all" ||
      (stockMode === "available" && item.available) ||
      (stockMode === "soldout" && !item.available);
    const searchable = (item.title + " " + item.cat).toLowerCase();
    const matchSearch = searchable.includes(searchQuery.toLowerCase());
    return matchCat && matchStock && matchSearch;
  });

  if (sortMode === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sortMode === "price-desc") filtered.sort((a, b) => b.price - a.price);
  if (sortMode === "sold-desc") filtered.sort((a, b) => b.sold - a.sold);

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <div style="font-size:1.8rem;margin-bottom:8px;">🔍</div>
        <strong>Produk tidak ditemukan</strong>
        <p style="font-size:0.82rem;margin:4px 0 12px;">Coba kata kunci lain atau tampilkan semua layanan.</p>
        <button type="button" class="pill-btn solid" onclick="resetCatalogFilter()">Reset Filter</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(createProductCardHTML).join("");
}

function filterCat(cat, btn) {
  currentCategory = cat;
  document.querySelectorAll("#categoryTabs .tab-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderCatalog();
}

function handleCatalogSearch() {
  const input = document.getElementById("catalogSearchInput");
  searchQuery = input ? input.value.trim() : "";
  renderCatalog();
}

function resetCatalogFilter() {
  const input = document.getElementById("catalogSearchInput");
  if (input) input.value = "";
  searchQuery = "";
  filterCat("all", document.querySelector("#categoryTabs .tab-btn"));
}

// =========================================================================
// STATUS PESANAN
// =========================================================================
async function loadOrdersFromJson() { /* tidak dipakai lagi: pesanan dicek lewat lookupOrder() */ }

function createOrderCardHTML(order) {
  const isSent = order.status === "sent";
  const badgeClass = isSent ? "sent" : "processing";
  const badgeIcon = isSent ? "✅" : "⏳";

  const stepsHTML = (order.steps || []).map(step => `
    <div class="order-step ${step.state}">
      <div class="step-marker"></div>
      <div class="step-body">
        <div class="step-head">
          <strong>${step.title}</strong>
          <span>${step.time}</span>
        </div>
        <p>${step.desc}</p>
      </div>
    </div>
  `).join("");

  return `
    <div class="order-card">
      <div class="order-card-top">
        <div>
          <span class="order-id">${order.orderId} • via ${order.channel}</span>
          <h3 class="order-product">${order.product}</h3>
          <div class="order-buyer">Pembeli: ${order.buyer} • Total: <strong>${formatRupiah(order.total)}</strong></div>
        </div>
        <span class="order-status-pill ${badgeClass}">${badgeIcon} ${order.statusLabel}</span>
      </div>
      <div class="order-timeline">
        ${stepsHTML}
      </div>
    </div>
  `;
}

function filterOrderStatus(status, btn) {
  currentOrderStatus = status;
  document.querySelectorAll("#orderStatusTabs .tab-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderOrders();
}


function escHtml(text) {
  return String(text ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

async function lookupOrder() {
  const inv = document.getElementById("lkInvoice").value.trim();
  const contact = document.getElementById("lkContact").value.trim();
  const box = document.getElementById("orderList");
  if (!inv || !contact) return showToast("Isi nomor invoice dan kontak");
  try {
    const rows = await sbRpc("lookup_order", { p_invoice: inv, p_contact: contact });
    if (!rows.length) {
      box.innerHTML = `<div class="empty-state"><strong>Pesanan tidak ditemukan</strong><p style="font-size:0.82rem;margin-top:4px;">Pastikan invoice dan kontak sesuai saat pemesanan.</p></div>`;
      return;
    }
    const o = rows[0];
    const labels = { "Menunggu Pembayaran": "Menunggu Pembayaran", "Diproses": "Sedang Diproses", "Selesai": "Sudah Dikirim", "Dibatalkan": "Dibatalkan", "Perlu Refund": "Perlu Refund (hubungi admin)" };
    box.innerHTML = createOrderCardHTML({
      orderId: o.r_invoice, product: o.r_product, buyer: "Pelanggan", channel: "Web",
      total: o.r_total, status: o.r_status === "Selesai" ? "sent" : "processing",
      statusLabel: labels[o.r_status] || o.r_status, steps: buildOrderSteps(o.r_status)
    });
    if (o.r_status === "Selesai") {
      if (o.r_delivered) {
        box.insertAdjacentHTML("beforeend", `<div class="card-note" style="margin-top:10px;">
          <p style="font-weight:700;">📦 Detail akun Anda</p>
          <pre style="white-space:pre-wrap;word-break:break-all;background:rgba(148,163,184,.15);padding:12px;border-radius:12px;font-size:.9rem;margin-top:6px;">${escHtml(o.r_delivered)}</pre>
          <p style="font-size:.8rem;opacity:.8;margin-top:6px;">Simpan detail ini dengan aman. Jangan mengubah password akun.</p>
        </div>`);
      } else {
        box.insertAdjacentHTML("beforeend", `<div class="card-note" style="margin-top:10px;"><p>⏳ Pembayaran sudah diterima. Admin sedang menyiapkan akun Anda, detailnya akan muncul di sini.</p></div>`);
      }
      const claimMsg = `Halo Admin Asthapedia, saya ingin klaim garansi.\nInvoice: ${o.r_invoice}\nProduk: ${o.r_product}\nKendala: `;
      box.insertAdjacentHTML("beforeend", `<a href="https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(claimMsg)}" target="_blank" rel="noopener noreferrer" class="pill-btn outline" style="display:block;text-align:center;margin-top:10px;">🛡️ Klaim Garansi via WhatsApp</a>`);
    }
    if (o.r_status === "Menunggu Pembayaran" || o.r_status === "Diproses") {
      box.insertAdjacentHTML("beforeend", `<div class="card-note" style="margin-top:8px;">
        <p style="font-size:.9rem;">Sudah transfer tetapi belum terkonfirmasi? Kirim konfirmasi ke admin:</p>
        ${confirmButtonsHTML(o.r_invoice, o.r_product, o.r_total, false)}</div>`);
    }
  } catch (e) {
    showToast(e.message);
  }
}

function buildOrderSteps(status) {
  const paid = { state: "done", title: "Pembayaran QRIS Terverifikasi", desc: "Pembayaran sudah diterima.", time: "" };
  if (status === "Menunggu Pembayaran") return [{ state: "active", title: "Menunggu Pembayaran", desc: "Transfer sesuai nominal termasuk kode unik.", time: "" }];
  if (status === "Diproses") return [paid, { state: "active", title: "Sedang Diproses", desc: "Pesanan sedang disiapkan oleh sistem.", time: "" }];
  if (status === "Selesai") return [paid, { state: "done", title: "Pesanan Diproses", desc: "Pesanan sudah disiapkan.", time: "" }, { state: "done", title: "Pesanan Sudah Dikirim", desc: "Detail pesanan tersedia di admin atau bot.", time: "" }];
  return [{ state: "active", title: labelFor(status), desc: "Hubungi admin jika ada pertanyaan.", time: "" }];
}
function labelFor(status) { return status || "Status"; }

function renderOrders() {
  const orderList = document.getElementById("orderList");
  const panduanPreview = document.getElementById("panduanOrderPreview");

  if (panduanPreview) {
    panduanPreview.innerHTML = ordersData.slice(0, 2).map(createOrderCardHTML).join("");
  }

  if (!orderList) return;

  const qInput = document.getElementById("orderSearchInput");
  const keyword = qInput ? qInput.value.trim().toLowerCase() : "";

  const filtered = ordersData.filter(order => {
    const matchStatus = currentOrderStatus === "all" || order.status === currentOrderStatus;
    const searchable = `${order.orderId} ${order.product} ${order.buyer} ${order.channel}`.toLowerCase();
    return matchStatus && searchable.includes(keyword);
  });

  if (filtered.length === 0) {
    orderList.innerHTML = `
      <div class="empty-state">
        <div style="font-size:1.8rem;margin-bottom:8px;">📦</div>
        <strong>Pesanan tidak ditemukan</strong>
        <p style="font-size:0.82rem;margin:4px 0 12px;">Periksa kembali nomor order atau tampilkan semua status pesanan.</p>
        <button type="button" class="pill-btn solid" onclick="document.getElementById('orderSearchInput').value=''; filterOrderStatus('all', document.querySelector('#orderStatusTabs .tab-btn'))">Tampilkan Semua</button>
      </div>
    `;
    return;
  }

  orderList.innerHTML = filtered.map(createOrderCardHTML).join("");
}

// =========================================================================
// MODAL PEMESANAN + KIRIM NOTIFIKASI KE DISCORD WEBHOOK (TANPA TUNNEL)
// =========================================================================
function ensureModal() {
  if (document.getElementById("itemModal")) return;
  document.body.insertAdjacentHTML("beforeend", `
    <div class="modal-bg" id="itemModal" onclick="if(event.target.id==='itemModal')closeItem()">
      <div class="modal-card">
        <button type="button" class="m-close" onclick="closeItem()" aria-label="Tutup">✕</button>
        <div class="p-badge" id="mCat">KATEGORI</div>
        <h2 id="mTitle" style="font-size:1.3rem;font-weight:800;margin:6px 0;">Nama Produk</h2>
        <p id="mDesc" style="font-size:.86rem;color:#E6F0F8;line-height:1.55;margin-bottom:10px;display:none;"></p>
        <p style="font-size:0.82rem;color:#E6F0F8;line-height:1.5;">
          Masukkan username Discord atau email Anda, lalu lanjutkan pemesanan melalui kanal di bawah.
        </p>

        <div class="modal-specs">
          <div class="spec-row"><span>Harga Mulai</span><strong id="mPrice">Rp 0</strong></div>
          <div class="spec-row"><span>Status Ketersediaan</span><strong id="mStock">Tersedia</strong></div>
          <div class="spec-row"><span>Total Terjual</span><strong id="mSold">0 Terjual</strong></div>
          <div class="spec-row"><span>Metode Bayar</span><strong>QRIS / E-Wallet / Bank</strong></div>
          <div class="spec-row"><span>Garansi</span><strong id="mWarranty">-</strong></div>
        </div>

        <div class="modal-input-box">
          <label for="mBuyerInput">Username Discord / Email Penerima</label>
          <input type="text" id="mBuyerInput" placeholder="Contoh: astha#1234 atau email@gmail.com" />
        </div>

        <div class="modal-input-box" id="mQrisIn" style="display:none;">
          <label for="mNameInput">Nama Pembeli</label>
          <input type="text" id="mNameInput" placeholder="Nama Anda" />
          <label for="mContactInput">Nomor WhatsApp / Username Telegram</label>
          <input type="text" id="mContactInput" placeholder="08xxxxxxxxxx atau @username" />
        </div>
        <div id="mQrisOut" style="display:none;text-align:center;color:#fff;margin-bottom:10px;"></div>
        <button type="button" id="mQrisBtn" onclick="startQrisCheckout()" class="pill-btn solid" style="display:none;width:100%;padding:12px;margin-bottom:9px;">💳 Bayar via QRIS</button>
        <div style="display:flex;flex-direction:column;gap:9px;">
          <button type="button" onclick="orderViaDiscord()" class="pill-btn solid" style="background:#1E293B;width:100%;padding:12px;">
            🚀 Order via Discord
          </button>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <a id="mTgBtn" href="https://t.me/${STORE_CONFIG.telegramUser}" target="_blank" rel="noopener noreferrer" class="pill-btn outline" style="background:rgba(255,255,255,.14);color:#ffffff;border:1.5px solid rgba(255,255,255,.7);text-align:center;justify-content:center;font-weight:700;">✈️ Telegram</a>
            <a id="mWaBtn" href="https://wa.me/${STORE_CONFIG.whatsappNumber}" target="_blank" rel="noopener noreferrer" class="pill-btn outline" style="background:rgba(255,255,255,.14);color:#ffffff;border:1.5px solid rgba(255,255,255,.7);text-align:center;justify-content:center;font-weight:700;">💬 WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  `);
}

function openItem(id) {
  const d = catalogData.find(x => x.id === id);
  if (!d) return;
  activeModalProduct = d;
  ensureModal();

  document.getElementById("mCat").textContent = d.cat;
  document.getElementById("mTitle").textContent = d.title;
  document.getElementById("mPrice").textContent = `Mulai ${formatRupiah(d.price)}`;
  document.getElementById("mStock").textContent = d.stock;
  document.getElementById("mStock").style.color = d.available ? "var(--success)" : "var(--danger)";
  document.getElementById("mSold").textContent = `${d.sold.toLocaleString("id-ID")} Terjual`;
  const descEl = document.getElementById("mDesc");
  descEl.textContent = d.desc || "";
  descEl.style.display = d.desc ? "block" : "none";
  document.getElementById("mWarranty").textContent = d.warranty ? `${d.warranty} hari` : "Tidak ada garansi";

  const msg = encodeURIComponent(`Halo Admin Asthapedia, saya ingin order:\n• Layanan: ${d.title} (${d.cat})\n• Harga: Mulai ${formatRupiah(d.price)}\n• Metode: QRIS`);
  document.getElementById("mWaBtn").href = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${msg}`;
  document.getElementById("mTgBtn").href = `https://t.me/${STORE_CONFIG.telegramUser}?text=${msg}`;

  // Produk otomatis dari bot: pesan lewat Discord/Telegram. Produk manual & web: bayar QRIS di web.
  const showQris = (!d.fromBot || d.manual) && d.available;
  document.getElementById("mQrisBtn").style.display = showQris ? "block" : "none";
  document.getElementById("mQrisIn").style.display = "none";
  document.getElementById("mQrisOut").style.display = "none";
  document.getElementById("mQrisOut").innerHTML = "";

  document.getElementById("itemModal").classList.add("open");
}


// Cek status pembayaran tiap 10 detik sampai pesanan lunas (atau 30 menit)
let paymentWatchTimer = null;
function watchPaymentStatus(invoice, contact, outEl) {
  clearInterval(paymentWatchTimer);
  const started = Date.now();
  paymentWatchTimer = setInterval(async () => {
    if (Date.now() - started > 30 * 60 * 1000) { clearInterval(paymentWatchTimer); return; }
    if (!outEl || !outEl.isConnected) { clearInterval(paymentWatchTimer); return; }
    try {
      const rows = await sbRpc("lookup_order", { p_invoice: invoice, p_contact: contact });
      const status = rows[0] && rows[0].r_status;
      if (status && status !== "Menunggu Pembayaran") {
        clearInterval(paymentWatchTimer);
        outEl.innerHTML = `
          <div style="font-size:2.4rem;line-height:1;margin:6px 0 10px;">✅</div>
          <p><strong>Pembayaran diterima</strong></p>
          <p style="margin-top:6px;">Invoice <strong>${invoice}</strong></p>
          <p style="font-size:.85rem;opacity:.9;margin-top:8px;">
            Admin sedang menyiapkan akun Anda. Pantau prosesnya langsung, tanpa perlu memasukkan invoice lagi.
          </p>
          <a href="pantau.html?inv=${encodeURIComponent(invoice)}" class="pill-btn outline" style="display:flex;margin-top:12px;background:rgba(255,255,255,.14);color:#fff;border:1.5px solid rgba(255,255,255,.7);">📡 Pantau Pesanan</a>`;
      }
    } catch (e) {
      // Gangguan sementara: coba lagi pada pengecekan berikutnya
    }
  }, 10000);
}


// =========================================================================
// PESANAN DI PERANGKAT INI + LUPA INVOICE
// =========================================================================
function saveLocalOrder(invoice, contact) {
  const list = getLocalOrders().filter(o => o.invoice !== invoice);
  list.unshift({ invoice, contact, at: Date.now() });
  localStorage.setItem("asthapedia_orders", JSON.stringify(list.slice(0, 10)));
}
function getLocalOrders() {
  try { return JSON.parse(localStorage.getItem("asthapedia_orders") || "[]"); } catch { return []; }
}
function copyInvoice(invoice) {
  if (navigator.clipboard) navigator.clipboard.writeText(invoice).catch(() => {});
  showToast("Nomor invoice disalin");
}

let myOrdersCache = [];
async function findMyOrders() {
  const name = document.getElementById("fmName").value.trim();
  const contact = document.getElementById("fmContact").value.trim();
  const box = document.getElementById("myOrdersList");
  if (name.length < 2 || contact.length < 5) return showToast("Isi nama dan kontak Anda");
  try {
    const rows = await sbRpc("list_orders", { p_contact: contact, p_customer: name });
    myOrdersCache = rows.map(r => ({ invoice: r.r_invoice, product: r.r_product, total: r.r_total, status: r.r_status, created: r.r_created, contact }));
    if (!myOrdersCache.length) {
      box.innerHTML = `<div class="empty-state"><strong>Belum ada pesanan</strong><p style="font-size:0.82rem;margin-top:4px;">Pastikan nama dan kontak sama dengan saat pemesanan.</p></div>`;
      return;
    }
    box.innerHTML = myOrdersCache.map((o, i) => `
      <div class="order-card" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:12px 0;border-bottom:1px solid rgba(148,163,184,.3);">
        <div>
          <strong>${o.invoice}</strong><br>
          <span style="font-size:.85rem;">${o.product} • ${formatRupiah(o.total)}</span><br>
          <span style="font-size:.78rem;opacity:.75;">${formatDate(o.created)} • ${o.status}</span>
        </div>
        <button type="button" class="pill-btn solid" onclick="viewMyOrder(${i})">Lihat</button>
      </div>`).join("");
  } catch (e) {
    showToast(e.message);
  }
}

function viewMyOrder(i) {
  const o = myOrdersCache[i];
  if (!o) return;
  document.getElementById("lkInvoice").value = o.invoice;
  document.getElementById("lkContact").value = o.contact;
  lookupOrder();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderLocalOrders() {
  const box = document.getElementById("localOrders");
  if (!box) return;
  const list = getLocalOrders();
  if (!list.length) { box.innerHTML = ""; return; }
  box.innerHTML = `
    <div style="margin-bottom:16px;">
      <strong>Pesanan di perangkat ini</strong>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
        ${list.map((o, i) => `<button type="button" class="pill-btn outline" onclick="openLocalOrder(${i})">${o.invoice}</button>`).join("")}
      </div>
    </div>`;
  window._localOrders = list;
}

function openLocalOrder(i) {
  const o = (window._localOrders || [])[i];
  if (!o) return;
  document.getElementById("lkInvoice").value = o.invoice;
  document.getElementById("lkContact").value = o.contact;
  lookupOrder();
}


// =========================================================================
// KONFIRMASI KE ADMIN (WhatsApp atau Discord), pesan sudah terisi otomatis
// =========================================================================
function confirmMessage(invoice, product, total) {
  return `Halo Admin Asthapedia, saya sudah melakukan pembayaran.\nInvoice: ${invoice}\nProduk: ${product}\nTotal: ${formatRupiah(total)}`;
}
function confirmButtonsHTML(invoice, product, total, light) {
  const text = confirmMessage(invoice, product, total);
  const style = light ? 'background:rgba(255,255,255,.14);color:#fff;border:1.5px solid rgba(255,255,255,.7);' : '';
  const enc = encodeURIComponent(text);
  return `
    <div style="display:grid;gap:8px;margin-top:12px;">
      <a href="https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${enc}" target="_blank" rel="noopener noreferrer" class="pill-btn solid" style="text-align:center;display:block;">💬 Konfirmasi via WhatsApp</a>
      <button type="button" class="pill-btn outline" style="${style}" onclick="confirmViaDiscord(${JSON.stringify(text).replace(/"/g, "&quot;")})">🎮 Konfirmasi via Discord</button>
    </div>`;
}
function confirmViaDiscord(text) {
  if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
  showToast("Pesan konfirmasi disalin. Tempel di channel Discord.");
  window.open(STORE_CONFIG.discordInviteUrl, "_blank", "noopener,noreferrer");
}

async function startQrisCheckout() {
  const inputs = document.getElementById("mQrisIn");
  if (inputs.style.display === "none") {
    inputs.style.display = "block";
    document.getElementById("mQrisBtn").textContent = "Lanjut Bayar QRIS";
    return;
  }
  const name = document.getElementById("mNameInput").value.trim();
  const contact = document.getElementById("mContactInput").value.trim();
  if (name.length < 2 || contact.length < 5) return showToast("Isi nama dan kontak dengan benar");
  const btn = document.getElementById("mQrisBtn");
  btn.disabled = true;
  try {
    const [row] = await sbRpc("create_order", { p_product_id: activeModalProduct.id, p_customer: name, p_contact: contact });
    const settings = await loadSettings();
    const payload = buildDynamicQris(settings.qris_static, row.r_total);
    const out = document.getElementById("mQrisOut");
    out.style.display = "block";
    const deadline = paymentDeadline(row, Date.now());
    out.innerHTML = `
      <p style="font-size:.85rem;">Invoice</p><p><strong>${row.r_invoice}</strong></p>
      ${payload ? `<img id="qrisImg" src="${qrImageUrl(payload)}" alt="QRIS" style="width:220px;max-width:100%;background:#fff;padding:8px;border-radius:12px;">` : `<p>QRIS belum tersedia, silakan hubungi admin.</p>`}
      ${payload ? `<div class="qris-actions">
        <button type="button" class="pill-btn outline" onclick="copyNominal(${Math.round(Number(row.r_total))})">💰 Salin Nominal</button>
        <button type="button" class="pill-btn outline" onclick="saveQrImage('${row.r_invoice}')">💾 Simpan QR</button>
      </div>` : ""}
      <p style="margin-top:10px;">Transfer tepat <strong>${formatRupiah(row.r_total)}</strong><br>(termasuk kode unik ${row.r_unique})</p>
      ${deadline ? countdownHTML(deadline, "reorderQris()", "qrisImg") : ""}
      <p style="font-size:.8rem;opacity:.85;">Cek status di menu Pesanan dengan invoice dan kontak Anda.</p>`;
    btn.style.display = "none";
    inputs.style.display = "none";
    saveLocalOrder(row.r_invoice, contact);
    out.insertAdjacentHTML("beforeend", confirmButtonsHTML(row.r_invoice, activeModalProduct.title, row.r_total, true));
    out.insertAdjacentHTML("beforeend", `<button type="button" class="pill-btn outline" onclick="copyInvoice('${row.r_invoice}')" style="margin-top:10px;background:rgba(255,255,255,.14);color:#fff;border:1.5px solid rgba(255,255,255,.7);">📋 Salin Nomor Invoice</button>`);
    watchPaymentStatus(row.r_invoice, contact, out);
  } catch (e) {
    showToast(e.message);
  } finally {
    btn.disabled = false;
  }
}

function closeItem() {
  const modal = document.getElementById("itemModal");
  if (modal) modal.classList.remove("open");
}

async function orderViaDiscord() {
  if (!activeModalProduct) return;
  const buyerInput = document.getElementById("mBuyerInput");
  const buyerName = buyerInput ? buyerInput.value.trim() : "Pembeli Web";

  const orderSummary = `Halo Admin Asthapedia, saya ingin order:\n• Layanan: ${activeModalProduct.title}\n• Pembeli: ${buyerName}\n• Harga: Mulai ${formatRupiah(activeModalProduct.price)}`;

  if (navigator.clipboard) {
    navigator.clipboard.writeText(orderSummary).catch(() => {});
  }

  // Jika Discord Webhook diisi, kirim langsung embed notifikasi ke channel Discord tanpa server/tunnel
  if (STORE_CONFIG.discordWebhookUrl) {
    try {
      await fetch(STORE_CONFIG.discordWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          embeds: [{
            title: "🛒 Pesanan Baru dari Website Asthapedia",
            color: 4095153,
            fields: [
              { name: "Layanan", value: activeModalProduct.title, inline: true },
              { name: "Pembeli", value: buyerName || "-", inline: true },
              { name: "Estimasi Harga", value: formatRupiah(activeModalProduct.price), inline: true }
            ]
          }]
        })
      });
    } catch (e) {}
  }

  showToast("📋 Format order disalin! Membuka Discord...");
  window.open(STORE_CONFIG.discordInviteUrl, "_blank", "noopener,noreferrer");
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

function applyTheme(theme) {
  const btn = document.getElementById("themeToggle");
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("asthapedia_theme", theme);
  if (btn) btn.textContent = theme === "night" ? "☀️" : "🌙";
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "daylight" ? "night" : "daylight");
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeItem(); closeSideMenu(); }
});

document.addEventListener("DOMContentLoaded", () => {
  initTopNavigation();
  applyTheme(localStorage.getItem("asthapedia_theme") || "daylight");
  loadCatalog();
  renderLocalOrders();

  const params = new URLSearchParams(window.location.search);
  const catParam = params.get("cat");

  if (document.getElementById("prodGrid")) {
    const validCats = ["all", "PRODUCTIVITY", "STREAMING", "UTILITY", "EDUCATION", "MUSIC", "DOMAIN"];
    if (catParam && validCats.includes(catParam)) {
      const targetTab = document.querySelector(`#categoryTabs .tab-btn[data-cat="${catParam}"]`);
      filterCat(catParam, targetTab);
    } else {
      renderCatalog();
    }
  }
});

// =========================================================================
// BATAS WAKTU BAYAR (hitung mundur), SALIN NOMINAL, SIMPAN QR
// Batas bayar 15 menit harus sama dengan aturan pembatalan otomatis di bot/database.
// =========================================================================
const PAYMENT_WINDOW_MS = 15 * 60 * 1000;

function parseDbTime(value) {
  if (!value) return NaN;
  let s = String(value).trim().replace(" ", "T").replace(/(\.\d{3})\d+/, "$1");   // Safari tidak menerima mikrodetik
  if (!/(Z|[+-]\d{2}:?\d{2})$/i.test(s)) s += "Z";                              // tanpa zona waktu dianggap UTC
  return Date.parse(s);
}

// Tenggat bayar: pakai r_expires_at bila ada, jika tidak dihitung dari r_created + batas bayar
function paymentDeadline(row, fallbackStartMs) {
  const exp = parseDbTime(row.r_expires_at);
  if (!isNaN(exp)) return exp;
  const created = parseDbTime(row.r_created);
  if (!isNaN(created)) return created + PAYMENT_WINDOW_MS;
  return fallbackStartMs ? fallbackStartMs + PAYMENT_WINDOW_MS : null;
}

function formatCountdown(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600), m = Math.floor((total % 3600) / 60), sec = total % 60;
  const pad = n => String(n).padStart(2, "0");
  return h ? `${h}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
}

function countdownHTML(deadlineMs, reorderAction, dimTargetId) {
  const reorderBtn = reorderAction
    ? `<button type="button" class="pill-btn solid" onclick="${reorderAction}">🔁 Buat Pesanan Ulang</button>`
    : `<a href="katalog.html" class="pill-btn solid">🔁 Buat Pesanan Ulang</a>`;
  const initial = formatCountdown(deadlineMs - Date.now());
  return `
    <div class="cd-box" data-deadline="${deadlineMs}"${dimTargetId ? ` data-dim="${dimTargetId}"` : ""}>
      <div class="cd-live">⏱️ Selesaikan pembayaran dalam <strong class="cd-clock">${initial}</strong></div>
      <div class="cd-expired">
        <p><strong>Batas waktu pembayaran habis.</strong> Pesanan ini akan dibatalkan otomatis.</p>
        <p>Sudah transfer? Kirim konfirmasi ke admin dulu sebelum membuat pesanan baru.</p>
        ${reorderBtn}
      </div>
    </div>`;
}

function tickCountdowns() {
  const now = Date.now();
  document.querySelectorAll(".cd-box[data-deadline]").forEach(box => {
    const left = Number(box.dataset.deadline) - now;
    const expired = left <= 0;
    box.classList.toggle("is-expired", expired);
    const clock = box.querySelector(".cd-clock");
    if (clock && !expired) clock.textContent = formatCountdown(left);
    if (box.dataset.dim) {
      const img = document.getElementById(box.dataset.dim);
      if (img) img.classList.toggle("qr-expired", expired);
    }
  });
}
setInterval(tickCountdowns, 1000);

function reorderQris() {
  if (!activeModalProduct) return;
  clearInterval(paymentWatchTimer);
  openItem(activeModalProduct.id);
  document.getElementById("mQrisBtn").textContent = "💳 Bayar via QRIS";
}

function copyNominal(amount) {
  if (!navigator.clipboard) return showToast("Browser tidak mendukung salin otomatis");
  navigator.clipboard.writeText(String(amount))
    .then(() => showToast(`Nominal ${formatRupiah(amount)} disalin`))
    .catch(() => showToast("Gagal menyalin, silakan salin manual"));
}

async function saveQrImage(invoice) {
  const img = document.getElementById("qrisImg");
  if (!img) return showToast("QR belum tersedia");
  const src = img.src;
  try {
    const res = await fetch(src);
    if (!res.ok) throw new Error("gagal mengunduh");
    const url = URL.createObjectURL(await res.blob());
    const a = document.createElement("a");
    a.href = url;
    a.download = `QRIS-${invoice}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    showToast("QR disimpan");
  } catch (e) {
    window.open(src, "_blank", "noopener,noreferrer");
    showToast("Tekan lama gambar QR, lalu pilih Simpan");
  }
}
