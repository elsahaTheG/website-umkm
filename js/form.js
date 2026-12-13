// kontak 1, kontak 2 - ambil elemen form, panel preview, feedback, & tombol preferensi
const form = document.querySelector("#form-kontak");
const preview = document.querySelector("#preview-form");
const formFeedback = document.querySelector("#form-feedback");
const btnSimpanPref = document.querySelector("#btn-simpan-pref");
const btnHapusPref = document.querySelector("#btn-hapus-pref");

// kontak 1 - kunci localStorage untuk menyimpan preferensi form di browser
const STORAGE_KEY = "teh-saha-preferensi-kontak";

if (form) {
  // kontak 1 - daftar input yang divalidasi & grup radio topik
  const fieldIds = ["nama", "email", "telepon", "paket", "pesan", "setuju"];
  const fields = fieldIds
    .map((id) => document.querySelector(`#${id}`))
    .filter(Boolean);
  const topikInputs = document.querySelectorAll('input[name="topik"]');

  // kontak 1 - cek jenis error - ubah status validity HTML5 jadi pesan Indonesia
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

  // kontak 1 - tampilkan error - tulis pesan merah & set aria-invalid="true" (border merah)
  function tampilkanError(field, pesan) {
    const error = document.querySelector(`#${field.id}-error`);
    field.setCustomValidity(pesan);
    field.setAttribute("aria-invalid", pesan ? "true" : "false");
    if (error) {
      error.textContent = pesan;
    }
  }

  // kontak 1 - validasi 1 input - reset pesan lama, cek ulang, kembalikan true jika valid
  function validasiField(field) {
    field.setCustomValidity("");
    const pesan = getFieldError(field);
    tampilkanError(field, pesan);
    return pesan === "";
  }

  // kontak 1 - validasi radio topik - pastikan minimal satu topik terpilih (.some)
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

  // kontak 2 - tampilkan preview - baca FormData lalu cetak ringkasan ke #preview-form
  function tampilkanPreview() {
    const data = new FormData(form);
    const waktuDipilih = data.getAll("waktu_kontak");

    preview.textContent = [
      "[Simulasi Preview Lokal - Data tidak dikirim ke server]",
      `Nama: ${data.get("nama")}`,
      `Email: ${data.get("email")}`,
      `Telepon/WA: ${data.get("telepon") || "-"}`,
      `Paket: ${data.get("paket")}`,
      `Topik: ${data.get("topik")}`,
      `Waktu Luang: ${waktuDipilih.length > 0 ? waktuDipilih.join(", ") : "-"}`,
      `Pesan: ${data.get("pesan")}`,
    ].join("\n");

    formFeedback.textContent = "Form valid. Preview simulasi berhasil dibuat (tidak dikirim ke server).";
    formFeedback.classList.add("success");
  }

  // kontak 1 - simpan preferensi - simpan paket, topik, & waktu ke localStorage (JSON.stringify)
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

  // kontak 1 - muat preferensi - baca localStorage (JSON.parse) & isi ulang pilihan saat halaman dibuka
  function muatPreferensi() {
    try {
      const tersimpan = localStorage.getItem(STORAGE_KEY);
      if (!tersimpan) return;

      const preferensi = JSON.parse(tersimpan);
      if (!preferensi || typeof preferensi !== "object" || Array.isArray(preferensi)) {
        localStorage.removeItem(STORAGE_KEY);
        return;
      }

      const selectPaket = document.querySelector("#paket");
      if (selectPaket && typeof preferensi.paket === "string") {
        const optionExists = Array.from(selectPaket.options).some(
          (opt) => opt.value === preferensi.paket
        );
        if (optionExists) {
          selectPaket.value = preferensi.paket;
        }
      }

      if (typeof preferensi.topik === "string" && preferensi.topik) {
        topikInputs.forEach((radio) => {
          if (radio.value === preferensi.topik) {
            radio.checked = true;
          }
        });
      }

      if (Array.isArray(preferensi.waktuKontak)) {
        const waktuInputs = document.querySelectorAll('input[name="waktu_kontak"]');
        waktuInputs.forEach((cb) => {
          if (preferensi.waktuKontak.includes(cb.value)) {
            cb.checked = true;
          }
        });
      }
    } catch (error) {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  // kontak 1 - hapus preferensi - hapus localStorage, reset form, & bersihkan semua error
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

  // kontak 1 - validasi real-time - cek langsung saat user mengetik atau ganti pilihan
  fields.forEach((field) => {
    const eventType = field.tagName === "SELECT" || field.type === "checkbox" ? "change" : "input";
    field.addEventListener(eventType, () => validasiField(field));
  });

  // kontak 1 - validasi real-time radio - cek saat salah satu topik diklik
  topikInputs.forEach((radio) => {
    radio.addEventListener("change", validasiTopik);
  });

  // kontak 1 - submit form - cegah reload (preventDefault), cek semua field, lalu tampilkan preview
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const semuaFieldValid = fields.every((field) => validasiField(field));
    const topikValid = validasiTopik();

    if (!semuaFieldValid || !topikValid || !form.checkValidity()) {
      formFeedback.textContent = "Periksa kembali bagian yang ditandai merah.";
      formFeedback.classList.remove("success");
      preview.textContent = "Preview ditahan karena masih ada data yang belum valid.";

      // kontak 1 - fokus error - arahkan kursor otomatis ke input tidak valid pertama
      const invalidPertama = form.querySelector(":invalid");
      if (invalidPertama) {
        invalidPertama.focus();
      }
      return;
    }

    tampilkanPreview();
    simpanPreferensi(false);
  });

  // kontak 1 - klik tombol simpan & hapus preferensi
  if (btnSimpanPref) {
    btnSimpanPref.addEventListener("click", () => simpanPreferensi(true));
  }

  if (btnHapusPref) {
    btnHapusPref.addEventListener("click", hapusPreferensi);
  }

  // kontak 1 - inisialisasi - muat preferensi tersimpan saat halaman kontak dibuka
  muatPreferensi();
}
