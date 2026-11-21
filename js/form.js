const form = document.querySelector("#form-kontak");
const preview = document.querySelector("#preview-form");
const formFeedback = document.querySelector("#form-feedback");
const btnSimpanPref = document.querySelector("#btn-simpan-pref");
const btnHapusPref = document.querySelector("#btn-hapus-pref");

const STORAGE_KEY = "teh-saha-preferensi-kontak";

if (form) {
  const fieldIds = ["nama", "email", "telepon", "paket", "pesan", "setuju"];
  const fields = fieldIds
    .map((id) => document.querySelector(`#${id}`))
    .filter(Boolean);
  const topikInputs = document.querySelectorAll('input[name="topik"]');

  function getFieldError(field) {
    const validity = field.validity;
    if (validity.valueMissing) {
      if (field.type === "checkbox") return "Anda wajib mencentang persetujuan ini.";
      return "Bagian ini wajib diisi.";
    }
    if (validity.typeMismatch) return "Format email belum sesuai (contoh: nama@domain.com).";
    if (validity.tooShort) return `Isi minimal ${field.minLength} karakter.`;
    if (validity.patternMismatch) return "Format nomor telepon belum sesuai (contoh: 081234567890).";
    return "";
  }

  function tampilkanError(field, pesan) {
    const error = document.querySelector(`#${field.id}-error`);
    field.setCustomValidity(pesan);
    field.setAttribute("aria-invalid", pesan ? "true" : "false");
    if (error) {
      error.textContent = pesan;
    }
  }

  function validasiField(field) {
    field.setCustomValidity("");
    const pesan = getFieldError(field);
    tampilkanError(field, pesan);
    return pesan === "";
  }

  function validasiTopik() {
    const topikError = document.querySelector("#topik-error");
    const terpilih = Array.from(topikInputs).some((input) => input.checked);
    const pesan = terpilih ? "" : "Pilih salah satu topik pertanyaan.";

    topikInputs.forEach((input) => {
      input.setCustomValidity(pesan);
      input.setAttribute("aria-invalid", pesan ? "true" : "false");
    });

    if (topikError) {
      topikError.textContent = pesan;
    }
    return terpilih;
  }

  function tampilkanPreview() {
    const data = new FormData(form);
    const waktuDipilih = data.getAll("waktu_kontak");

    preview.textContent = [
      `Nama: ${data.get("nama")}`,
      `Email: ${data.get("email")}`,
      `Telepon/WA: ${data.get("telepon") || "-"}`,
      `Paket: ${data.get("paket")}`,
      `Topik: ${data.get("topik")}`,
      `Waktu Luang: ${waktuDipilih.length > 0 ? waktuDipilih.join(", ") : "-"}`,
      `Pesan: ${data.get("pesan")}`,
    ].join("\n");

    formFeedback.textContent = "Form valid. Preview berhasil dibuat.";
    formFeedback.classList.add("success");
  }

  function simpanPreferensi(tampilkanPesan = true) {
    const data = new FormData(form);
    const preferensi = {
      paket: data.get("paket") || "",
      topik: data.get("topik") || "",
      waktuKontak: data.getAll("waktu_kontak"),
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferensi));
    if (tampilkanPesan) {
      formFeedback.textContent = "Preferensi paket dan topik berhasil disimpan ke browser.";
      formFeedback.classList.add("success");
    }
  }

  function muatPreferensi() {
    try {
      const tersimpan = localStorage.getItem(STORAGE_KEY);
      if (!tersimpan) return;

      const preferensi = JSON.parse(tersimpan);
      const selectPaket = document.querySelector("#paket");
      if (selectPaket && preferensi.paket) {
        selectPaket.value = preferensi.paket;
      }

      if (preferensi.topik) {
        const topikRadio = document.querySelector(`input[name="topik"][value="${preferensi.topik}"]`);
        if (topikRadio) topikRadio.checked = true;
      }

      if (Array.isArray(preferensi.waktuKontak)) {
        preferensi.waktuKontak.forEach((val) => {
          const cb = document.querySelector(`input[name="waktu_kontak"][value="${val}"]`);
          if (cb) cb.checked = true;
        });
      }
    } catch (error) {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  function hapusPreferensi() {
    localStorage.removeItem(STORAGE_KEY);
    form.reset();
    fields.forEach((field) => tampilkanError(field, ""));
    topikInputs.forEach((input) => {
      input.setCustomValidity("");
      input.setAttribute("aria-invalid", "false");
    });
    const topikError = document.querySelector("#topik-error");
    if (topikError) topikError.textContent = "";

    preview.textContent = "Data form akan muncul setelah tombol dikirim dengan data valid.";
    formFeedback.textContent = "Preferensi tersimpan telah dihapus.";
    formFeedback.classList.remove("success");
  }

  fields.forEach((field) => {
    const eventType = field.tagName === "SELECT" || field.type === "checkbox" ? "change" : "input";
    field.addEventListener(eventType, () => validasiField(field));
  });

  topikInputs.forEach((radio) => {
    radio.addEventListener("change", validasiTopik);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const semuaFieldValid = fields.every((field) => validasiField(field));
    const topikValid = validasiTopik();

    if (!semuaFieldValid || !topikValid || !form.checkValidity()) {
      formFeedback.textContent = "Periksa kembali bagian yang ditandai merah.";
      formFeedback.classList.remove("success");
      preview.textContent = "Preview ditahan karena masih ada data yang belum valid.";

      const invalidPertama = form.querySelector(":invalid");
      if (invalidPertama) {
        invalidPertama.focus();
      }
      return;
    }

    tampilkanPreview();
    simpanPreferensi(false);
  });

  if (btnSimpanPref) {
    btnSimpanPref.addEventListener("click", () => simpanPreferensi(true));
  }

  if (btnHapusPref) {
    btnHapusPref.addEventListener("click", hapusPreferensi);
  }

  muatPreferensi();
}