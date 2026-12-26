# Product Requirements Document (PRD) — Candy Shirley Aesthetic (CSA) Dental House

## 1. Ringkasan Eksekutif

Website resmi **Candy Shirley Aesthetic (CSA) Dental House** dirancang sebagai landing page bisnis klinik gigi berstandar editorial di **Pekanbaru, Riau** yang menggabungkan estetika monokrom modern (mengadaptasi struktur dan sistem animasi referensi Klykium) dengan sentuhan aksen warna *aesthetic* yang hangat dan premium.

Tujuan utama website adalah mengubah pengunjung organik (dari Google Search lokal Pekanbaru, Google Maps, dan Instagram `@csa.dentalhouse`) menjadi pasien yang melakukan reservasi langsung ke WhatsApp klinik (`0823-8298-8800`) melalui pesan otomatis yang sudah terisi sesuai layanan yang dipilih.

## 2. Profil Bisnis Terverifikasi

| Atribut | Data Bisnis |
| :--- | :--- |
| **Nama Resmi** | Candy Shirley Aesthetic (CSA) Dental House |
| **Wordmark Display (Header/Footer)** | `CSA DENTAL` (atau `CSA` pada tampilan sangat sempit agar proporsional di tipografi raksasa) |
| **Alamat** | Jl. Angkasa No.10B, Kelurahan Air Hitam, Kec. Payung Sekaki, Kota Pekanbaru, Riau 28292 |
| **Jam Operasional** | Senin–Sabtu: `09.00 – 21.00 WIB` \| Minggu: `09.00 – 15.00 WIB` |
| **WhatsApp Booking** | `0823-8298-8800` (`https://wa.me/6282382988800`) |
| **Instagram** | `https://www.instagram.com/csa.dentalhouse/` |
| **Linktree** | `http://linktr.ee/cs.dentalhouse` |
| **Google Maps** | `https://www.google.com/maps/place/?q=place_id:ChIJS-DNP6Kr1TERROdk7CE5gL8` |
| **Reputasi Google** | Rating **5.0 / 5** dari **709 ulasan** (terverifikasi) |
| **Tim Dokter (dari data publik)** | drg. Candy Wijaya, drg. Junia, serta slot tambahan `[drg. Nama Dokter Lainnya]` |
| **Keunggulan Utama (dari ulasan pasien)** | Ramah untuk anak & dewasa, dokumentasi *before-after* nyata, edukasi perawatan sebelum tindakan, tindakan minim nyeri, klinik bersih dan nyaman |

## 3. Target Pengguna & Tujuan Konversi

### 3.1 Segmen Pasien Utama

1. **Pasien Estetika & Dewasa Muda (Pekanbaru & Riau)**: Mencari *veneer*, *bleaching*, *aligner*/behel, dan *scaling* dengan hasil natural dan transparansi prosedur.
2. **Keluarga & Orang Tua**: Mencari dokter gigi yang ramah anak, sabar memberi edukasi, dan minim rasa sakit.
3. **Pasien Pendatang / Ekspatriat**: Membutuhkan versi Bahasa Inggris (`EN`), informasi lokasi Google Maps yang jelas, dan konfirmasi jadwal cepat via WhatsApp.

### 3.2 KPI Utama

* **Click-Through Rate (CTR) WhatsApp Booking**: Persentase pengunjung yang menekan tombol booking (`Hero`, `Services`, `Doctors`, `Before/After`, `CTA`, dan `Mobile FAB`).
* **Kecepatan & Performa**: Lighthouse Performance `>= 90` (desktop) & `>= 80` (mobile), CLS `< 0.1`, animasi stabil 60fps.
* **Visibilitas SEO Lokal**: Terindeks optimal untuk kata kunci *"dokter gigi Pekanbaru"*, *"klinik gigi estetika Pekanbaru"*, *"veneer Pekanbaru"*, dan *"CSA Dental House"*.

## 4. Arah Visual & Bahasa

### 4.1 Bilingual (`ID` & `EN`)

* **Bahasa Default**: Bahasa Indonesia (`/id` atau root `/`).
* **Bahasa Kedua**: Bahasa Inggris (`/en`).
* **Transisi Bahasa**: Menggunakan *curtain transition* fullscreen berlogo `CSA DENTAL` (`opacity 0 → 1` selama `500ms`, lalu membuka tirai di halaman bahasa tujuan).

### 4.2 Palet Warna (Monokrom Editorial + Aksen Aesthetic)

| Peran | Token | Nilai | Penggunaan |
| :--- | :--- | :--- | :--- |
| **Primary Dark** | `--ink` | `#1e1e1e` | Teks utama, tombol primer, wordmark footer |
| **Deep Black** | `--black` | `#000000` | Hover tombol utama, permukaan gelap kontras |
| **Pure White** | `--white` | `#ffffff` | Latar utama, teks pada permukaan gelap |
| **Soft Surface** | `--light` | `#f5f3f0` | Kartu terang & pita layanan (warm off-white) |
| **Aesthetic Accent 1** | `--accent-champagne` | `#d8c3b0` | Aksen halus border aktif, badge estetika, highlight italic/hover |
| **Aesthetic Accent 2** | `--accent-blush` | `#e9d8d2` | Aksen lembut sekunder pada tag/pill atau hover halus |
| **Muted Text** | `--gray` / `--gray-dark` | `#8c8782` / `#4d4a47` | Paragraf pendukung, jawaban FAQ, label section |

