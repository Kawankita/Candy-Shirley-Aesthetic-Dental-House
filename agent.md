# AI Coding Agent Instructions (`agent.md`) — CSA Dental House

Dokumen ini adalah panduan operasional wajib bagi AI coding agent (Claude Code, Cursor, Windsurf, Antigravity, dll.) saat membangun, memodifikasi, dan memverifikasi website **Candy Shirley Aesthetic (CSA) Dental House**.

## 1. Sumber Kebenaran (Single Source of Truth)

Sebelum menulis atau mengubah kode, baca ketiga dokumen ini secara berurutan:

1. `prd.md` — Data bisnis terverifikasi, fitur, copywriting bilingual (`ID`/`EN`), palet warna, dan kriteria penerimaan.
2. `arsitektur.md` — Struktur folder Next.js App Router, kontrak komponen, state animasi, dan SEO lokal.
3. `agent.md` (file ini) — Aturan instalasi skill/dependensi, standar kualitas kode, dan protokol verifikasi.

Jangan mengarang data bisnis fiktif (alamat, nomor telepon, nama dokter palsu, atau statistik tidak berdasar). Gunakan data terverifikasi dari `prd.md` dan pertahankan placeholder eksplisit (`[Bio Dokter]`, `[Tahun Berdiri]`) untuk data yang belum dilengkapi klien.

## 2. Protokol Fase 0 — Cek & Install Skill + Library Animasi (WAJIB)

Sebelum membuat komponen atau halaman apa pun:

### 2.1 Aktifkan / Install AI Skills

Periksa apakah skill berikut tersedia di environment agent:

* `@nextjs` (App Router, Server/Client boundaries, `next/font`, `next/image`, metadata)
* `@tailwindcss` (Tailwind CSS design tokens & responsive utilities)
* `@lenis` (Smooth scroll lifecycle & anchor handling di React/Next.js)
* `@frontend-design` (Eksekusi visual editorial monokrom + aksen *aesthetic* yang tajam, bebas tampilan generik)
* `@gsap` *(opsional — hanya jika memilih GSAP sebagai helper, namun engine utama direkomendasikan memakai `Lenis` + `rAF` + CSS individual properties sesuai `arsitektur.md`)*

Jika salah satu skill inti di atas belum terpasang dan environment mendukung instalasi CLI (misalnya `npx skills add`), install terlebih dahulu sebelum lanjut ke implementasi.

### 2.2 Audit & Install Dependensi NPM

Periksa `package.json`. Jika paket berikut belum terinstall, jalankan instalasi terlebih dahulu:

```bash
npm install lenis lucide-react clsx tailwind-merge
```

Pastikan versi `lenis` adalah `^1.3.0` (atau terbaru yang stabil). Jangan menginstall library UI berat yang tidak diperlukan (seperti MUI, Bootstrap, atau AOS) agar bundle tetap ringan dan 60fps.

## 3. Aturan Teknis Wajib (Next.js App Router + Motion Engine)

### 3.1 Server Components vs Client Components

* **Default ke Server Component**: `layout.tsx`, `page.tsx`, komponen statis, serta generasi metadata & JSON-LD harus tetap menjadi Server Component.
* **Isolasi `'use client'`**: Hanya komponen yang menyentuh browser API (`window`, `requestAnimationFrame`, `IntersectionObserver`, `ResizeObserver`, `sessionStorage`, pointer events) yang diberi direktif `'use client'`—yaitu komponen di `src/components/motion/` dan widget interaktif (`BeforeAfterSlider`, `ReviewsSection`, `FaqAccordion`, `LocationMap`, `MobileFab`, `Header`).

### 3.2 Hukum Emas Animasi 60fps (Zero Conflict)

1. **Pisahkan Properti Transformasi CSS**:
   * Gunakan `scale` (individual CSS property) **khusus** untuk efek *Scroll-Linked Media Zoom*.
   * Gunakan `translate` (individual CSS property) **khusus** untuk *Magnetic Buttons*.
   * Gunakan `transform` **khusus** untuk *Reveal*, *Flying Video* (`translate3d`), *Horizontal Track* (`translate3d`), dan *Hover*.
   * Melanggar pemisahan ini akan menyebabkan animasi saling menimpa.
2. **Lifecycle & Memory Leak Prevention**:
   * Setiap `requestAnimationFrame`, `IntersectionObserver`, `ResizeObserver`, `Lenis.destroy()`, dan event listener `window`/`document` **wajib** dibersihkan pada fungsi *cleanup* `useEffect`.
   * Jangan memicu `setState` React di dalam loop `requestAnimationFrame` (untuk *Flying Video*, *Horizontal Pin*, *Scroll Zoom*, dan *Custom Cursor*). Mutasi DOM langsung melalui `ref.current.style` agar 0 re-render per frame.
