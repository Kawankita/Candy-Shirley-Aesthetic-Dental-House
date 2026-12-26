# DENTIQ — Design System & Motion Specification (`desain.md`)

Dokumen ini menjadi *single source of truth* untuk perancangan visual, struktur halaman, copywriting Bahasa Indonesia, serta sistem animasi scroll dan animasi elemen website klinik gigi **DENTIQ**, mengadaptasi arsitektur editorial monokrom dan *fluid motion* dari referensi **Klykium**.

## 1. Identitas Brand

| Atribut | Spesifikasi |
| :--- | :--- |
| **Nama Brand** | **DENTIQ** |
| **Domain Utama** | `dentiq.id` (alternatif: `dentiq.co.id`) |
| **Positioning** | Klinik gigi modern berbasis presisi & teknologi di Indonesia (pemeriksaan menyeluruh, ortodonti/behel & aligner, implan, perawatan saluran akar mikroskop, estetika gigi) |
| **Tagline Utama** | *"Klinik lain sekadar tersenyum. Kami tunjukkan presisi."* (atau varian berani: *"Klinik lain sekadar tersenyum. Kami rawat sampai tuntas."*) |
| **Bahasa Utama** | Bahasa Indonesia (`lang="id"`), opsional switcher Bahasa Inggris (`lang="en"`) |
| **Karakter Visual** | Editorial, monokrom kontras tinggi, tipografi rapat berskala besar, bersih tanpa ornamen berlebihan, bebas kesan generik |

## 2. Design Tokens (Warna, Tipografi, Radius & Skala)

### 2.1 Palet Warna

| Token CSS | Nilai | Penggunaan |
| :--- | :--- | :--- |
| `--black` | `#000000` | Hover tombol utama, aksen kontras tertinggi |
| `--ink` | `#1e1e1e` | Teks utama, tombol primer, ikon gelap, wordmark footer |
| `--white` | `#ffffff` | Latar utama, teks di atas permukaan gelap, kartu layanan |
| `--light` | `#f2f2f2` | Permukaan kartu terang, latar pita layanan, tekstur `.bg-white` |
| `--gray-dark` | `#4d4d4d` | Label section (`.section-label`), sub-elemen sekunder |
| `--gray` | `#9a9a9a` | Paragraf pendukung, jawaban FAQ, metadata ulasan |
| `--bg-dark-surface` | `#111111` | Latar kartu gelap hero & section dokter (`.bg-black`) |

Permukaan tekstur opsional:

* `.bg-white`: `#f2f2f2` dengan overlay tekstur halus monokrom terang (`cover`, `no-repeat`).
* `.bg-black`: `#111111` dengan overlay tekstur halus monokrom gelap (`cover`, `no-repeat`).

### 2.2 Tipografi

* **Font Utama (`--font-main`)**: `'Montserrat', sans-serif` — muat bobot `200, 300, 400, 500, 600, 700` serta *italic* `300, 400`.
* **Font Aksen / Logo (`--font-accent`)**: `'Plaster', sans-serif` — khusus untuk logo `DENTIQ` di header, tirai transisi halaman, dan wordmark raksasa di footer.
* **Karakter Tipografi Global**:
  * `--ls: -0.04em` (global), `-0.05em` (judul display besar).
  * `--lh: 1` (global), `0.75`–`0.8` (judul display), `0.95` (paragraf besar).
  * `-webkit-font-smoothing: antialiased`.

### 2.3 Fluid Responsive Scaling (`rem` Proporsional)

Menggunakan pendekatan *fluid root font-size* agar proporsi editorial tetap identik di semua resolusi layar:

* **Desktop (`>= 1024px`)**: `html { font-size: calc(100vw / 192); }` sehingga `1rem = 10px` pada lebar layar `1920px`.
* **Mobile & Tablet (`<= 1023px`)**: `html { font-size: 10px; }` (basis desain 430px), dengan judul hero menyesuaikan lebar kartu: `--ht-size: calc((100vw - 3.2rem) / 10.4);`.
* **Border Radius**: `--radius: 2rem` (kartu besar), `--radius-sm: 1rem` (tombol & elemen kecil), `3rem` (kartu layanan).