### 4.3 Tipografi & Fluid Scaling

* **Display & Body (`--font-main`)**: `Montserrat` (`200–700`, italic `300, 400`), `letter-spacing: -0.04em` s.d. `-0.05em`, `line-height: 0.75–1`.
* **Wordmark (`--font-accent`)**: `Plaster` untuk logo `CSA DENTAL` di header, tirai bahasa, dan wordmark raksasa footer.
* **Skala Responsif**: Desktop (`>= 1024px`) `html { font-size: calc(100vw / 192); }`; Mobile (`<= 1023px`) basis `10px` dengan judul hero adaptif `calc((100vw - 3.2rem) / 10.4)`.

## 5. Spesifikasi Fungsional per Section

### 5.1 Sticky Header

* Grid 3 kolom: Logo `CSA DENTAL` (kiri), menu anchor (`Tentang`, `Layanan`, `Dokter`, `Hasil`, `Ulasan`, `FAQ`, `Lokasi`) di tengah, switcher bahasa `ID / EN` + tombol `Buat Janji` (kanan).
* Mendapat bayangan halus (`.is-scrolled`) saat `scrollY > 10` dan menyimpan tinggi header di `--header-h`.

### 5.2 Hero Section

* **Kartu Terang**: Judul display 2 baris (ID: *"Senyum sehat dimulai dari / sentuhan estetika."*, EN: *"Healthy smiles begin with / an aesthetic touch."*), subteks lokasi Pekanbaru + rating `5.0/5 (709+ ulasan)`, dan tombol CTA utama ke WhatsApp.
* **Kartu Gelap**: Visual estetik editorial + slot preview video awal (`.hero__video`) yang akan bertransformasi terbang ke Section About saat halaman digulir.
* **Mobile**: Panah *scroll hint* memantul di bawah judul.

### 5.3 About & Statistik (`#about`)

* Slot video tujuan besar (`.about__video`) tempat video player mendarat penuh dan menampilkan kontrol play/pause + progress bar (`.is-docked`).
* 4 Kartu Statistik dengan animasi *count-up*:
  * `5.0` — Rating Google Maps
  * `709+` — Ulasan Pasien Terverifikasi
  * `[X]+` — Tahun Pengalaman Klinis *(isi angka resmi klinik)*
  * `7` — Hari Buka dalam Seminggu (Senin–Minggu)

### 5.4 Services — Horizontal Scroll Pinned (`#services`)

* Section ter-pin (`position: sticky`) saat scroll vertikal menggerakkan deretan kartu layanan secara horizontal.
* Daftar layanan (setiap kartu dilengkapi tombol **Tanya via WhatsApp** dengan pesan otomatis spesifik layanan):
  1. **Aesthetic Veneer & Smile Design**
  2. **Teeth Whitening / Bleaching**
  3. **Scaling & Perawatan Gigi Umum**
  4. **Ortodonti (Behel & Aligner)**
  5. **Perawatan Gigi Anak & Keluarga**
  6. **Tambal Estetik & Perawatan Saluran Akar**
* *(Daftar & urutan layanan dapat disesuaikan dengan menu tindakan resmi CSA Dental House).*

### 5.5 Doctors — Curtain Overlap (`#doctors`)

* Section latar gelap (`z-index: 2`) meluncur naik menutupi `#services` sementara blok layanan menyusut dan meredup halus.
* Menampilkan profil tim dokter:
  * **drg. Candy Wijaya** — Founder & Aesthetic Dentist (`[Gelar/Bio Lengkap]`)
  * **drg. Junia** — Dental Practitioner (`[Gelar/Bio Lengkap]`)
  * Slot opsional `[drg. Nama Dokter Tambahan]`
* Setiap kartu punya tombol konsultasi cepat ke WhatsApp dengan nama dokter sudah terisi otomatis di pesan.

### 5.6 Before / After Comparison (`#results`)

* Layout 2 kolom: Kartu penjelasan kasus (kiri) + slider perbandingan interaktif Before/After berbasis `clip-path` (kanan).
* Mendukung drag mouse & touch, dengan label kursor `"Geser"` / `"Drag"` di desktop.

### 5.7 Reviews — Sorting & Pagination (`#reviews`)

* Menampilkan ulasan pasien nyata (dapat diisi kurasi dari 709 ulasan Google bintang 5 CSA Dental House) dengan filter `Terbaru`, `Rating Tertinggi`, dan navigasi halaman (4 kartu per halaman) + tombol `Tulis Ulasan di Google`.

### 5.8 FAQ — Sticky Split Layout (`#faq`)

* Kolom kiri (`position: sticky`) berisi judul & ringkasan; kolom kanan berisi akordeon CSS Grid (`0fr → 1fr`) yang membuka 1 jawaban dalam satu waktu (rasa sakit, edukasi awal, jadwal hari Minggu, perawatan anak, kisaran biaya, dan cara booking).

