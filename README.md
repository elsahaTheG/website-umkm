# Teh Saha — Website Profil & Katalog UMKM

Website frontend statis untuk **Teh Saha**, sebuah UMKM minuman es teh lokal khas Bantarbolang, Pemalang dengan konsep nama menu bertema teknologi dan pemrograman. Proyek ini dikembangkan bertahap sebagai Proyek Akhir UAS **Pemrograman Web 1** dari fondasi praktikum P01–P08 hingga integrasi JavaScript, JSON/Fetch, Bootstrap selektif, dan QA pada P09–P16.

---

## Ringkasan Proyek

- **Nama & Topik Proyek:** Teh Saha (UMKM Minuman Es Teh Lokal bertema teknologi/pemrograman)
- **Target Pengguna:** Mahasiswa, pelajar, pekerja harian, dan komunitas lokal di Pemalang yang mencari minuman segar terjangkau untuk menemani aktivitas belajar, koding, dan diskusi.
- **Kebutuhan yang Dibantu:**
  - Mengenali profil usaha, lokasi, jam operasional, dan nilai bahan lokal Teh Saha.
  - Menjelajahi katalog produk secara interaktif (filter kategori, status stok, produk unggulan, serta tabel daftar harga).
  - Melihat dokumentasi visual kedai/produk dan mencoba audio penanda kedai.
  - Melakukan simulasi pertanyaan/pemesanan paket melalui form aksesibel dengan validasi instan, preview lokal, dan penyimpanan preferensi browser.
- **Repository URL:** `https://github.com/elsahaTheG/website-umkm`
- **Live URL (GitHub Pages):** `https://elsahatheg.github.io/website-umkm/` *(aktifkan GitHub Pages pada branch `main` folder `/ (root)` setelah push commit final)*
- **Commit Hash Final:** *(isi dengan hash commit final setelah melakukan commit P15/P16, contoh: `git rev-parse --short HEAD`)*

---

## Daftar Halaman & Peran

| Halaman | File | Peran & Konten Utama |
|---|---|---|
| **Beranda** | `index.html` | Pengenalan UMKM Teh Saha, tombol promo interaktif (`js/script.js`), ringkasan produk unggulan, dan kontak singkat. |
| **Tentang Kami** | `tentang.html` | Cerita usaha Teh Saha, nilai bahan lokal, target pengguna, jam operasional, dan layanan. |
| **Produk** | `produk.html` | Katalog produk dinamis dari `data/products.json` via `fetch`/`async-await`, filter kategori + empty state, pilihan paket, FAQ Accordion Bootstrap, dan tabel daftar harga aksesibel. |
| **Galeri** | `galeri.html` | Dokumentasi foto etalase, proses peracikan teh, seluruh varian menu (`<figure>` + `<figcaption>`), serta pemutar `<audio>` nada penanda kedai. |
| **Kontak** | `kontak.html` | Form simulasi kontak & pemesanan paket dengan Constraint Validation API, pesan error aksesibel, fokus otomatis ke field invalid, panel preview lokal, penyimpanan preferensi non-sensitif di `localStorage`, serta simulasi langganan info promo. |

---

## Fitur Utama & Bukti Teknis

1. **HTML Semantik & Aksesibilitas:**
   - Landmark teratur (`header`, `nav`, `main`, `section`, `article`, `footer`), skip-link (`Lewati ke konten utama`), `aria-current="page"`, serta menu navigasi responsif yang dapat diakses keyboard (`Tab` + `Space` dengan indikator `:focus-visible`).
   - Seluruh gambar memiliki `alt` deskriptif, `width`/`height`, dan `loading="lazy"`; tabel harga dilengkapi `<caption>`, `<thead>`, `<tbody>`, `scope="col"`, `scope="row"`, dan container scroll fokusibel.
2. **CSS Responsif & Design Token (`css/style.css`):**
   - Custom CSS dengan design token di `:root` (warna, spasi, radius, bayangan) dengan skema warna gelap-hijau khas Teh Saha.
   - Pendekatan **mobile-first** menggunakan Flexbox dan CSS Grid dengan breakpoint `42rem`, `48rem`, dan `60rem`.
3. **Model Data, DOM & Event (`data/products.json`, `js/catalog-api.js`, `js/script.js`):**
   - Array of object berisi 4 produk (`Java Tea Script`, `Error 404 Tea (Sugar Not Found)`, `Localhost Tea`, `Python Peach Tea`) dengan properti `id`, `name`, `category`, `price`, `stock`, `featured`, `image`, `imageAlt`, dan `description`.
   - Pengolahan data menggunakan fungsi modular dan array methods (`.filter()`, `.map()`, `.forEach()`), render DOM aman (`createElement` + `textContent`), filter kategori, serta *empty state* (dapat diuji langsung lewat filter kategori `Kopi`).
4. **JSON & Asynchronous (`js/catalog-api.js`):**
   - Pengambilan data dari `data/products.json` menggunakan `fetch()` dan `async/await` dengan pemeriksaan `response.ok` serta penanganan state UI (`loading`, `empty`, `success`, `error`).
5. **Form Aksesibel & Penyimpanan Lokal (`js/form.js`, `js/newsletter.js`):**
   - Validasi dengan Constraint Validation API (`validity`, `setCustomValidity`, `checkValidity`), `aria-invalid`, `aria-describedby`, `aria-live="polite"`, dan fokus otomatis ke input invalid pertama.
   - Penyimpanan preferensi non-sensitif (`paket`, `topik`, `waktuKontak`, serta status simulasi langganan promo) ke `localStorage` dalam format JSON dengan penanganan data korup/tidak valid menggunakan `try...catch`.