## 3. Arsitektur Halaman & Copywriting Bahasa Indonesia

### Section 0: Sticky Header (`.header`)

* **Layout**: Grid 3 kolom (`1fr auto 1fr`), `position: sticky; top: 0; z-index: 50; background: var(--white)`.
* **Isi**:
  * Kiri: Logo teks **DENTIQ** (`font-accent`, tinggi box `0.67em` agar rata tengah secara optis).
  * Tengah: Navigasi (`Tentang`, `Layanan`, `Dokter`, `Hasil`, `Ulasan`, `FAQ`, `Lokasi`).
  * Kanan: Switcher bahasa (`ID / EN`, opsional) + tombol CTA primer `Buat Janji`.
* **State Scroll**: Menambahkan kelas `.is-scrolled` (`box-shadow: 0 .6rem 2.4rem rgba(0,0,0,.07)`) saat `window.scrollY > 10`, dan menyinkronkan variabel CSS `--header-h` untuk offset scroll.

### Section 1: Hero (`.hero`)

* **Layout Desktop**: 2 kartu besar berdampingan:
  * **Kartu Terang (`.hero__card--light.bg-white`)**:
    * Judul Display (`h1.hero__title`, `7.6rem`, `line-height: 0.8`, `letter-spacing: -0.05em`):
      * Baris 1 (weight 400): `Klinik lain tersenyum.`
      * Baris 2 (weight 500, kata *presisi* italic weight 300): `Kami tunjukkan ` *`presisi.`*
    * Subteks singkat: `Perawatan gigi berbasis 3D scan & mikroskop di [Kota Anda]. Transparan sejak konsultasi pertama.`
    * CTA utama: `Jadwalkan Pemeriksaan` + panah miring dalam kotak putih.
  * **Kartu Gelap (`.hero__card--dark.bg-black`, `--delay: .15s`)**:
    * Visual 3D/foto estetik gigi monokrom/editorial di latar.
    * **Slot Video Awal (`.hero__video`)**: Kotak preview video kecil di dalam kartu gelap yang akan terbang membesar ke Section About saat di-scroll.
* **Tambahan Mobile**: Ikon panah *scroll hint* (`.hero__scroll`) memantul halus di bawah judul.

### Section 2: About & Statistik (`#about`)

* **Section Label**: `01 / TENTANG DENTIQ`
* **Headline**: `Kami bisa saja bilang kami terbaik. Atau Anda bisa lihat langsung angkanya.`
* **Slot Video Tujuan (`.about__video`)**: Container 16:9 besar tempat `#vplayer` mendarat dan mengaktifkan kontrol penuh (`.is-docked`).
* **4 Kartu Statistik (`.stat.bg-white.reveal`, stagger `0s`, `0.1s`, `0.2s`, `0.3s`)**:
  * `[Angka 1]+` (contoh: `10+`) — Tahun pengalaman klinis
  * `[Angka 2]+` (contoh: `5.000+`) — Pasien ditangani tuntas
  * `[Angka 3]%` (contoh: `98%`) — Tingkat kepuasan pasien
  * `[Angka 4]` (contoh: `3`) — Cabang klinik di \[Kota Anda\]
* **Tombol Sekunder**: `Lihat Tur Klinik` (link video/YouTube).

### Section 3: Services — Horizontal Scroll Pinned (`#services`)

* **Section Label**: `02 / LAYANAN`
* **Headline**: `Angka menunjukkan capaian kami. Ini perawatan yang kami kerjakan.`
* **Mekanisme**: Container `.services__pin` ter-pin (`position: sticky`) di atas pita `.services__band`, sementara `.services__track` berisi kartu-kartu layanan selebar `53.9rem` (`min-height: 57.6rem`, `border-radius: 3rem`, gap `5.5rem`):
  1. **Konservasi & Pemeriksaan Umum** — Scaling ultrasonik, tambal estetik sewarna gigi, deteksi karies dini.
  2. **Ortodonti (Behel & Aligner)** — Perataan gigi dengan pemindaian 3D digital dan simulasi hasil.
  3. **Implan & Bedah Mulut** — Penggantian gigi hilang dengan implan titanium presisi tinggi.
  4. **Perawatan Saluran Akar (Mikroskop)** — Endodontik minim nyeri dengan pembesaran mikroskop klinis.
  5. **Estetika & Veneer** — Veneer natural, *bleaching* aman, dan *smile design* proporsional.

