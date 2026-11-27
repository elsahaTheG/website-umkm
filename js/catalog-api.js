const DATA_URL = "data/products.json";

const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");

let products = [];
let activeCategory = "Semua";

console.log({
  catalogStatus,
  produkGrid,
  produkRingkasan,
  produkUnggulan,
  tombolFilter
});

function setStatus(state, message) {
  if (!catalogStatus) return;
  catalogStatus.className = "catalog-status";
  if (state) {
    catalogStatus.classList.add(state);
  }
  catalogStatus.textContent = message;
}

function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(angka);
}

function createEmptyState() {
  const emptyBox = document.createElement("div");
  emptyBox.className = "empty-state";
  emptyBox.innerHTML = `<p>Belum ada produk pada kategori <strong>${activeCategory}</strong>.</p>`;
  return emptyBox;
}

function createProductCard(product) {
  const article = document.createElement("article");
  article.className = "product-card js-product-card";

  let badgeClass = "success";
  let stockText = `Stok: ${product.stock}`;

  if (product.stock === 0) {
    badgeClass = "empty";
    stockText = "Stok Habis";
  } else if (product.stock <= 5) {
    badgeClass = "warning";
    stockText = `Sisa ${product.stock}`;
  }

  article.innerHTML = `
    <span class="product-badge ${badgeClass}">${product.category}</span>
    <h3>${product.name}</h3>
    <p>${product.description}</p>
    <p class="price">${formatRupiah(product.price)}</p>
    <span class="stock-badge ${badgeClass}">${stockText}</span>
    <div class="card-actions" style="margin-top: 1rem;">
      <a class="button" href="kontak.html">Tanya produk</a>
      <a href="#harga-title">Lihat tabel harga</a>
    </div>
  `;

  return article;
}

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

function renderProducts(items) {
  if (!produkGrid) return;
  produkGrid.replaceChildren();

  if (items.length === 0) {
    produkGrid.append(createEmptyState());
    if (produkRingkasan) {
      produkRingkasan.textContent = "0 produk ditemukan.";
    }
    setStatus("success", "Request berhasil, tetapi data kosong.");
    return;
  }

  items.forEach((product) => {
    produkGrid.append(createProductCard(product));
  });

  if (produkRingkasan) {
    produkRingkasan.textContent = `${items.length} produk ditampilkan.`;
  }
}

function applyFilter(category) {
  activeCategory = category;
  const filtered =
    category === "Semua"
      ? products
      : products.filter((product) => product.category === category);

  renderProducts(filtered);

  if (filtered.length > 0) {
    setStatus("success", `Menampilkan ${filtered.length} produk (${category}).`);
  }
}

async function loadProducts() {
  try {
    setStatus("loading", "Memuat data produk...");
    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    products = await response.json();
    renderFeaturedSummary(products);
    renderProducts(products);
    setStatus("success", `${products.length} produk berhasil dimuat.`);
  } catch (error) {
    setStatus("error", `Gagal memuat produk: ${error.message}`);
  }
}

tombolFilter.forEach((button) => {
  button.addEventListener("click", (event) => {
    tombolFilter.forEach((item) => item.classList.remove("is-active"));
    event.currentTarget.classList.add("is-active");
    applyFilter(event.currentTarget.dataset.filter ?? "Semua");
  });
});

loadProducts();