3. **Kurva Easing Standar**:
   * Gunakan keluarga kurva `cubic-bezier(0.2, 0.7, 0.2, 1)` untuk reveal/transisi UI, `cubic-bezier(0.2, 0.75, 0.2, 1)` untuk *Split-Text*, **cubic-in-out** untuk *Flying Video*, **smoothstep** untuk *Curtain Sink*, dan **ease-out cubic** untuk *Scroll Zoom* serta *Count-Up*.
4. **Aksesibilitas `prefers-reduced-motion`**:
   * Cek `window.matchMedia('(prefers-reduced-motion: reduce)').matches` sebelum mengaktifkan Lenis, Flying Video, Horizontal Pin, Scroll Zoom, Magnetic Buttons, dan Count-Up.
   * Sediakan fallback CSS `@media (prefers-reduced-motion: reduce)` agar semua elemen langsung tampil penuh (`opacity: 1; transform: none`).

### 3.3 Standar Desain & Anti-"AI Slop"

* Pertahankan hierarki tipografi editorial ketat (`Montserrat` tracking `-0.04em` s.d. `-0.05em`, `line-height: 0.75–1` pada display, `Plaster` khusus logo `CSA DENTAL`).
* Gunakan aksen warna *aesthetic* (`--accent-champagne: #d8c3b0`, `--accent-blush: #e9d8d2`) secara terkendali (maksimal 10–15% permukaan visual) agar karakter monokrom mewah ala Klykium tetap dominan.
* Dilarang menambahkan gradient neon, drop-shadow berlebihan, atau kartu generik bergaya template SaaS.

### 3.4 Aturan Bilingual & WhatsApp Booking

* Semua teks UI, label kursor (`Putar`/`Jeda`/`Geser` vs `Play`/`Pause`/`Drag`), aria-label, metadata SEO, dan pesan WhatsApp wajib berasal dari dictionary `src/data/dictionaries/id.ts` dan `en.ts`.
* Nomor WhatsApp tujuan wajib dinormalisasi ke format internasional `6282382988800` melalui helper terpusat `src/lib/whatsapp.ts` dengan `encodeURIComponent`.

## 4. Urutan Eksekusi Implementasi

1. **Setup Dasar**: Konfigurasi `next.config`, `globals.css` (design tokens + fluid `rem` scaling), `next/font/google` (`Montserrat` & `Plaster`), dan struktur routing `src/app/[lang]/`.
2. **Data & Helper**: Buat `src/data/clinic.ts`, `src/data/dictionaries/id.ts`, `src/data/dictionaries/en.ts`, dan `src/lib/whatsapp.ts`.
3. **Motion Primitives**: Bangun `LenisProvider`, `SplitText`, `Reveal`, `CountUp`, `ScrollZoom`, `Magnetic`, `CustomCursor`, dan `PageCurtain`.
4. **Complex Scroll Sections**: Bangun `HeroSection` + `AboutSection` + `FlyingVideoPlayer`, lalu `ServicesPinnedSection` + `DoctorsSection` (curtain overlap).
5. **Interactive Sections**: Bangun `BeforeAfterSection`, `ReviewsSection`, `FaqSection`, `CtaSection`, `LocationsSection`, `Footer`, dan `MobileFab`.
6. **SEO & Metadata**: Implementasikan `generateMetadata`, `hreflang`, JSON-LD `Dentist`, `robots.ts`, dan `sitemap.ts`.

## 5. Checklist Verifikasi Wajib Sebelum Selesai

Jalankan seluruh pemeriksaan ini sebelum melaporkan tugas selesai:

* \[ \] `npx tsc --noEmit` lulus tanpa error TypeScript.
* \[ \] `npm run lint` lulus tanpa warning/error kritis.
* \[ \] `npm run build` berhasil menghasilkan production build bersih.
* \[ \] Verifikasi visual pada viewport **1920px**, **1440px**, **430px**, dan **375px** (tidak ada `overflow-x` atau teks terpotong).
* \[ \] Uji manual seluruh animasi: *Flying Video* mendarat presisi di `#about`, *Horizontal Pin* `#services` bergulir sampai kartu terakhir lalu tertutup `#doctors`, *Before/After* bisa digeser, *FAQ* membuka/menutup mulus, *Reviews* sort & pagination bekerja, *Curtain* ganti bahasa `ID ↔ EN` mulus.
* \[ \] Uji minimal 3 tombol WhatsApp berbeda untuk memastikan URL `https://wa.me/6282382988800?text=...` memuat pesan otomatis sesuai layanan & bahasa aktif.