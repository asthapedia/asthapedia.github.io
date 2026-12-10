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

const WA_NUMBER = "628970066628";
const TG_USER = "asthapedia";
const DISCORD_URL = "https://discord.gg/PqAvPRPmcv";

let currentCategory = "all";
let searchQuery = "";

function formatRupiah(num) {
  return "Rp " + num.toLocaleString("id-ID");
}

function initSharedLayout() {
  const page = document.body.dataset.page || "beranda";
  const params = new URLSearchParams(window.location.search);
  const catParam = params.get("cat") || "all";

  const sidebarHTML = `
    <div class="sidebar-overlay" id="sidebarOverlay" onclick="closeSidebar()"></div>
    <aside class="sidebar" id="sidebar">
      <div>
        <div class="brand-box">
          <div class="brand-left">
            <div class="astro-badge">👨‍🚀</div>
            <div class="brand-text">
              <span>Asthapedia</span>
              <strong>Digital Store</strong>
            </div>
          </div>
          <button class="close-sidebar-btn" onclick="closeSidebar()" aria-label="Tutup Menu">✕</button>
        </div>

        <div class="nav-group">
          <div class="nav-label">Menu Utama</div>
          <a href="index.html" class="nav-item ${page === 'beranda' ? 'active' : ''}">
            <span class="nav-item-left">🪐 Beranda</span>
          </a>
          <a href="katalog.html" class="nav-item ${page === 'katalog' && catParam === 'all' ? 'active' : ''}">
            <span class="nav-item-left">🛒 Semua Katalog</span>
            <span class="nav-pill">${catalogData.length}</span>
          </a>
          <a href="kalkulator.html" class="nav-item ${page === 'kalkulator' ? 'active' : ''}">
            <span class="nav-item-left">🧮 Estimasi Order</span>
          </a>

          <div class="nav-label">Kategori Layanan</div>
          <a href="katalog.html?cat=PRODUCTIVITY" class="nav-item ${page === 'katalog' && catParam === 'PRODUCTIVITY' ? 'active' : ''}">
            <span class="nav-item-left">💼 Productivity</span>
            <span class="nav-pill">21</span>
          </a>
          <a href="katalog.html?cat=STREAMING" class="nav-item ${page === 'katalog' && catParam === 'STREAMING' ? 'active' : ''}">
            <span class="nav-item-left">🎬 Streaming</span>
            <span class="nav-pill">13</span>
          </a>
          <a href="katalog.html?cat=UTILITY" class="nav-item ${page === 'katalog' && catParam === 'UTILITY' ? 'active' : ''}">
            <span class="nav-item-left">🛠️ Utility &amp; VPN</span>
            <span class="nav-pill">9</span>
          </a>
          <a href="katalog.html?cat=EDUCATION" class="nav-item ${page === 'katalog' && catParam === 'EDUCATION' ? 'active' : ''}">
            <span class="nav-item-left">🎓 Education</span>
            <span class="nav-pill">4</span>
          </a>
          <a href="katalog.html?cat=MUSIC" class="nav-item ${page === 'katalog' && catParam === 'MUSIC' ? 'active' : ''}">
            <span class="nav-item-left">🎧 Music</span>
            <span class="nav-pill">3</span>
          </a>

          <div class="nav-label">Bantuan &amp; Kanal Order</div>
          <a href="panduan.html" class="nav-item ${page === 'panduan' ? 'active' : ''}">
            <span class="nav-item-left">📘 Panduan &amp; Garansi</span>
          </a>
          <a href="https://t.me/${TG_USER}" target="_blank" rel="noopener noreferrer" class="nav-item">
            <span class="nav-item-left">✈️ Telegram</span>
          </a>
          <a href="https://wa.me/${WA_NUMBER}" target="_blank" rel="noopener noreferrer" class="nav-item">
            <span class="nav-item-left">💬 WhatsApp</span>
          </a>
        </div>
      </div>

      <div class="sidebar-foot">
        <div class="mini-server-card">
          <div class="mini-server-row">
            <span style="font-weight:700;"><span class="pulse-dot"></span>Layanan Aktif</span>
            <span style="color:var(--success);font-weight:800;">24/7</span>
          </div>
          <div style="color:var(--text-muted);font-size:0.71rem;">Order via Discord, Telegram &amp; WA</div>
        </div>
        <a href="${DISCORD_URL}" target="_blank" rel="noopener noreferrer" class="discord-pill">
          Gabung Server Discord
        </a>
      </div>
    </aside>
  `;

  const crumbLabels = {
    beranda: "BERANDA",
    katalog: "KATALOG LAYANAN",
    kalkulator: "ESTIMASI ORDER",
    panduan: "PANDUAN & BANTUAN"
  };

  const topbarHTML = `
    <header class="topbar">
      <div class="topbar-left">
        <button class="menu-toggle" onclick="openSidebar()" aria-label="Buka Menu">☰</button>
        <div class="breadcrumb">ASTHAPEDIA / <span id="crumbText">${crumbLabels[page] || "BERANDA"}</span></div>
      </div>

      <div class="topbar-right">
        <div class="search-box">
          <span>🔍</span>
          <input type="text" id="searchInput" placeholder="Cari Spotify, CapCut, Canva..." oninput="handleSearchInput()" onkeydown="handleSearchKey(event)" />
          <button class="search-clear" id="searchClear" onclick="clearSearch()">✕</button>
        </div>
        <button class="theme-btn" id="themeToggle" onclick="toggleTheme()">
          <span id="themeIcon">🌙</span> <span class="btn-label" id="themeLabel">Mode Malam</span>
        </button>
      </div>
    </header>

    <div class="live-ticker">
      <span class="ticker-badge">● INFO STOK</span>
      <div class="ticker-text" id="tickerText">✨ Canva Premium, CapCut Pro, Spotify &amp; Microsoft Office 365 siap dipesan hari ini</div>
    </div>
  `;

  const bottomNavHTML = `
    <nav class="mobile-bottom-nav" aria-label="Navigasi Cepat HP">
      <a href="index.html" class="mob-nav-btn ${page === 'beranda' ? 'active' : ''}">
        <span class="ico">🪐</span><span>Beranda</span>
      </a>
      <a href="katalog.html" class="mob-nav-btn ${page === 'katalog' ? 'active' : ''}">
        <span class="ico">🛒</span><span>Katalog</span>
      </a>
      <a href="kalkulator.html" class="mob-nav-btn ${page === 'kalkulator' ? 'active' : ''}">
        <span class="ico">🧮</span><span>Hitung</span>
      </a>
      <a href="panduan.html" class="mob-nav-btn ${page === 'panduan' ? 'active' : ''}">
        <span class="ico">📘</span><span>Panduan</span>
      </a>
    </nav>
    <div class="toast" id="toast">Berhasil disalin!</div>
  `;

  document.body.insertAdjacentHTML("afterbegin", sidebarHTML);
  const mainWrap = document.querySelector(".main-wrap");
  if (mainWrap) mainWrap.insertAdjacentHTML("afterbegin", topbarHTML);
  document.body.insertAdjacentHTML("beforeend", bottomNavHTML);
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
        <div class="p-price-block">
          ${item.oldPrice ? `<span class="p-old-price">${formatRupiah(item.oldPrice)}</span>` : ''}
          <div class="p-price-row">
            <div class="p-price">Mulai ${formatRupiah(item.price)}</div>
          </div>
        </div>
        <div class="p-foot">
          <span>${item.available ? 'Pilih kanal order' : 'Lihat detail produk'}</span>
          <span>→</span>
        </div>
      </div>
    </div>
  `;
}

function renderFeaturedHome() {
  const featuredGrid = document.getElementById("featuredGrid");
  if (!featuredGrid) return;
  const featuredItems = catalogData.filter(item => item.featured).slice(0, 6);
  featuredGrid.innerHTML = featuredItems.map(createProductCardHTML).join("");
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
        <p style="font-size:0.82rem;color:var(--text-muted);margin:4px 0 12px;">Coba kata kunci lain atau tampilkan semua layanan.</p>
        <button class="btn-outline" onclick="clearSearch(); filterCat('all', document.querySelector('.tab-btn'))">Reset Filter</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(createProductCardHTML).join("");
}

function filterCat(cat, btn) {
  currentCategory = cat;
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderCatalog();
}

function handleSearchInput() {
  const input = document.getElementById("searchInput");
  const clearBtn = document.getElementById("searchClear");
  searchQuery = input.value.trim();
  clearBtn.style.display = searchQuery ? "inline-block" : "none";
  if (document.getElementById("prodGrid")) {
    renderCatalog();
  }
}

function handleSearchKey(e) {
  if (e.key === "Enter" && !document.getElementById("prodGrid")) {
    const val = document.getElementById("searchInput").value.trim();
    if (val) window.location.href = `katalog.html?q=${encodeURIComponent(val)}`;
  }
}

function clearSearch() {
  const input = document.getElementById("searchInput");
  if (input) input.value = "";
  searchQuery = "";
  const clearBtn = document.getElementById("searchClear");
  if (clearBtn) clearBtn.style.display = "none";
  renderCatalog();
}

function ensureModal() {
  if (document.getElementById("itemModal")) return;
  document.body.insertAdjacentHTML("beforeend", `
    <div class="modal-bg" id="itemModal" onclick="if(event.target.id==='itemModal')closeItem()">
      <div class="modal-card">
        <button class="m-close" onclick="closeItem()" aria-label="Tutup">✕</button>
        <div class="p-badge" id="mCat">KATEGORI</div>
        <h2 id="mTitle" style="font-size:1.32rem;font-weight:800;margin:6px 0;">Nama Produk</h2>
        <p style="font-size:0.83rem;color:var(--text-muted);line-height:1.5;">
          Pilih salah satu kanal pemesanan resmi di bawah untuk melanjutkan transaksi dengan admin atau bot Asthapedia.
        </p>

        <div class="modal-specs">
          <div class="spec-row"><span>Harga Mulai</span><strong id="mPrice" style="color:var(--accent);">Rp 0</strong></div>
          <div class="spec-row"><span>Status Ketersediaan</span><strong id="mStock">Tersedia</strong></div>
          <div class="spec-row"><span>Total Terjual</span><strong id="mSold">0 Terjual</strong></div>
          <div class="spec-row"><span>Metode Bayar</span><strong>QRIS / E-Wallet / Bank</strong></div>
        </div>

        <div style="display:flex;flex-direction:column;gap:9px;">
          <a href="${DISCORD_URL}" target="_blank" rel="noopener noreferrer" class="btn-primary">
            Order via Discord
          </a>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <a id="mTgBtn" href="https://t.me/${TG_USER}" target="_blank" rel="noopener noreferrer" class="btn-outline">✈️ Telegram</a>
            <a id="mWaBtn" href="https://wa.me/${WA_NUMBER}" target="_blank" rel="noopener noreferrer" class="btn-outline">💬 WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  `);
}

function openItem(id) {
  const d = catalogData.find(x => x.id === id);
  if (!d) return;
  ensureModal();

  document.getElementById("mCat").textContent = d.cat;
  document.getElementById("mTitle").textContent = d.title;
  document.getElementById("mPrice").textContent = `Mulai ${formatRupiah(d.price)}`;
  document.getElementById("mStock").textContent = d.stock;
  document.getElementById("mStock").style.color = d.available ? "var(--success)" : "var(--danger)";
  document.getElementById("mSold").textContent = `${d.sold.toLocaleString("id-ID")} Terjual`;

  const msg = encodeURIComponent(`Halo Admin Asthapedia, saya ingin order:\n• Layanan: ${d.title} (${d.cat})\n• Harga: Mulai ${formatRupiah(d.price)}\n• Metode: QRIS`);
  document.getElementById("mWaBtn").href = `https://wa.me/${WA_NUMBER}?text=${msg}`;
  document.getElementById("mTgBtn").href = `https://t.me/${TG_USER}?text=${msg}`;

  document.getElementById("itemModal").classList.add("open");
}

