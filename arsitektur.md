# Arsitektur Teknis (`arsitektur.md`) — Candy Shirley Aesthetic (CSA) Dental House

Dokumen ini menjabarkan arsitektur sistem, struktur direktori, pola komponen, mesin animasi 60fps, sistem bilingual (`ID`/`EN`), integrasi WhatsApp booking, dan strategi SEO lokal Pekanbaru untuk website **Candy Shirley Aesthetic (CSA) Dental House**.

## 1. Tech Stack & Dependensi

| Lapisan | Teknologi | Peran |
| :--- | :--- | :--- |
| **Framework** | Next.js 15+ (App Router, TypeScript) | SSG/SSR per bahasa (`/id`, `/en`), optimasi gambar & font, SEO metadata |
| **Styling** | Tailwind CSS + CSS Custom Properties (`globals.css`) | Utility layout + fluid `rem` scaling, keyframes, clip-path, CSS Grid accordion |
| **Smooth Scroll** | `lenis` (`^1.3.26`) | Inertial smooth wheel scrolling + intercept anchor link |
| **Motion Engine** | Custom React Hooks (`rAF` + `IntersectionObserver` + `ResizeObserver`) | 0 re-render per frame untuk Flying Video, Horizontal Pin, Scroll Zoom, Custom Cursor, Magnetic |
| **Ikon** | `lucide-react` + inline SVG minimal | Ikon ringan untuk tombol, kontrol video, bintang ulasan, FAB mobile |
| **Tipografi** | `next/font/google` (`Montserrat`, `Plaster`) | Self-hosted Google Fonts tanpa FOUT/layout shift |
| **Hosting** | Vercel | Edge caching, automatic HTTPS, preview deployment |

## 2. Struktur Direktori Proyek

```text
src/
├── app/
│   ├── layout.tsx                  # Root HTML shell, font variables, global CSS
│   ├── page.tsx                    # Redirect / rewrite ke default locale (/id)
│   ├── robots.ts                   # Robots.txt generator
│   ├── sitemap.ts                  # Sitemap bilingual (/id, /en)
│   └── [lang]/
│       ├── layout.tsx              # Lang-specific metadata, LenisProvider, CustomCursor, PageCurtain
│       └── page.tsx                # Komposisi 10 section + JSON-LD Dentist schema
├── components/
│   ├── layout/
│   │   ├── Header.tsx              # Sticky 3-col header, --header-h sync, switcher ID/EN, mobile burger
│   │   ├── Footer.tsx              # 4 kolom info + giant wordmark CSA DENTAL
│   │   └── MobileFab.tsx           # Floating WA/Phone (phone-ring + wave) & staggered messenger menu
│   ├── motion/
│   │   ├── LenisProvider.tsx       # Context & rAF loop Lenis + anchor scroll handler
│   │   ├── FlyingVideoLayer.tsx    # Engine animasi video terbang dari .hero__video ke .about__video
│   │   ├── SplitText.tsx           # Word-by-word masked reveal dengan line-based delay
│   │   ├── Reveal.tsx              # Block & directional reveal (.reveal, --left, --right)
│   │   ├── ScrollZoom.tsx          # Continuous scroll-linked scale (0.88 -> 1.0)
│   │   ├── CountUp.tsx             # Ease-out cubic number counter (locale id-ID / en-US)
│   │   ├── Magnetic.tsx            # Pointer-attracted wrapper via CSS translate
│   │   ├── CustomCursor.tsx        # Desktop contextual cursor (difference blend + Play/Pause/Drag)
│   │   └── PageCurtain.tsx         # Fullscreen CSA DENTAL transition saat ganti bahasa
│   └── sections/
│       ├── HeroSection.tsx         # Dual card (light/dark) + slot .hero__video + mobile scroll hint
│       ├── AboutSection.tsx        # Slot .about__video + 4 kartu statistik CountUp
│       ├── ServicesPinnedSection.tsx # Sticky horizontal scroll track + curtain sink reaction
│       ├── DoctorsSection.tsx      # Dark curtain section (z-index: 2) + kartu dokter & tombol WA
│       ├── BeforeAfterSection.tsx  # Studi kasus + interactive clip-path range slider
│       ├── ReviewsSection.tsx      # Sorting + pagination (4/halaman) + stagger review-in
│       ├── FaqSection.tsx          # Sticky intro + pure CSS Grid 0fr->1fr accordion
│       ├── CtaSection.tsx          # Side slide-in images + scroll-zoom media + CTA WA
│       └── LocationsSection.tsx    # Info cabang Jl. Angkasa No.10B + interactive map pin pulse
├── data/
│   ├── clinic.ts                   # Konstanta bisnis (WA, Maps, IG, alamat, jam buka, rating 5.0/709)
│   ├── reviews.ts                  # Dataset ulasan pasien terkurasi (ID & EN)
│   └── dictionaries/
│       ├── types.ts                # Tipe TypeScript ketat untuk seluruh copywriting
│       ├── id.ts                   # Kamus Bahasa Indonesia
│       └── en.ts                   # Kamus Bahasa Inggris
├── hooks/
│   ├── useReducedMotion.ts         # Deteksi (prefers-reduced-motion: reduce)
│   └── useFinePointer.ts           # Deteksi (hover: hover) and (pointer: fine)
├── lib/
│   ├── whatsapp.ts                 # Builder URL https://wa.me/6282382988800?text=...
│   ├── easing.ts                   # Fungsi cubicInOut, easeOutCubic, smoothstep, lerp, clamp01
│   └── schema.ts                   # Generator JSON-LD Dentist / MedicalClinic Pekanbaru
└── styles/
    └── globals.css                 # Tokens, fluid rem, keyframes, clip-path, reduced-motion
```