6. **Integrasi Bootstrap Selektif (`produk.html`):**
   - Menggunakan Bootstrap 5.3.8 dan Bootstrap Icons 1.11.3 secara selektif untuk grid katalog, kartu, badge, tombol, dan FAQ Accordion yang disesuaikan dengan token custom CSS.

---

## Dokumentasi Fondasi P01–P08 & Riwayat Pengembangan

Proyek akhir ini melanjutkan repository praktikum `website-umkm` dengan mempertahankan seluruh riwayat Git serta file aktif praktikum (`js/script.js`, `js/form.js`, `js/app.js`).

| Tahap | Commit | Ringkasan Pengembangan |
|---|---|---|
| **P01–P02** | `3b16eda` – `e34b7d3` | Struktur landing page awal, penambahan produk, HTML semantik, navigasi awal, dan section kontak singkat. |
| **P03–P04** | `7ab9947`, `7e9a85f` | Media gambar/audio, tabel katalog aksesibel, dan form kontak dengan preview. |
| **P05–P07** | `6dd19a2`, `8861a9b`, `5bb5b20` | Fondasi CSS & design token, layout Flexbox/Grid, serta tata letak responsif mobile-first. |
| **P09–P10** | `9047593`, `eba6399` | Pemodelan data produk JavaScript, fungsi modular, dan array methods. |
| **P11** | `c0ce66c` | Rendering DOM dinamis, event filter kategori, dan empty state. |
| **P12** | `ab7dad1` | Validasi form aksesibel dan penyimpanan preferensi lokal (`localStorage`). |
| **P13** | `4c21ce5` | Integrasi `data/products.json` melalui `fetch` & `async/await` dengan status asinkron. |
| **P14** | `9a32a98` | Integrasi selektif Bootstrap 5.3.8 (grid, card, badge, FAQ accordion) pada halaman produk. |
| **P15–P16** | *(Commit final)* | Perbaikan bug Console lintas halaman, aksesibilitas keyboard menu mobile, pembersihan duplikasi katalog, dokumentasi `README.md`, QA, dan publikasi GitHub Pages. |

---

## Cara Menjalankan Secara Lokal

Karena halaman `produk.html` memuat `data/products.json` menggunakan `fetch()` dan `type="module"`, jalankan proyek melalui server HTTP lokal (bukan membuka file langsung via `file://`):

- **VS Code Live Server:** klik kanan `index.html` → **Open with Live Server**.
- **Python:**
  ```bash
  python -m http.server 8000
  ```
  Lalu buka `http://localhost:8000` di browser.

---

## Ringkasan Pengujian & Quality Audit (QA)

Pengujian yang dilakukan sebelum pengumpulan versi final:
- **Navigasi & Lintas Halaman:** Seluruh tautan navigasi 5 halaman dan anchor link (`#konten`, `#harga-title`) terverifikasi aktif dan konsisten.
- **Console & Network:** Tidak ada error JavaScript di Console pada kelima halaman (`index.html`, `tentang.html`, `produk.html`, `galeri.html`, `kontak.html`); request `data/products.json` mengembalikan HTTP `200 OK`.
- **Interaksi Katalog:** Filter kategori (`Semua`, `Teh Spesial`, `Teh Reguler`, `Teh Segar`) dan empty state (`Kopi`) berjalan tanpa reload halaman.
- **Form & `localStorage`:** Pengiriman data kosong/tidak valid memunculkan pesan error aksesibel dan memindahkan fokus ke field invalid pertama; data valid menghasilkan preview lokal; tombol Simpan/Hapus Preferensi menyimpan dan memulihkan state JSON dari `localStorage` serta membersihkan data korup secara aman.
- **Responsif & Keyboard:** Diuji pada ukuran mobile, tablet, dan desktop; skip-link, tombol menu mobile, filter, accordion, dan form dapat dioperasikan dengan keyboard (`Tab`, `Enter`, `Space`).
- **Audit Tambahan yang Direkomendasikan Sebelum Submit Final:** Jalankan W3C HTML/CSS Validator dan Google Lighthouse (Performance, Accessibility, Best Practices, SEO) melalui Chrome DevTools pada URL live GitHub Pages dan catat skornya di bagian ini.

---

## Sumber Kode & Aset

- **Materi & Struktur Dasar:** Mengacu pada modul praktikum dan brief mata kuliah Pemrograman Web 1 (P01–P16), dikembangkan mandiri untuk tema **Teh Saha**.
- **Library Eksternal (CDN):**
  - [Bootstrap 5.3.8](https://getbootstrap.com/) (CSS & JS bundle pada `produk.html`)
  - [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/) (ikon pada `produk.html`)
- **Aset Lokal:**
  - Gambar produk & kedai (`assets/images/*.jpg`) serta audio (`assets/audio/nada-kedai.mp3`) merupakan aset lokal milik proyek untuk keperluan dokumentasi dan pembelajaran.

---

## Keterbatasan Proyek

- Website bersifat **frontend statis** tanpa backend, database server, autentikasi, maupun payment gateway.
- Data stok, harga, kontak, dan langganan promo bersifat **dummy / simulasi lokal**.
- Form kontak dan form info promo **tidak mengirimkan pesan atau email ke server**; output hanya ditampilkan sebagai preview lokal dan preferensi non-sensitif disimpan di `localStorage` browser pengguna.