function closeItem() {
  const modal = document.getElementById("itemModal");
  if (modal) modal.classList.remove("open");
}

function initCalculator() {
  const select = document.getElementById("calcProduct");
  if (!select) return;

  select.innerHTML = catalogData.map(item =>
    `<option value="${item.id}" data-price="${item.price}" data-name="${item.title}" ${item.id === 5 ? 'selected' : ''}>
      ${item.title} — Mulai ${formatRupiah(item.price)} (${item.stock})
    </option>`
  ).join("");
  updateCalc();
}

function updateCalc() {
  const select = document.getElementById("calcProduct");
  if (!select) return "";
  const opt = select.options[select.selectedIndex];
  const price = parseInt(opt.dataset.price || "0", 10);
  const name = opt.dataset.name || "";
  const qty = Math.max(1, parseInt(document.getElementById("calcQty").value || "1", 10));
  const pay = document.getElementById("calcPay").value;
  const total = price * qty;

  document.getElementById("calcTotal").textContent = formatRupiah(total);

  const orderMsg = `Halo Asthapedia, saya mau order:\n• Layanan: ${name}\n• Jumlah: ${qty}x\n• Pembayaran: ${pay}\n• Total Estimasi: ${formatRupiah(total)}`;
  document.getElementById("waDirectBtn").href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(orderMsg)}`;
  const tgBtn = document.getElementById("tgDirectBtn");
  if (tgBtn) tgBtn.href = `https://t.me/${TG_USER}?text=${encodeURIComponent(orderMsg)}`;
  return orderMsg;
}