### 5.9 CTA Banner (`#contact`)

* Dua gambar dekoratif masuk dari sisi kiri dan kanan (`.reveal--left` & `.reveal--right`), media utama dengan efek *scroll zoom*, dan tombol WhatsApp utama.

### 5.10 Locations, Map & Footer (`#locations`, `<footer>`)

* Kartu informasi lokasi lengkap (**Jl. Angkasa No.10B, Air Hitam, Payung Sekaki, Pekanbaru**), jam buka Senin–Minggu, tombol **Buka Rute Google Maps**, tombol **Chat WhatsApp**, dan peta interaktif dengan pin berdenyut (`pin-pulse`).
* Footer 4 kolom (`Klinik`, `Layanan`, `Informasi`, `Kontak & Sosial`) ditutup wordmark raksasa `CSA DENTAL` yang naik dari baseline.

## 6. Spesifikasi Alur WhatsApp Booking Otomatis

Seluruh tombol booking mengarah ke `https://wa.me/6282382988800?text=...` dengan teks URL-encoded sesuai konteks dan bahasa aktif:

| Sumber Tombol | Template Pesan Otomatis (ID) | Template Pesan Otomatis (EN) |
| :--- | :--- | :--- |
| **Header / Hero / CTA** | `Halo CSA Dental House, saya ingin konsultasi dan membuat janji temu perawatan gigi.` | `Hello CSA Dental House, I would like to consult and book a dental appointment.` |
| **Kartu Layanan (`{service}`)** | `Halo CSA Dental House, saya tertarik dengan layanan {service}. Boleh info jadwal dan estimasinya?` | `Hello CSA Dental House, I am interested in {service}. Could you share available schedules and estimates?` |
| **Kartu Dokter (`{doctor}`)** | `Halo CSA Dental House, saya ingin membuat janji konsultasi dengan {doctor}.` | `Hello CSA Dental House, I would like to book a consultation with {doctor}.` |

## 7. Spesifikasi Sistem Animasi (Wajib)

1. **Scroll Animations**: Lenis Smooth Scroll (`lerp: 0.09`, `wheelMultiplier: 0.9`), Flying Video Morphing (Hero → About, cubic-in-out), Horizontal Scroll Pinning (`#services`, `SMOOTHING: 0.14`) + Curtain Sink (`#doctors`, smoothstep `scale 1→0.94`, `opacity 1→0.5`), Scroll-Linked Media Zoom (`0.88→1.0`, ease-out cubic), Word-by-Word Masked Split-Text Reveal (`1.1s`, stagger `0.09s/baris`), Block & Side Reveals (`0.9s`), Count-Up Numbers (`1800ms`), Sticky FAQ, Giant Footer Wordmark Rise (`1.4s`).
2. **Element Animations**: Contextual Custom Cursor (`mix-blend-mode: difference`, desktop only), Magnetic Buttons (`STRENGTH = 0.3` via CSS `translate`), Button Icon Rotate (`45deg`), Doctor Photo Zoom (`scale 1.04`, `0.8s`), Before/After `clip-path` Slider, Pure CSS Grid FAQ Accordion (`0fr → 1fr`), Review Stagger In (`0.08s`), Map Pin Radar Pulse (`1.8s infinite`), Curtain Language Transition (`500ms`), Mobile FAB Phone Ring + Wave (`3s infinite`) & Staggered Messenger Pop-out.
3. **Aksesibilitas**: Seluruh animasi wajib menghormati `prefers-reduced-motion: reduce`.

## 8. Kebutuhan Aset dari Pemilik Bisnis

* \[ \] Logo vektor (`.svg`) jika berbeda dari wordmark tipografi `CSA DENTAL`
* \[ \] Video profil klinik (MP4/WebM terkompresi, durasi 15–30 detik, tanpa audio wajib karena autoplay *muted*) untuk efek *Flying Video*
* \[ \] Foto editorial klinik, foto potret drg. Candy Wijaya, drg. Junia, dan dokter lainnya
* \[ \] Pasangan foto *Before & After* (rasio sama) untuk section `#results`
* \[ \] Daftar layanan final & angka tahun berdiri klinik

## 9. Acceptance Criteria (Kriteria Penerimaan)

* Seluruh 10 section tampil utuh dan responsif di desktop (`1920px`, `1440px`) maupun mobile (`430px`, `375px`) tanpa horizontal overflow.
* Pergantian bahasa `ID ↔ EN` berjalan mulus dengan *curtain transition* dan seluruh teks, metadata SEO, serta pesan WhatsApp berubah sesuai bahasa.
* Seluruh tombol WhatsApp terbuka dengan nomor `6282382988800` dan pesan otomatis yang ter-encode dengan benar.
* Animasi *Flying Video*, *Horizontal Scroll Pin*, *Curtain Overlap*, *Split Text*, *Magnetic Buttons*, dan *Custom Cursor* berjalan 60fps tanpa konflik properti CSS.
* Skor Lighthouse Accessibility & SEO `>= 90` serta tidak ada error pada `npm run build`.