## 3. Arsitektur Bilingual & Transisi Halaman

1. **Dynamic Route `[lang]`**:
   * `generateStaticParams()` mengembalikan `[{ lang: 'id' }, { lang: 'en' }]` sehingga kedua versi bahasa di-pre-render secara statis (SSG).
   * `middleware.ts` (atau `app/page.tsx`) mengarahkan `/` ke `/id` secara default.
2. **Curtain Transition (`PageCurtain.tsx`)**:
   * Saat pengguna mengklik switcher bahasa di `Header` atau `Footer`:
     1. Simpan `sessionStorage.setItem('csa-lang-switch', '1')`.
     2. Tambahkan kelas `is-leaving` pada `<html>` sehingga overlay fullscreen `CSA DENTAL` fade-in (`500ms`).
     3. Navigasi ke rute bahasa tujuan menggunakan `router.push(...)` setelah `500ms`.
     4. Di halaman tujuan, baca flag `sessionStorage`, hapus flag, lalu lepaskan kelas `is-entering` pada frame berikutnya (`double rAF`) agar tirai membuka mulus.

## 4. Arsitektur Mesin Animasi (60fps Zero-Rerender)

### 4.1 Aliran Koordinasi Scroll

Semua efek scroll membaca posisi dari satu *native scroll position* (`window.scrollY` / `getBoundingClientRect()`) yang dihaluskan oleh `LenisProvider`.

* **Flying Video (`FlyingVideoLayer.tsx`)**:
  * Menggunakan React Ref ke slot `#hero-video-slot` dan `#about-video-slot`.
  * Elemen `#vplayer` dirender dalam lapisan `position: absolute; top: 0; left: 0; z-index: 5`.
  * Loop `rAF` menginterpolasi `x`, `y + scrollY`, `width`, `height`, dan `borderRadius` dengan `SMOOTHING = 0.1` + `cubicInOut(p)`, dan hanya memutasi DOM ketika nilai terbulatkan berubah (`key !== lastKey`).
  * Saat `p > 0.9`, kelas `.is-docked` ditambahkan untuk menampilkan kontrol bar lengkap.
