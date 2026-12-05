const catalogData = [
  {
    id: 0,
    catKey: "redfinger",
    cat: "Redfinger Cloud Phone",
    title: "VIP 7 Hari",
    sub: "Kode redeem resmi 12 digit untuk cloud phone Android aktif 24 jam nonstop.",
    priceDisplay: "Rp 19.000",
    basePrice: 19000,
    stock: "Stok Tersedia",
    featured: false,
    desc: "Kode redeem resmi 12 digit untuk perangkat virtual Android 24 jam nonstop tanpa membebani baterai & kuota HP.",
    variants: [
      { name: "VIP 7 Hari (All Server SG/Asia)", price: 19000, label: "Rp 19.000" },
      { name: "Pengiriman Otomatis via DM Discord", price: 0, label: "Instan" },
      { name: "Garansi Kode Resmi Valid", price: 0, label: "100%" }
    ]
  },
  {
    id: 1,
    catKey: "redfinger",
    cat: "Redfinger • Terlaris",
    title: "VIP 30 Hari",
    sub: "Paket langganan bulanan paling hemat dan stabil untuk AFK game 24/7.",
    priceDisplay: "Rp 58.000",
    basePrice: 58000,
    stock: "Terlaris",
    featured: true,
    desc: "Pilihan paling hemat untuk pemakaian cloud phone bulanan yang stabil dengan pengiriman kode detik itu juga.",
    variants: [
      { name: "VIP 30 Hari (All Server SG/Asia)", price: 58000, label: "Rp 58.000" },
      { name: "Pengiriman Otomatis via DM Discord", price: 0, label: "Instan" },
      { name: "Garansi Kode Resmi Valid", price: 0, label: "100%" }
    ]
  },
  {
    id: 2,
    catKey: "app",
    cat: "App Premium • Editing",
    title: "Alight Motion & CapCut",
    sub: "Buka semua efek pro & ekspor resolusi tinggi tanpa watermark.",
    priceDisplay: "Mulai Rp 1.500",
    basePrice: 1500,
    stock: "Ready",
    featured: false,
    desc: "Akses fitur editing pro tanpa watermark dengan proses aktivasi cepat dan bergaransi penuh.",
    variants: [
      { name: "Alight Motion 1 Tahun (Private)", price: 1500, label: "Rp 1.500" },
      { name: "CapCut Pro 7 Hari (Shared)", price: 2000, label: "Rp 2.000" }
    ]
  },
  {
    id: 3,
    catKey: "app",
    cat: "App Premium • Hiburan",
    title: "Viu & Spotify Premium",
    sub: "Nonton drama Asia & dengar musik bebas iklan dengan audio jernih.",
    priceDisplay: "Mulai Rp 1.500",
    basePrice: 1500,
    stock: "Ready",
    featured: false,
    desc: "Streaming film dan musik bebas iklan dengan garansi penuh selama masa aktif berlangganan.",
    variants: [
      { name: "Viu Premium 3 Bulan (Private)", price: 1500, label: "Rp 1.500" },
      { name: "Viu Premium 1 Tahun (Private)", price: 2000, label: "Rp 2.000" },
      { name: "Spotify Individual 1 Bulan", price: 18000, label: "Rp 18.000" }
    ]
  },
  {
    id: 4,
    catKey: "app",
    cat: "App Premium • Desain",
    title: "Canva Pro Tim & Edu",
    sub: "Akses jutaan aset grafis, font, dan background remover via invite tim.",
    priceDisplay: "Mulai Rp 1.500",
    basePrice: 1500,
    stock: "Ready",
    featured: false,
    desc: "Akses ribuan template dan elemen premium Canva langsung ke akun pribadi kamu via undangan tim.",
    variants: [
      { name: "Canva Pro 1 Bulan (Invite)", price: 1500, label: "Rp 1.500" },
      { name: "Canva Pro 3 Bulan (Invite)", price: 2500, label: "Rp 2.500" },
      { name: "Canva Pro 6 Bulan (Invite)", price: 3000, label: "Rp 3.000" },
      { name: "Canva Pro 12 Bulan (Invite)", price: 6000, label: "Rp 6.000" }
    ]
  },
  {
    id: 5,
    catKey: "nokos",
    cat: "Nomor Virtual (+62)",
    title: "Nokos OTP Indonesia",
    sub: "Nomor sekali pakai untuk verifikasi WA, IG, FB, Shopee, dan Telegram.",
    priceDisplay: "Mulai Rp 4.700",
    basePrice: 4700,
    stock: "Auto OTP",
    featured: false,
    desc: "Nomor virtual Indonesia (+62) sekali pakai untuk verifikasi akun. Saldo otomatis kembali jika OTP gagal masuk.",
    variants: [
      { name: "Instagram (ig)", price: 4700, label: "Rp 4.700" },
      { name: "Facebook (fb)", price: 4700, label: "Rp 4.700" },
      { name: "Kopi Kenangan (bcq)", price: 4700, label: "Rp 4.700" },
      { name: "WhatsApp (wa)", price: 5400, label: "Rp 5.400" },
      { name: "Shopee (ka)", price: 5400, label: "Rp 5.400" },
      { name: "Telegram (tg)", price: 6100, label: "Rp 6.100" }
    ]
  }
];

