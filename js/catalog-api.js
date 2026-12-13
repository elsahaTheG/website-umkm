// produk 2 - sumber data - lokasi file JSON lokal
const DATA_URL = "data/products.json";

// produk 2 - ambil elemen DOM status, grid, ringkasan, unggulan, & tombol filter
const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");

// produk 2 - state - simpan daftar produk hasil fetch & kategori aktif
let products = [];
let activeCategory = "Semua";

// produk 2 - status fetch - ubah warna & teks status (loading/success/error)
function setStatus(state, message) {
  if (!catalogStatus) return;
  catalogStatus.className = "catalog-status";
  if (state) {
    catalogStatus.classList.add(state);
  }
  catalogStatus.textContent = message;
}

// produk 2 - format rupiah - ubah angka jadi format "Rp 10.000" pakai Intl.NumberFormat
function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(angka);
}

// produk 2 - badge stok - tentukan warna & teks stok (0 merah, <=5 kuning, >5 hijau)
function getStockInfo(stock) {
  if (stock === 0) {
    return { badgeClass: "empty", text: "Stok Habis" };
  }
  if (stock <= 5) {
    return { badgeClass: "warning", text: `Sisa ${stock}` };
  }
  return { badgeClass: "success", text: `Stok: ${stock}` };
}

// produk 2 - empty state - buat kotak pesan saat kategori tidak punya produk (misal Kopi)
function createEmptyState() {
  const colWrapper = document.createElement("div");
  colWrapper.className = "col-12";

  const box = document.createElement("div");
  box.className = "empty-state";

  const text = document.createElement("p");
  text.className = "mb-0";
  text.textContent = `Belum ada produk pada kategori ${activeCategory}.`;

  box.append(text);
  colWrapper.append(box);
  return colWrapper;
}

// produk 2 - buat kartu produk - susun elemen HTML kartu Bootstrap dari 1 objek JSON
function createProductCard(product) {
  const col = document.createElement("article");
  col.className = "col-md-6";

  const card = document.createElement("div");
  card.className = "card product-card js-product-card h-100 shadow-sm my-0";

  // produk 2 - gambar kartu - pasang src, alt, dan lazy loading jika image ada
  if (product.image) {
    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.imageAlt || product.name;
    img.width = 640;
    img.height = 640;
    img.loading = "lazy";
    img.className = "card-img-top catalog-card-img";
    card.append(img);
  }

  const body = document.createElement("div");
  body.className = "card-body d-flex flex-column gap-2 p-3";

  const badgeRow = document.createElement("div");
  badgeRow.className = "d-flex flex-wrap gap-2 align-items-center";

  const stockInfo = getStockInfo(product.stock);

  const categoryBadge = document.createElement("span");
  categoryBadge.className = `badge product-badge ${stockInfo.badgeClass}`;
  categoryBadge.textContent = product.category;
  badgeRow.append(categoryBadge);

  // produk 2 - badge unggulan - tambahkan label "Unggulan" jika featured === true
  if (product.featured) {
    const featuredBadge = document.createElement("span");
    featuredBadge.className = "badge product-badge featured-badge";
    featuredBadge.textContent = "Unggulan";
    badgeRow.append(featuredBadge);
  }

  const title = document.createElement("h3");
  title.className = "h5 card-title mb-0";
  title.textContent = product.name;

  const desc = document.createElement("p");
  desc.className = "card-text mb-1";
  desc.textContent = product.description;

  const price = document.createElement("p");
  price.className = "price mb-1";
  price.textContent = formatRupiah(product.price);

  const stockBadge = document.createElement("span");
  stockBadge.className = `stock-badge ${stockInfo.badgeClass} align-self-start`;
  stockBadge.textContent = stockInfo.text;

  // produk 2 - tombol aksi kartu - link ke halaman kontak & lompat ke tabel harga
  const actions = document.createElement("div");
  actions.className = "card-actions mt-auto pt-2";

  const askLink = document.createElement("a");
  askLink.className = "btn btn-primary button";
  askLink.href = "kontak.html";
  askLink.textContent = "Tanya produk";

  const priceLink = document.createElement("a");
  priceLink.className = "btn btn-outline-light btn-sm rounded-pill";
  priceLink.href = "#harga-title";
  priceLink.textContent = "Lihat tabel harga";

  actions.append(askLink, priceLink);
  body.append(badgeRow, title, desc, price, stockBadge, actions);
  card.append(body);
  col.append(card);

  return col;
}

// produk 2 - ringkasan unggulan - saring produk featured: true lalu gabungkan namanya
function renderFeaturedSummary(items) {
  if (!produkUnggulan) return;
  const featuredItems = items.filter((item) => item.featured);
  if (featuredItems.length === 0) {
    produkUnggulan.textContent = "Tidak ada produk unggulan saat ini.";
    return;
  }
  const names = featuredItems.map((item) => item.name).join(", ");
  produkUnggulan.textContent = `Menu Unggulan: ${names}`;
}

// produk 2 - render katalog - kosongkan grid lama lalu tampilkan kartu produk baru
function renderProducts(items, statusMessage) {
  if (!produkGrid) return;
  produkGrid.replaceChildren();

  if (items.length === 0) {
    produkGrid.append(createEmptyState());
    if (produkRingkasan) {
      produkRingkasan.textContent = "0 produk ditemukan.";
    }
    setStatus("success", statusMessage || "Request berhasil, tetapi data kosong.");
    return;
  }

  items.forEach((product) => {
    produkGrid.append(createProductCard(product));
  });

  if (produkRingkasan) {
    produkRingkasan.textContent = `${items.length} produk ditampilkan.`;
  }

  if (statusMessage) {
    setStatus("success", statusMessage);
  }
}

// produk 2 - filter kategori - saring array produk sesuai tombol kategori yang diklik
function applyFilter(category) {
  activeCategory = category;
  const filtered =
    category === "Semua"
      ? products
      : products.filter((product) => product.category === category);

  if (filtered.length === 0) {
    renderProducts(filtered, `Belum ada produk pada kategori ${category}.`);
    return;
  }

  renderProducts(filtered, `Menampilkan ${filtered.length} produk (${category}).`);
}

// produk 2 - fetch JSON - ambil data/products.json secara async + tangani error
async function loadProducts() {
  try {
    setStatus("loading", "Memuat data produk...");
    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error("Format data produk tidak valid.");
    }

    products = data;
    renderFeaturedSummary(products);

    if (products.length === 0) {
      renderProducts(products, "Request berhasil, tetapi data produk kosong.");
    } else {
      renderProducts(products, `${products.length} produk berhasil dimuat.`);
    }
  } catch (error) {
    setStatus("error", `Gagal memuat produk: ${error.message}`);
    if (produkRingkasan) {
      produkRingkasan.textContent = "Data produk gagal dimuat.";
    }
  }
}

// produk 2 - klik tombol filter - pindahkan class aktif (.is-active) & jalankan filter
tombolFilter.forEach((button) => {
  button.addEventListener("click", (event) => {
    tombolFilter.forEach((item) => {
      item.classList.remove("is-active");
      item.setAttribute("aria-pressed", "false");
    });
    event.currentTarget.classList.add("is-active");
    event.currentTarget.setAttribute("aria-pressed", "true");
    applyFilter(event.currentTarget.dataset.filter ?? "Semua");
  });
});

// produk 2 - inisialisasi - muat data JSON otomatis saat halaman produk dibuka
loadProducts();
