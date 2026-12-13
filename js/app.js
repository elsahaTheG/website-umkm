// produk (versi lokal) - mode ketat JS agar error variabel langsung ketahuan
"use strict";

// produk (versi lokal) - data produk statis dalam array of objects (tanpa fetch JSON)
const produkUmkm = [
  { nama: "Java Tea Script", kategori: "Teh Spesial", harga: 10000, stok: 15, unggulan: true },
  { nama: "Error 404 Tea (Sugar Not Found)", kategori: "Teh Segar", harga: 5000, stok: 20, unggulan: true },
  { nama: "Localhost Tea", kategori: "Teh Reguler", harga: 7500, stok: 25, unggulan: false },
  { nama: "Python Peach Tea", kategori: "Teh Spesial", harga: 8000, stok: 4, unggulan: true },
];

// produk (versi lokal) - format rupiah - ubah angka jadi format mata uang IDR
function formatRupiah(nilai) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nilai);
}

// produk (versi lokal) - cek stok - kembalikan label & class warna sesuai jumlah stok
function statusStok(stok) {
  if (stok === 0) return { label: "Habis", className: "empty" };
  if (stok <= 5) return { label: "Stok terbatas", className: "warning" };
  return { label: "Tersedia", className: "success" };
}

// produk (versi lokal) - ambil elemen DOM grid, status, & tombol filter
const produkGrid = document.querySelector("#produk-grid");
const produkStatus = document.querySelector("#produk-status");
const tombolFilter = document.querySelectorAll("[data-filter]");

// produk (versi lokal) - buat kartu - bangun 1 elemen <article> produk via DOM API
function buatElemenProduk(produk) {
  const card = document.createElement("article");
  card.classList.add("product-card");

  const badgeContainer = document.createElement("div");
  badgeContainer.style.display = "flex";
  badgeContainer.style.marginBottom = "0.5rem";

  const stock = document.createElement("span");
  const status = statusStok(produk.stok);
  stock.classList.add("product-badge");
  if (status.className) stock.classList.add(status.className);
  stock.textContent = status.label;
  badgeContainer.append(stock);

  const title = document.createElement("h3");
  title.style.marginTop = "0";
  title.textContent = produk.nama;

  const category = document.createElement("p");
  category.textContent = `Kategori: ${produk.kategori}`;

  const price = document.createElement("p");
  price.classList.add("price");
  price.textContent = formatRupiah(produk.harga).replace(/\s/g, '');

  // produk (versi lokal) - tombol sembunyikan - hapus kartu sementara saat diklik
  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "Sembunyikan";
  removeButton.style.marginTop = "auto";
  removeButton.addEventListener("click", () => {
    card.remove();
    produkStatus.textContent = "Satu kartu disembunyikan dari tampilan sementara.";
  });

  card.append(badgeContainer, title, category, price, removeButton);
  return card;
}

// produk (versi lokal) - empty state - pesan jika kategori tidak memiliki produk
function buatEmptyState(kategori) {
  const empty = document.createElement("p");
  empty.classList.add("empty-state");
  empty.textContent = `Belum ada produk Teh Saha pada kategori ${kategori}.`;
  return empty;
}

// produk (versi lokal) - render produk - filter array & tampilkan kartu ke grid
function renderProduk(kategoriAktif = "Semua") {
  if (!produkGrid || !produkStatus) {
    console.warn("Target render produk tidak ditemukan.");
    return;
  }

  const produkTampil = kategoriAktif === "Semua"
    ? produkUmkm
    : produkUmkm.filter((produk) => produk.kategori === kategoriAktif);

  produkGrid.replaceChildren();

  if (produkTampil.length === 0) {
    produkGrid.append(buatEmptyState(kategoriAktif));
    produkStatus.textContent = "0 produk ditemukan.";
    return;
  }

  produkTampil.forEach((produk) => {
    produkGrid.append(buatElemenProduk(produk));
  });

  produkStatus.textContent = `${produkTampil.length} produk ditampilkan.`;
}

// produk (versi lokal) - klik filter - aktifkan tombol dipilih & render ulang
tombolFilter.forEach((tombol) => {
  tombol.addEventListener("click", (event) => {
    const tombolAktif = event.currentTarget;
    const kategori = tombolAktif.dataset.filter;

    tombolFilter.forEach((item) => item.classList.remove("is-active"));
    tombolAktif.classList.add("is-active");

    renderProduk(kategori);
  });
});

// produk (versi lokal) - inisialisasi - render semua produk saat HTML selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
  if (produkGrid && produkStatus) {
    renderProduk("Semua");
  }
});