const WA_NUMBER = "628970066628";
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
              <strong>Dasbor v2.0</strong>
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
          <a href="katalog.html?cat=redfinger" class="nav-item ${page === 'katalog' && catParam === 'redfinger' ? 'active' : ''}">
            <span class="nav-item-left">☁️ Redfinger Cloud</span>
            <span class="nav-pill">2</span>
          </a>
          <a href="katalog.html?cat=app" class="nav-item ${page === 'katalog' && catParam === 'app' ? 'active' : ''}">
            <span class="nav-item-left">✨ App Premium</span>
            <span class="nav-pill">3</span>
          </a>
          <a href="katalog.html?cat=nokos" class="nav-item ${page === 'katalog' && catParam === 'nokos' ? 'active' : ''}">
            <span class="nav-item-left">📱 Nokos OTP (+62)</span>
            <span class="nav-pill">6+ App</span>
          </a>

          <div class="nav-label">Bantuan & Komunitas</div>
          <a href="panduan.html" class="nav-item ${page === 'panduan' ? 'active' : ''}">
            <span class="nav-item-left">📘 Panduan & QRIS</span>
          </a>
          <a href="https://t.me/asthapedia" target="_blank" rel="noopener noreferrer" class="nav-item">
            <span class="nav-item-left">✈️ Channel Telegram</span>
          </a>
          <a href="https://wa.me/${WA_NUMBER}" target="_blank" rel="noopener noreferrer" class="nav-item">
            <span class="nav-item-left">💬 Support WhatsApp</span>
          </a>
        </div>
      </div>

      <div class="sidebar-foot">
        <div class="mini-server-card">
          <div class="mini-server-row">
            <span style="font-weight:700;"><span class="pulse-dot"></span>Auto-Bot Discord</span>
            <span style="color:var(--success);font-weight:800;">99.9%</span>
          </div>
          <div style="color:var(--text-muted);font-size:0.71rem;">QRIS Otomatis • Kirim ke DM</div>
        </div>
        <a href="https://discord.gg/PqAvPRPmcv" target="_blank" rel="noopener noreferrer" class="discord-pill">
          🚀 Masuk Bot Discord 24/7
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
          <input type="text" id="searchInput" placeholder="Cari Redfinger, Canva, WA..." oninput="handleSearchInput()" onkeydown="handleSearchKey(event)" />
          <button class="search-clear" id="searchClear" onclick="clearSearch()">✕</button>
        </div>
        <button class="theme-btn" id="themeToggle" onclick="toggleTheme()">
          <span id="themeIcon">🌙</span> <span class="btn-label" id="themeLabel">Mode Angkasa</span>
        </button>
      </div>
    </header>

    <div class="live-ticker">
      <span class="ticker-badge">● LIVE FEED</span>
      <div class="ticker-text" id="tickerText">⚡ Transaksi sukses: Redfinger VIP 30 Hari terkirim otomatis via DM Discord (baru saja)</div>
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

