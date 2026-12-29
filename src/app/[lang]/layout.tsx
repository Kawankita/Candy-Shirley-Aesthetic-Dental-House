import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Montserrat, Plaster } from "next/font/google";
import { CLINIC, LOCALES, isLocale, type Locale } from "@/data/clinic";
import { getDictionary } from "@/data/dictionaries";
import { buildDentistSchema } from "@/lib/schema";
import "../globals.css";
import "lenis/dist/lenis.css";
import { LenisProvider } from "@/components/motion/LenisProvider";
import { PageCurtain } from "@/components/motion/PageCurtain";
import { RevealObserver } from "@/components/motion/Reveal";
import { ScrollZoom } from "@/components/motion/ScrollZoom";
import { MagneticRuntime } from "@/components/motion/Magnetic";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileFab } from "@/components/layout/MobileFab";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const montserratItalic = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["italic"],
  variable: "--font-montserrat-italic",
  display: "swap",
});

const plaster = Plaster({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-plaster",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f7f8",
  colorScheme: "light",
};

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

interface LangLayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: LangLayoutProps): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "id";
  const dict = getDictionary(lang);
  const path = `/${lang}`;
  const ogImage = `${CLINIC.siteUrl}${CLINIC.ogImage}`;

  return {
    metadataBase: new URL(CLINIC.siteUrl),
    title: dict.meta.title,
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    applicationName: CLINIC.name,
    authors: [{ name: CLINIC.name }],
    creator: CLINIC.name,
    formatDetection: { telephone: false },
    alternates: {
      canonical: path,
      languages: {
        id: "/id",
        en: "/en",
        "x-default": "/id",
      },
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: "CSA Dental House",
      title: dict.meta.title,
      description: dict.meta.description,
      locale: dict.meta.ogLocale,
      alternateLocale: lang === "id" ? "en_US" : "id_ID",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: dict.meta.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({ children, params }: LangLayoutProps) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw;
  const dict = getDictionary(lang);
  const schema = buildDentistSchema(
    lang,
    dict.services.items.map((item) => ({ id: item.title, en: item.title })),
  );

  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${montserrat.variable} ${montserratItalic.variable} ${plaster.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('is-intro');window.__csaIntroStart=performance.now();window.setTimeout(function(){document.documentElement.classList.remove('is-intro');},3500);}",
          }}
        />
      </head>
      <body>
        <LenisProvider>
          <PageCurtain tagline={dict.curtain.tagline} city={dict.curtain.city}>
            <a href="#main" className="skip-link">
              {dict.a11y.skipToContent}
            </a>

            <Header lang={lang} dict={dict} />

            <main id="main" tabIndex={-1}>
              {children}
            </main>

            <Footer lang={lang} dict={dict} />
            <MobileFab lang={lang} dict={dict} />

            <CustomCursor labels={dict.cursor} />
            <RevealObserver />
            <ScrollZoom />
            <MagneticRuntime />
          </PageCurtain>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        </LenisProvider>
      </body>
    </html>
  );
}
