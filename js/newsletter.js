(() => {
  const newsletterForm = document.querySelector("#form-newsletter");
  if (!newsletterForm) return;

  const emailInput = newsletterForm.querySelector('input[type="email"]');
  const statusEl = newsletterForm.querySelector("#newsletter-status");
  const btnHapusNewsletter = newsletterForm.querySelector("#btn-hapus-newsletter");
  const NEWSLETTER_KEY = "teh-saha-newsletter-email";

  function muatNewsletter() {
    try {
      const tersimpan = localStorage.getItem(NEWSLETTER_KEY);
      if (!tersimpan) return;
      const data = JSON.parse(tersimpan);
      if (emailInput && data.email) {
        emailInput.value = data.email;
      }
    } catch (error) {
      localStorage.removeItem(NEWSLETTER_KEY);
    }
  }

  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!emailInput) return;

    emailInput.setCustomValidity("");
    if (!emailInput.checkValidity()) {
      emailInput.setAttribute("aria-invalid", "true");
      if (statusEl) {
        statusEl.textContent = "Masukkan alamat email yang valid.";
        statusEl.classList.remove("success");
      }
      newsletterForm.reportValidity();
      emailInput.focus();
      return;
    }

    emailInput.setAttribute("aria-invalid", "false");
    const payload = {
      email: emailInput.value.trim(),
      subscribedAt: new Date().toISOString(),
    };
    localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(payload));

    if (statusEl) {
      statusEl.textContent = "Terima kasih! Email Anda tersimpan untuk info promo Teh Saha.";
      statusEl.classList.add("success");
    }
  });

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

  muatNewsletter();
})();