function copyOrderText() {
  const text = updateCalc();
  navigator.clipboard.writeText(text).then(() => {
    showToast("✅ Format order berhasil disalin!");
  }).catch(() => {
    showToast("⚠️ Gagal menyalin teks.");
  });
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

function openSidebar() {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("sidebarOverlay").classList.add("show");
}

function closeSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").classList.remove("show");
}

function applyTheme(theme) {
  const icon = document.getElementById("themeIcon");
  const label = document.getElementById("themeLabel");
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("asthapedia_theme", theme);
  if (icon && label) {
    icon.textContent = theme === "night" ? "☀️" : "🌙";
    label.textContent = theme === "night" ? "Mode Terang" : "Mode Malam";
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "daylight" ? "night" : "daylight");
}

/* Scroll Reveal & Parallax Bulan */
function initScrollAnimations() {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  }, { threshold: 0.08 });

  reveals.forEach(el => observer.observe(el));

  const moonBox = document.getElementById("moonOrbitBox");
  if (moonBox) {
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      if (y < 450) {
        moonBox.style.transform = `translateY(${y * 0.08}px) rotate(${y * 0.02}deg)`;
      }
    }, { passive: true });
  }
}

const feedItems = [
  "✨ Canva Premium, CapCut Pro, Spotify & Microsoft Office 365 siap dipesan hari ini",
  "💳 Pembayaran mendukung QRIS semua E-Wallet & Mobile Banking",
  "💬 Pemesanan cepat langsung melalui Discord, Telegram, atau WhatsApp resmi Asthapedia",
  "🛡️ Seluruh layanan bergaransi penuh sesuai masa aktif paket"
];
let feedIdx = 0;
setInterval(() => {
  const el = document.getElementById("tickerText");
  if (!el) return;
  el.style.opacity = 0;
  setTimeout(() => {
    feedIdx = (feedIdx + 1) % feedItems.length;
    el.textContent = feedItems[feedIdx];
    el.style.opacity = 1;
  }, 300);
}, 4500);

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeItem();
    closeSidebar();
  }
});

document.addEventListener("DOMContentLoaded", () => {
  initSharedLayout();
  applyTheme(localStorage.getItem("asthapedia_theme") || "daylight");
  initScrollAnimations();
  renderFeaturedHome();

  const params = new URLSearchParams(window.location.search);
  const catParam = params.get("cat");
  const qParam = params.get("q");

  if (qParam) {
    searchQuery = qParam;
    const input = document.getElementById("searchInput");
    const clearBtn = document.getElementById("searchClear");
    if (input) input.value = qParam;
    if (clearBtn) clearBtn.style.display = "inline-block";
  }

  if (document.getElementById("prodGrid")) {
    const validCats = ["all", "PRODUCTIVITY", "STREAMING", "UTILITY", "EDUCATION", "MUSIC", "DOMAIN"];
    if (catParam && validCats.includes(catParam)) {
      const targetTab = document.querySelector(`.tab-btn[data-cat="${catParam}"]`);
      filterCat(catParam, targetTab);
    } else {
      renderCatalog();
    }
  }

  initCalculator();
});