* **Horizontal Pin + Doctors Curtain Sink (`ServicesPinnedSection.tsx`)**:
  * `ResizeObserver` menghitung `distance = track.scrollWidth - band.clientWidth`, lalu menyetel `services.style.height` dan `services.style.marginBottom = -vh`.
  * `rAF` menggeser `.services__track` dengan `translate3d(-current, 0, 0)` (`SMOOTHING = 0.14`).
  * Saat `#doctors` (`z-index: 2`) naik memasuki viewport, `rAF` menghitung rasio cakupan (`damping: 0.08`, `smoothstep`) untuk mengecilkan `.services__pin` (`scale: 1 → 0.94`, `opacity: 1 → 0.5`).
* **Scroll Zoom (`ScrollZoom.tsx`)**:
  * Satu observer/loop `rAF` terpusat untuk semua elemen terdaftar (`.cta__media`, `.ba`, `.map`, `.doctor__media`, `.compare__card`), memutasi `el.style.scale` (`0.88 → 1.0`, `easeOutCubic`) hanya jika elemen berada dalam jarak `±200px` dari viewport.

### 4.2 Pemisahan Layer Transformasi CSS

| Efek | Properti CSS | Catatan |
| :--- | :--- | :--- |
| Scroll Zoom | `scale` | Tidak menimpa `transform` atau `translate` |
| Magnetic Button | `translate` | Transisi `0.45s cubic-bezier(.2, .7, .2, 1)` |
| Reveal / Pin / Flying / Hover | `transform` | Memakai `translate3d` untuk akselerasi GPU |

## 5. Arsitektur Integrasi WhatsApp Booking (`src/lib/whatsapp.ts`)

```ts
export type BookingIntent =
  | { type: 'general' }
  | { type: 'service'; serviceName: string }
  | { type: 'doctor'; doctorName: string };

export function buildWhatsAppUrl(intent: BookingIntent, lang: 'id' | 'en'): string {
  const phone = '6282382988800';
  // Memilih template pesan berdasarkan intent & lang lalu encodeURIComponent
}
```

* Seluruh tombol booking (`Header`, `Hero`, `Services`, `Doctors`, `Before/After`, `CTA`, `Locations`, `MobileFab`) memanggil fungsi tunggal ini agar format pesan konsisten dan mudah dilacak analitiknya (bisa dipasangkan event tracking klik per `intent.type`).

## 6. Arsitektur SEO Lokal Pekanbaru & Structured Data

* **`generateMetadata({ params })`**:
  * Title ID: `Candy Shirley Aesthetic (CSA) Dental House — Dokter Gigi Estetika Pekanbaru`
  * Title EN: `Candy Shirley Aesthetic (CSA) Dental House — Aesthetic Dentist in Pekanbaru`
  * `alternates.languages`: `id`, `en`, dan `x-default`.
  * OpenGraph & Twitter Card lengkap dengan gambar `og-image.jpg` (`1200x630`).
* **JSON-LD (`Dentist` / `MedicalClinic`)**:
  * Menyertakan `name`, `telephone: "+6282382988800"`, `address` (`Jl. Angkasa No.10B, Air Hitam, Payung Sekaki, Kota Pekanbaru, Riau 28292`), `openingHoursSpecification` (Senin–Sabtu `09:00–21:00`, Minggu `09:00–15:00`), `aggregateRating` (`ratingValue: 5.0`, `reviewCount: 709`), `sameAs` (`https://www.instagram.com/csa.dentalhouse/`), dan `hasMap`.

## 7. Strategi Performa & Deployment

* **Font**: `Montserrat` & `Plaster` dimuat lewat `next/font/google` dengan `display: 'swap'` dan variabel CSS `--font-main`, `--font-accent`.
* **Media**: Semua gambar memakai `next/image` (`priority` hanya pada gambar hero *above-the-fold*, `loading="lazy"` di bawahnya). Video profil menggunakan format MP4/WebM terkompresi (`preload="metadata"`, `muted`, `playsInline`, `loop`) dengan `poster` statis.
* **Deployment**: Push ke repository Git → terhubung langsung ke **Vercel** dengan domain kustom klinik (misal `csadentalhouse.id` atau `csadental.id`).