### Section 4: Doctors — Curtain Overlap (`#doctors`)

* **Latar**: Gelap (`.bg-black-doctors`), `z-index: 2`, meluncur menutupi section `#services`.
* **Section Label**: `03 / TIM DOKTER`
* **Headline**: `Siapa saja bisa mengenakan jas putih. Tidak semua siap memegang presisi.`
* **Subteks**: `Setiap dokter di DENTIQ menangani kasus sesuai spesialisasinya—bukan satu dokter untuk semua tindakan.`
* **Grid Kartu Dokter (`.doctor.reveal`, stagger `0s`, `0.12s`, `0.24s` per baris)**:
  * Foto potret editorial (`.doctor__media` + `.doctor__photo`), nama `[drg. Nama Dokter, Sp.XX]`, spesialisasi, pengalaman, dan tombol konsultasi cepat (`.doctor__call`).

### Section 5: Before / After Comparison (`#results`)

* **Section Label**: `04 / HASIL NYATA`
* **Headline**: `Lihat perbedaannya secara langsung.`
* **Layout 2 Kolom**:
  * Kiri (`.compare__card.bg-white.reveal`): Penjelasan singkat studi kasus (durasi, prosedur, dokter penanggung jawab) + CTA `Konsultasikan Kasus Anda`.
  * Kanan (`.ba.reveal`, `--delay: .15s`): Widget perbandingan interaktif Before/After dengan garis pemisah dan *drag handle* di tengah (`--pos: 50%`).

### Section 6: Reviews — Sorting & Pagination (`#reviews`)

* **Section Label**: `05 / ULASAN PASIEN`
* **Headline**: `Apa kata pasien setelah keluar dari ruang perawatan.`
* **Toolbar (`.reviews__bar.reveal`)**: Dropdown sortir (`Terbaru`, `Terlama`, `Rating Tertinggi`, `Rating Terendah`) + tombol `Tulis Ulasan`.
* **List Ulasan**: 4 kartu per halaman (bintang SVG, skor `5/5`, kutipan pasien, avatar/ikon, nama, waktu relatif, badge sumber Google/Instagram) + navigasi halaman (`.pager`).

### Section 7: FAQ — Sticky Split Layout (`#faq`)

* **Layout 2 Kolom**:
  * Kiri (`.faq__intro`, `position: sticky; top: calc(var(--header-h) + 6rem)`): Label `06 / FAQ`, judul `Jawaban atas pertanyaan yang paling sering diajukan`, dan subteks.
  * Kanan (`.faq__list`): Akordeon (1 terbuka dalam satu waktu) berisi 5–6 pertanyaan kunci:
    1. *Apakah perawatan di DENTIQ terasa sakit?*
    2. *Berapa kisaran biaya pemeriksaan awal?*
    3. *Apa saja yang dilakukan saat kunjungan pertama?*
    4. *Apakah saya bisa memilih dokter gigi sendiri?*
    5. *Apakah tersedia layanan darurat di hari yang sama?*

### Section 8: CTA Banner (`#contact`)

* **Layout**: Center-aligned dengan `overflow-x: clip` dan dua gambar dekoratif di sisi luar kiri & kanan (`.cta__side--left.reveal--left`, `.cta__side--right.reveal--right`).
* **Headline**: `Siap berhenti menyembunyikan senyum Anda?`
* **Media Tengah (`.cta__media`)**: Foto/visual klinik dengan efek *scroll zoom*.
* **Tombol Utama (`.cta__btn`)**: `Booking via WhatsApp` / `Buat Janji Sekarang`.

### Section 9: Locations & Interactive Map (`#locations`)