function renderCatalog() {
  const grid = document.getElementById("prodGrid");
  if (!grid) return;

  const sortSelect = document.getElementById("sortSelect");
  const sortMode = sortSelect ? sortSelect.value : "default";

  let filtered = catalogData.filter(item => {
    const matchCat = currentCategory === "all" || item.catKey === currentCategory;
    const searchable = (item.title + " " + item.cat + " " + item.sub + " " + item.variants.map(v => v.name).join(" ")).toLowerCase();
    const matchSearch = searchable.includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  if (sortMode === "price-asc") filtered.sort((a, b) => a.basePrice - b.basePrice);
  if (sortMode === "price-desc") filtered.sort((a, b) => b.basePrice - a.basePrice);

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <div style="font-size:2rem;margin-bottom:8px;">🛸</div>
        <strong>Produk tidak ditemukan</strong>
        <p style="font-size:0.82rem;color:var(--text-muted);margin:4px 0 12px;">Coba kata kunci lain atau tampilkan semua layanan.</p>
        <button class="btn-outline" onclick="clearSearch(); filterCat('all', document.querySelector('.tab-btn'))">Reset Filter</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <div class="prod-card ${item.featured ? 'featured' : ''}" onclick="openItem(${item.id})">
      <div>
        <div class="p-top">
          <span class="p-badge">${item.cat}</span>
          <span class="stock-tag">● ${item.stock}</span>
        </div>
        <div class="p-title">${item.title}</div>
        <div class="p-sub">${item.sub}</div>
      </div>
      <div>
        <div class="p-price-row">
          <div class="p-price">${item.priceDisplay}</div>
          <div class="p-variants">${item.variants.filter(v => v.price > 0).length} Paket</div>
        </div>
        <div class="p-foot">
          <span>Lihat rincian & harga</span>
          <span>→</span>
        </div>
      </div>
    </div>
  `).join("");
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
        <div class="p-badge" id="mCat">Kategori</div>
        <h2 id="mTitle" style="font-size:1.3rem;font-weight:800;margin:6px 0;">Judul</h2>
        <p id="mDesc" style="font-size:0.84rem;color:var(--text-muted);line-height:1.5;">Keterangan</p>
        <div style="font-size:0.74rem;font-weight:700;color:var(--text-muted);margin-top:14px;">Pilih / Ketuk Varian Paket:</div>
        <ul class="price-list" id="mPrices"></ul>
        <div style="display:flex;flex-direction:column;gap:9px;">
          <a href="https://discord.gg/PqAvPRPmcv" target="_blank" rel="noopener noreferrer" class="btn-primary">
            🚀 Beli Otomatis via Discord (QRIS)
          </a>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <a href="https://t.me/asthapedia" target="_blank" rel="noopener noreferrer" class="btn-outline">✈️ Telegram</a>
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
  document.getElementById("mDesc").textContent = d.desc;

  const listEl = document.getElementById("mPrices");
  listEl.innerHTML = d.variants.map((v, idx) => `
    <li class="${idx === 0 ? 'selected' : ''}" onclick="selectModalVariant(this, '${d.title} - ${v.name}', '${v.label}')">
      <span>${v.name}</span>
      <strong>${v.label}</strong>
    </li>
  `).join("");

  const firstVar = d.variants[0];
  updateModalWaLink(`${d.title} - ${firstVar.name}`, firstVar.label);
  document.getElementById("itemModal").classList.add("open");
}

function selectModalVariant(el, productName, priceLabel) {
  document.querySelectorAll("#mPrices li").forEach(li => li.classList.remove("selected"));
  el.classList.add("selected");
  updateModalWaLink(productName, priceLabel);
}

function updateModalWaLink(productName, priceLabel) {
  const msg = encodeURIComponent(`Halo Admin Asthapedia, saya ingin order:
• Produk: ${productName}
• Harga: ${priceLabel}
• Metode: QRIS`);
  document.getElementById("mWaBtn").href = `https://wa.me/${WA_NUMBER}?text=${msg}`;
}

function closeItem() {
  const modal = document.getElementById("itemModal");
  if (modal) modal.classList.remove("open");
}

function initCalculator() {
  const select = document.getElementById("calcProduct");
  if (!select) return;

  const options = [];
  catalogData.forEach(item => {
    item.variants.forEach(v => {
      if (v.price > 0) {
        options.push({
          label: `${item.title} — ${v.name} (${v.label})`,
          name: `${item.title} - ${v.name}`,
          price: v.price
        });
      }
    });
  });

  select.innerHTML = options.map((o, idx) =>
    `<option value="${idx}" data-price="${o.price}" data-name="${o.name}" ${o.price === 58000 ? 'selected' : ''}>${o.label}</option>`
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

  const orderMsg = `Halo Asthapedia, saya mau order:
• Layanan: ${name}
• Jumlah: ${qty}x
• Pembayaran: ${pay}
• Total Estimasi: ${formatRupiah(total)}`;
  document.getElementById("waDirectBtn").href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(orderMsg)}`;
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
    icon.textContent = theme === "space" ? "☁️" : "🌙";
    label.textContent = theme === "space" ? "Mode Awan" : "Mode Angkasa";
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "cloud" ? "space" : "cloud");
}

const feedItems = [
  "⚡ Transaksi sukses: Redfinger VIP 30 Hari terkirim otomatis via DM Discord (baru saja)",
  "🔐 Nokos OTP WhatsApp (+62) berhasil diterima dalam 8 detik",
  "✨ Canva Pro 12 Bulan aktif via invite tim otomatis",
  "☁️ Redfinger VIP 7 Hari redeem sukses — Server SG Ready",
  "💳 Pembayaran QRIS terverifikasi otomatis 24/7 tanpa antre"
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
  applyTheme(localStorage.getItem("asthapedia_theme") || "cloud");

  const params = new URLSearchParams(window.location.search);
  const catParam = params.get("cat");
  const qParam = params.get("q");
  const itemParam = params.get("item");

  if (qParam) {
    searchQuery = qParam;
    const input = document.getElementById("searchInput");
    const clearBtn = document.getElementById("searchClear");
    if (input) input.value = qParam;
    if (clearBtn) clearBtn.style.display = "inline-block";
  }

  if (document.getElementById("prodGrid")) {
    if (catParam && ["all", "redfinger", "app", "nokos"].includes(catParam)) {
      const tabMap = { all: 0, redfinger: 1, app: 2, nokos: 3 };
      const tabs = document.querySelectorAll(".tab-btn");
      filterCat(catParam, tabs[tabMap[catParam]]);
    } else {
      renderCatalog();
    }

    if (itemParam !== null && !isNaN(parseInt(itemParam, 10))) {
      openItem(parseInt(itemParam, 10));
    }
  }

  initCalculator();
});
