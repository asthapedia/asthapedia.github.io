// =========================================================================
// KONFIGURASI ASTHAPEDIA (TANPA CLOUDFLARE TUNNEL — LANGSUNG VIA GITHUB & WEBHOOK)
// 1. Jika ingin order dari web otomatis masuk ke channel Discord, isi discordWebhookUrl.
// 2. Bot Discord di Pterodactyl cukup update file orders.json di repo GitHub Anda,
//    maka halaman pesanan.html otomatis menampilkan status terbaru tanpa tunnel!
// =========================================================================
const STORE_CONFIG = {
  discordWebhookUrl: "", // Opsional: isi URL Webhook channel Discord Anda
  discordInviteUrl: "https://discord.gg/mw7rJ5QQGf",
  telegramUser: "asthapedia",
  whatsappNumber: "6285142295560",
  ordersJsonUrl: "orders.json"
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

const catalogData = [
  { id: 1, cat: "PRODUCTIVITY", title: "Muse AI", price: 10000, oldPrice: null, discount: null, sold: 34, stock: "Stok 6", available: true, featured: false },
  { id: 2, cat: "PRODUCTIVITY", title: "CapCut Pro", price: 24000, oldPrice: 35000, discount: "-31%", sold: 2421, stock: "Sisa 1", available: true, featured: true },
  { id: 3, cat: "PRODUCTIVITY", title: "ChatGPT Premium", price: 160000, oldPrice: 350000, discount: "-54%", sold: 2616, stock: "Sisa 2", available: true, featured: true },
  { id: 4, cat: "MUSIC", title: "Spotify Premium", price: 50000, oldPrice: 75000, discount: "-33%", sold: 384, stock: "Sisa 3", available: true, featured: true },
  { id: 5, cat: "PRODUCTIVITY", title: "Canva Premium", price: 5000, oldPrice: 10000, discount: "-50%", sold: 1583, stock: "Stok 27", available: true, featured: true },
  { id: 6, cat: "PRODUCTIVITY", title: "Getcontact Premium", price: 7000, oldPrice: 21000, discount: "-67%", sold: 299, stock: "Sisa 5", available: true, featured: true },
  { id: 7, cat: "STREAMING", title: "Prime Video", price: 12000, oldPrice: 20000, discount: "-40%", sold: 108, stock: "Stok 24", available: true, featured: false },
  { id: 8, cat: "UTILITY", title: "I Love PDF", price: 7000, oldPrice: 20000, discount: "-65%", sold: 38, stock: "Stok 26", available: true, featured: false },
  { id: 9, cat: "EDUCATION", title: "Microsoft Office 365", price: 30000, oldPrice: 100000, discount: "-70%", sold: 235, stock: "Stok 231", available: true, featured: true },
  { id: 10, cat: "UTILITY", title: "Windows 10 / 11 Pro", price: 25000, oldPrice: 50000, discount: "-50%", sold: 32, stock: "Sisa 1", available: true, featured: false },
  { id: 11, cat: "EDUCATION", title: "Microsoft Project", price: 50000, oldPrice: 120000, discount: "-58%", sold: 4, stock: "Stok 80", available: true, featured: false },
  { id: 12, cat: "EDUCATION", title: "Microsoft Visio", price: 50000, oldPrice: 120000, discount: "-58%", sold: 2, stock: "Stok 80", available: true, featured: false },
  { id: 13, cat: "PRODUCTIVITY", title: "Figma Pro", price: 100000, oldPrice: 200000, discount: "-50%", sold: 0, stock: "Sisa 5", available: true, featured: false },
  { id: 14, cat: "STREAMING", title: "Bstation", price: 12000, oldPrice: 15000, discount: "-20%", sold: 98, stock: "Stok 12", available: true, featured: false },
  { id: 15, cat: "PRODUCTIVITY", title: "Scribd", price: 6000, oldPrice: 10000, discount: "-40%", sold: 80, stock: "Stok 18", available: true, featured: false },
  { id: 16, cat: "UTILITY", title: "HMA VPN", price: 6000, oldPrice: 15000, discount: "-60%", sold: 172, stock: "Stok 53", available: true, featured: false },
  { id: 17, cat: "UTILITY", title: "Express VPN", price: 3500, oldPrice: 15000, discount: "-77%", sold: 169, stock: "Stok 64", available: true, featured: false },
  { id: 18, cat: "PRODUCTIVITY", title: "Wink Premium", price: 4000, oldPrice: 8000, discount: "-50%", sold: 93, stock: "Stok 51", available: true, featured: false },
  { id: 19, cat: "PRODUCTIVITY", title: "Remini Premium", price: 3500, oldPrice: null, discount: null, sold: 11, stock: "Stok 32", available: true, featured: false },
  { id: 20, cat: "STREAMING", title: "Youku Premium", price: 8000, oldPrice: 10000, discount: "-20%", sold: 15, stock: "Stok 16", available: true, featured: false },
  { id: 21, cat: "PRODUCTIVITY", title: "Gemini Pro + GDrive 2TB", price: 15000, oldPrice: null, discount: null, sold: 24, stock: "Habis", available: false, featured: false },
  { id: 22, cat: "STREAMING", title: "Netflix", price: 25000, oldPrice: 50000, discount: "-50%", sold: 412, stock: "Habis", available: false, featured: false },
  { id: 23, cat: "PRODUCTIVITY", title: "Claude Pro", price: 160000, oldPrice: 250000, discount: "-36%", sold: 45, stock: "Habis", available: false, featured: false },
  { id: 24, cat: "STREAMING", title: "Disney+ Hotstar", price: 15000, oldPrice: 30000, discount: "-50%", sold: 199, stock: "Habis", available: false, featured: false },
  { id: 25, cat: "MUSIC", title: "YouTube Premium", price: 4500, oldPrice: 10000, discount: "-55%", sold: 739, stock: "Habis", available: false, featured: false },
  { id: 26, cat: "MUSIC", title: "Apple Music", price: 2500, oldPrice: 10000, discount: "-75%", sold: 127, stock: "Habis", available: false, featured: false },
  { id: 27, cat: "STREAMING", title: "Vidio Platinum", price: 15000, oldPrice: null, discount: null, sold: 414, stock: "Habis", available: false, featured: false },
  { id: 28, cat: "STREAMING", title: "Viu Premium", price: 3000, oldPrice: null, discount: null, sold: 184, stock: "Habis", available: false, featured: false },
  { id: 29, cat: "PRODUCTIVITY", title: "Alight Motion", price: 2000, oldPrice: 5000, discount: "-60%", sold: 69, stock: "Habis", available: false, featured: false },
  { id: 30, cat: "PRODUCTIVITY", title: "Zoom Premium", price: 4000, oldPrice: 10000, discount: "-60%", sold: 177, stock: "Habis", available: false, featured: false },
  { id: 31, cat: "UTILITY", title: "Surfshark VPN", price: 25000, oldPrice: 35000, discount: "-29%", sold: 1, stock: "Habis", available: false, featured: false },
  { id: 32, cat: "PRODUCTIVITY", title: "PicsArt Pro", price: 3500, oldPrice: 5000, discount: "-30%", sold: 18, stock: "Habis", available: false, featured: false },
  { id: 33, cat: "PRODUCTIVITY", title: "Meitu Premium", price: 4000, oldPrice: null, discount: null, sold: 128, stock: "Habis", available: false, featured: false },
  { id: 34, cat: "UTILITY", title: "TradingView Premium", price: 15000, oldPrice: null, discount: null, sold: 14, stock: "Habis", available: false, featured: false },
  { id: 35, cat: "STREAMING", title: "WeTV VIP", price: 10000, oldPrice: 12000, discount: "-17%", sold: 2, stock: "Habis", available: false, featured: false },
  { id: 36, cat: "PRODUCTIVITY", title: "Leonardo AI", price: 18000, oldPrice: 25000, discount: "-28%", sold: 19, stock: "Habis", available: false, featured: false },
  { id: 37, cat: "STREAMING", title: "Crunchyroll", price: 8000, oldPrice: 15000, discount: "-47%", sold: 36, stock: "Habis", available: false, featured: false },
  { id: 38, cat: "STREAMING", title: "Loklok", price: 15000, oldPrice: 25000, discount: "-40%", sold: 6, stock: "Habis", available: false, featured: false },
  { id: 39, cat: "UTILITY", title: "VCC Trial Aplikasi", price: 5000, oldPrice: null, discount: null, sold: 9, stock: "Habis", available: false, featured: false },
  { id: 40, cat: "PRODUCTIVITY", title: "Grok AI", price: 5000, oldPrice: 7000, discount: "-29%", sold: 104, stock: "Habis", available: false, featured: false },
  { id: 41, cat: "PRODUCTIVITY", title: "Kiro AI", price: 17000, oldPrice: 30000, discount: "-43%", sold: 34, stock: "Habis", available: false, featured: false },
  { id: 42, cat: "PRODUCTIVITY", title: "Devin AI Windsurf", price: 7000, oldPrice: 10000, discount: "-30%", sold: 89, stock: "Habis", available: false, featured: false },
  { id: 43, cat: "STREAMING", title: "HBO MAX", price: 7000, oldPrice: 15000, discount: "-53%", sold: 11, stock: "Habis", available: false, featured: false },
  { id: 44, cat: "STREAMING", title: "iQiyi", price: 8000, oldPrice: 10000, discount: "-20%", sold: 0, stock: "Habis", available: false, featured: false },
  { id: 45, cat: "STREAMING", title: "Drakor ID", price: 8000, oldPrice: 15000, discount: "-47%", sold: 0, stock: "Habis", available: false, featured: false },
  { id: 46, cat: "PRODUCTIVITY", title: "CamScanner", price: 1000, oldPrice: 10000, discount: "-90%", sold: 1, stock: "Habis", available: false, featured: false },
  { id: 47, cat: "DOMAIN", title: "Domain Murah", price: 25000, oldPrice: 100000, discount: "-75%", sold: 15, stock: "Habis", available: false, featured: false },
  { id: 48, cat: "UTILITY", title: "Upcloud", price: 15000, oldPrice: 50000, discount: "-70%", sold: 2, stock: "Habis", available: false, featured: false },
  { id: 49, cat: "PRODUCTIVITY", title: "Adobe Creative Cloud", price: 30000, oldPrice: 50000, discount: "-40%", sold: 4, stock: "Habis", available: false, featured: false },
  { id: 50, cat: "UTILITY", title: "GitHub Copilot", price: 40000, oldPrice: 50000, discount: "-20%", sold: 5, stock: "Habis", available: false, featured: false },
  { id: 51, cat: "EDUCATION", title: "GitHub Student", price: 35000, oldPrice: 50000, discount: "-30%", sold: 7, stock: "Habis", available: false, featured: false }
];

let ordersData = [
  {
    orderId: "AST-20261212-01",
    product: "CapCut Pro (1 Bulan)",
    buyer: "Rizky A. (Discord)",
    channel: "Discord",
    total: 24015,
    status: "sent",
    statusLabel: "Sudah Dikirim",
    steps: [
      { state: "done", title: "Pembayaran QRIS Terverifikasi", desc: "Mutasi pembayaran Rp 24.015 masuk otomatis.", time: "22.10 WIB" },
      { state: "done", title: "Penyiapan Akun & Lisensi", desc: "Sistem mengambil stok akun CapCut Pro terenkripsi.", time: "22.11 WIB" },
      { state: "done", title: "Pesanan Sudah Dikirim", desc: "Invoice dan detail akun telah terkirim ke DM pembeli.", time: "22.12 WIB" }
    ]
  },
  {
    orderId: "AST-20261212-02",
    product: "Canva Premium (Invite Tim)",
    buyer: "Nadia P. (WhatsApp)",
    channel: "WhatsApp",
    total: 5012,
    status: "processing",
    statusLabel: "Sedang Diproses",
    steps: [
      { state: "done", title: "Pembayaran QRIS Terverifikasi", desc: "Pembayaran Rp 5.012 berhasil dikonfirmasi.", time: "22.28 WIB" },
      { state: "active", title: "Sedang Diproses Admin", desc: "Admin sedang mengirimkan tautan undangan tim ke email pembeli (estimasi 1–3 menit).", time: "Sekarang" },
      { state: "pending", title: "Pengiriman & Konfirmasi Garansi", desc: "Bukti aktivasi akan dikirimkan melalui chat WhatsApp.", time: "Menunggu" }
    ]
  },
  {
    orderId: "AST-20261212-03",
    product: "ChatGPT Premium",
    buyer: "@fajar_dev (Telegram)",
    channel: "Telegram",
    total: 160021,
    status: "processing",
    statusLabel: "Sedang Diproses",
    steps: [
      { state: "done", title: "Pembayaran QRIS Diterima", desc: "Transaksi Rp 160.021 tercatat pada sistem.", time: "22.31 WIB" },
      { state: "active", title: "Sedang Diproses Sistem", desc: "Pengecekan ketersediaan slot & aktivasi akun privat.", time: "Sekarang" },
      { state: "pending", title: "Pengiriman ke Telegram", desc: "Detail akses akan otomatis masuk ke bot/chat Telegram.", time: "Menunggu" }
    ]
  }
];

let currentCategory = "all";
let searchQuery = "";
let currentOrderStatus = "all";
let activeModalProduct = null;

function formatRupiah(num) {
  return "Rp " + Number(num || 0).toLocaleString("id-ID");
}

function initTopNavigation() {
  const page = document.body.dataset.page || "beranda";

  const navbarHTML = `
    <header class="top-navbar">
      <div class="nav-left-icons">
        <a href="pesanan.html" class="icon-square-btn dark" title="Status Pesanan">📦</a>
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
    <div class="vertical-prod-card" onclick="openItem(${item.id})">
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
    <div class="prod-card ${item.available ? '' : 'soldout'}" onclick="openItem(${item.id})">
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
// STATUS PESANAN (MEMBACA orders.json DARI REPOSITORY GITHUB)
// =========================================================================
async function loadOrdersFromJson() {
  try {
    const res = await fetch(`${STORE_CONFIG.ordersJsonUrl}?t=${Date.now()}`, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        ordersData = data;
      }
    }
  } catch (e) {
    // Tetap gunakan data contoh bawaan jika dibuka lokal tanpa server HTTP
  }
  renderOrders();
}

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
        <p style="font-size:0.82rem;color:#E6F0F8;line-height:1.5;">
          Masukkan username Discord atau email Anda, lalu lanjutkan pemesanan melalui kanal di bawah.
        </p>

        <div class="modal-specs">
          <div class="spec-row"><span>Harga Mulai</span><strong id="mPrice">Rp 0</strong></div>
          <div class="spec-row"><span>Status Ketersediaan</span><strong id="mStock">Tersedia</strong></div>
          <div class="spec-row"><span>Total Terjual</span><strong id="mSold">0 Terjual</strong></div>
          <div class="spec-row"><span>Metode Bayar</span><strong>QRIS / E-Wallet / Bank</strong></div>
        </div>

        <div class="modal-input-box">
          <label for="mBuyerInput">Username Discord / Email Penerima</label>
          <input type="text" id="mBuyerInput" placeholder="Contoh: astha#1234 atau email@gmail.com" />
        </div>

        <div style="display:flex;flex-direction:column;gap:9px;">
          <button type="button" onclick="orderViaDiscord()" class="pill-btn solid" style="background:#1E293B;width:100%;padding:12px;">
            🚀 Order via Discord
          </button>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <a id="mTgBtn" href="https://t.me/${STORE_CONFIG.telegramUser}" target="_blank" rel="noopener noreferrer" class="pill-btn outline" style="border-color:#fff;color:#fff;">✈️ Telegram</a>
            <a id="mWaBtn" href="https://wa.me/${STORE_CONFIG.whatsappNumber}" target="_blank" rel="noopener noreferrer" class="pill-btn outline" style="border-color:#fff;color:#fff;">💬 WhatsApp</a>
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

  const msg = encodeURIComponent(`Halo Admin Asthapedia, saya ingin order:\n• Layanan: ${d.title} (${d.cat})\n• Harga: Mulai ${formatRupiah(d.price)}\n• Metode: QRIS`);
  document.getElementById("mWaBtn").href = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${msg}`;
  document.getElementById("mTgBtn").href = `https://t.me/${STORE_CONFIG.telegramUser}?text=${msg}`;

  document.getElementById("itemModal").classList.add("open");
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
  if (e.key === "Escape") closeItem();
});

document.addEventListener("DOMContentLoaded", () => {
  initTopNavigation();
  applyTheme(localStorage.getItem("asthapedia_theme") || "daylight");
  renderBentoFeatured();
  loadOrdersFromJson();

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