* **Layout**: Daftar 3 kartu lokasi (`.location.reveal`, stagger `0s`, `0.1s`, `0.2s`) yang dapat diklik untuk mengaktifkan pin peta yang sesuai (`data-pin="0|1|2"`).
* **Detail Tiap Lokasi**: Nama cabang (`[Cabang 1]`, `[Cabang 2]`, `[Cabang 3]`), alamat `[Alamat Lengkap]`, jam operasional `[Senin–Sabtu, 09.00–20.00 WIB]`, dan tombol rute Google Maps (`.map__route`).

### Section 10: Footer (`.footer`)

* **Atas**: 4 kolom tautan (`Klinik`, `Layanan`, `Legal`, `Kontak & Sosial Media`).
* **Bawah (`.footer__mark.reveal`)**: Wordmark raksasa **DENTIQ** (`font-family: var(--font-accent); font-size: 34.7rem; text-transform: uppercase`) terpotong presisi di baseline (`height: calc(34.7rem * 0.67); overflow: hidden`).

## 4. Spesifikasi Lengkap Sistem Animasi

### 4.1 Tabel Ringkasan Animasi Scroll

| \# | Nama Efek | Target Elemen | Mekanisme & Rumus | Durasi / Easing / Parameter |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Smooth Wheel Scroll** | `window` / `html` | **Lenis** (`v1.3.26+`) di loop `rAF` + intercept anchor `#id` | `lerp: 0.09`, `wheelMultiplier: 0.9`, `smoothWheel: true` |
| 2 | **Flying Video Morph** | `#vplayer` (`.hero__video` → `.about__video`) | Wrapper `.video-fly` (`position: absolute; z-index: 5`); `lerp` posisi `x/y`, `width`, `height`, `border-radius` di `rAF` | `SMOOTHING: 0.1`, kurva **cubic-in-out**; `.is-docked` saat `p > 0.9` |
| 3 | **Horizontal Scroll Pin** | `#services` → `.services__track` | Tinggi section = `pinH + distance + 100vh`; `.services__pin` sticky; `translate3d(-current, 0, 0)` | `SMOOTHING: 0.14` |
| 4 | **Curtain Overlap Sink** | `.services__pin` saat `#doctors` naik | `#doctors` `z-index: 2`, `margin-bottom: -100vh` di `#services`; `scale(1 → 0.94)`, `opacity(1 → 0.5)` | `damping: 0.08`, kurva **smoothstep** `c²(3 - 2c)` |
| 5 | **Scroll-Linked Zoom** | `.cta__media`, `.ba`, `.map`, `.doctor__media`, `.compare__card` | Update CSS `scale` di `rAF` sepanjang 75% tinggi viewport (`0.88 → 1.0`) | Kurva **ease-out cubic** `1 - (1 - p)³` |
| 6 | **Split-Text Mask Reveal** | Semua heading utama & lead text | Pecah per kata ke `<span class="sw"><span class="sw__i">`; `clip-path: polygon(-15% -40%, 115% -40%, 115% 140%, -15% 140%)`; `translateY(170%) → 0` | `1.1s cubic-bezier(.2, .75, .2, 1)`, delay per baris `line * 0.09s`, `IO threshold: 0.2` |
| 7 | **Block & Side Reveal** | `.reveal`, `.reveal--left`, `.reveal--right` | `opacity: 0 → 1`, `translateY(4rem) → 0` (atau `translateX(±6rem) → 0`) | `0.9s cubic-bezier(.2, .7, .2, 1)`, `IO threshold: 0.15`, stagger `--delay` |
| 8 | **Count-Up Numbers** | `[data-count]` | `rAF` format angka lokal (`id-ID`) dari `0` ke target + `data-suffix` | `1800ms`, **ease-out cubic**, `IO threshold: 0.6` |
| 9 | **Giant Wordmark Rise** | `.footer__word` | `translateY(70%) → 0` di dalam `.footer__mark` (`overflow: hidden`) | `1.4s cubic-bezier(.2, .7, .2, 1)` |

### 4.2 Tabel Ringkasan Animasi Elemen & Mikro-Interaksi

