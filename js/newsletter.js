// kontak 3 - IIFE - bungkus scope agar nama variabel tidak bentrok dengan form.js
(() => {
  // kontak 3 - ambil elemen form newsletter, input email, status, & tombol hapus
  const newsletterForm = document.querySelector("#form-newsletter");
  if (!newsletterForm) return;

  const emailInput = newsletterForm.querySelector('input[type="email"]');
  const statusEl = newsletterForm.querySelector("#newsletter-status");
  const btnHapusNewsletter = newsletterForm.querySelector("#btn-hapus-newsletter");
  const NEWSLETTER_KEY = "teh-saha-newsletter-email";

  // kontak 3 - muat newsletter - cek localStorage saat halaman dibuka agar status aktif tetap tampil
  function muatNewsletter() {
    try {
      const tersimpan = localStorage.getItem(NEWSLETTER_KEY);
      if (!tersimpan) return;
      const data = JSON.parse(tersimpan);
      if (!data || typeof data !== "object") {
        localStorage.removeItem(NEWSLETTER_KEY);
        return;
      }
      if (statusEl && data.subscribed) {
        statusEl.textContent = "Preferensi langganan info promo aktif di browser ini (simulasi lokal).";
        statusEl.classList.add("success");
      }
    } catch (error) {
      localStorage.removeItem(NEWSLETTER_KEY);
    }
  }

  // kontak 3 - submit newsletter - cegah reload, validasi email, lalu simpan status ke localStorage
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!emailInput) return;

    emailInput.setCustomValidity("");
    if (!emailInput.checkValidity()) {
      emailInput.setAttribute("aria-invalid", "true");
      if (statusEl) {
        statusEl.textContent = "Masukkan alamat email yang valid (contoh: nama@domain.com).";
        statusEl.classList.remove("success");
      }
      emailInput.focus();
      return;
    }

    emailInput.setAttribute("aria-invalid", "false");
    const payload = {
      subscribed: true,
      topic: "Promo Mahasiswa & Varian Baru",
      subscribedAt: new Date().toISOString(),
    };
    localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(payload));

    if (statusEl) {
      statusEl.textContent = "Simulasi berhasil! Preferensi langganan promo tersimpan secara lokal (tidak mengirim email).";
      statusEl.classList.add("success");
    }
    newsletterForm.reset();
  });

  // kontak 3 - hapus langganan - hapus data localStorage & reset form saat tombol diklik
  if (btnHapusNewsletter) {
    btnHapusNewsletter.addEventListener("click", () => {
      localStorage.removeItem(NEWSLETTER_KEY);
      newsletterForm.reset();
      if (emailInput) emailInput.setAttribute("aria-invalid", "false");
      if (statusEl) {
        statusEl.textContent = "Data langganan newsletter telah dihapus.";
        statusEl.classList.remove("success");
      }
    });
  }

  // kontak 3 - inisialisasi - jalankan muatNewsletter otomatis saat halaman dibuka
  muatNewsletter();
})();
