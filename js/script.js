// beranda 1 - ambil elemen tombol promo & teks status promo
const promoButton = document.querySelector("#promoButton");
const promoStatus = document.querySelector("#promo-status");

// beranda 1 - guard - jalankan hanya jika tombol promo ada di halaman
if (promoButton) {
  // beranda 1 - klik promo - ubah teks tombol & tampilkan info promo saat diklik
  promoButton.addEventListener("click", () => {
    const promoText = "Promo hari ini: Beli 2 gratis tester untuk mahasiswa!";
    promoButton.textContent = "Promo: Beli 2 gratis tester!";
    if (promoStatus) {
      promoStatus.textContent = promoText;
    }
  });
}