| \# | Nama Efek | Target Elemen | Perilaku Teknis | Timing & Easing |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Custom Cursor** | `.cursor` (hanya `hover: hover` & `pointer: fine`) | Titik `14px` (`mix-blend-mode: difference`) mengejar mouse via `lerp 0.28`; link `56px`; klik `10px`/`44px`; hover video/slider `92px` solid dengan label `"Putar"`, `"Jeda"`, `"Geser"` | `width/height/margin .3s ease`, label `.2s ease` |
| 2 | **Magnetic Buttons** | `.btn`, `.icon-btn`, `.socials__link`, `.reviews__write`, `.map__route`, `.pager__arrow` | Tarikan `30%` (`STRENGTH = 0.3`) memakai properti CSS `translate` (tidak bentrok dengan `transform`) | `translate .45s cubic-bezier(.2, .7, .2, 1)` |
| 3 | **Button & Card Hovers** | `.btn__icon`, `.cta__btn`, `.doctor__photo`, `.socials__link` | `.btn__icon` rotasi `45deg`; `.cta__btn` rotasi `-8deg` + `scale(1.08)`; `.doctor__photo` `scale(1.04)`; `.socials__link` `translateY(-0.4rem)` | `0.25s ease` (tombol), `0.8s cubic-bezier(.2, .7, .2, 1)` (foto dokter) |
| 4 | **Before / After Slider** | `.ba`, `.ba__range`, `.ba__handle` | `<input type="range">` mengubah `--pos`; foto atas dipotong `clip-path: inset(0 calc(100% - var(--pos)) 0 0)`; handle `scale(1.1)` saat hover/drag | Real-time input, handle `0.25s ease` |
| 5 | **FAQ Grid Accordion** | `.faq-item__a`, `.faq-item__q svg` | `grid-template-rows: 0fr → 1fr`, ikon panah `rotate(180deg)`, teks jawaban `opacity 0 → 1` + `translateY(-1rem → 0)` | Grid `0.45s cubic-bezier(.2, .7, .2, 1)`, teks `0.35s ease` (delay `0.1s`) |
| 6 | **Review Stagger In** | `.review` saat ganti halaman/sort | `@keyframes review-in` (`opacity 0`, `translateY(2rem)` → normal) | `0.5s ease both`, `--delay: i * 0.08s` |
| 7 | **Map Pin Radar Pulse** | `.map__pin.is-active` | Pin aktif membesar `scale(1.3)` dengan gelombang `@keyframes pin-pulse` (`scale 1 → 3`, `opacity 0.8 → 0`) | `1.8s ease-out infinite` |
| 8 | **Curtain Page Switch** | `body::after` (`.is-leaving` / `.is-entering`) | Layar putih fullscreen berlogo `DENTIQ` fade-in `500ms` saat ganti bahasa, lalu fade-out di halaman tujuan via `sessionStorage` | `opacity 0.5s ease` |
| 9 | **Mobile Motion Pack** | `.hero__scroll`, `.burger`, `.fab` | Panah pantul (`1.6s infinite`), burger morph ke `X`, FAB telepon bergetar (`phone-ring`, `3s infinite`) + gelombang (`phone-wave`, `3s infinite`), menu messenger *pop-out* stagger (`0.05s`, `0.1s`) | `cubic-bezier(.2, .7, .2, 1)` |

### 4.3 Aturan Wajib Performa & Aksesibilitas

1. **Pemisahan Properti Transformasi**: Jangan gabungkan animasi berbeda ke satu properti `transform`. Gunakan `scale` untuk scroll-zoom, `translate` untuk efek magnetik, dan `transform` untuk reveal/hover/pinning.
2. **GPU Compositing**: Gunakan `translate3d(...)` dan `will-change` secara selektif hanya pada elemen aktif (`.video-fly`, `.services__track`, `.cta__media`, `.ba`, `.map`, `.doctor__media`, `.compare__card`).
3. **Reduced Motion**: Semua efek di atas wajib dibungkus `@media (prefers-reduced-motion: reduce)` di CSS dan dicek via `matchMedia('(prefers-reduced-motion: reduce)').matches` di JS agar langsung menampilkan state akhir tanpa gerak.