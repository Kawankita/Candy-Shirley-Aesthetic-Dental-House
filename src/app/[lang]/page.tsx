import { notFound } from "next/navigation";
import { isLocale } from "@/data/clinic";
import { getDictionary } from "@/data/dictionaries";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesPinnedSection } from "@/components/sections/ServicesPinnedSection";
import { DoctorsSection } from "@/components/sections/DoctorsSection";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { LocationsSection } from "@/components/sections/LocationsSection";
import { FlyingVideoLayer } from "@/components/motion/FlyingVideoLayer";

interface LangPageProps {
  params: Promise<{ lang: string }>;
}

export default async function LangPage({ params }: LangPageProps) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw;
  const dict = getDictionary(lang);

  return (
    <>
      <HeroSection lang={lang} dict={dict} />
      <AboutSection lang={lang} dict={dict} />
      <ServicesPinnedSection lang={lang} dict={dict} />
      <DoctorsSection lang={lang} dict={dict} />
      <BeforeAfterSection lang={lang} dict={dict} />
      <ReviewsSection lang={lang} dict={dict} />
      <FaqSection lang={lang} dict={dict} />
      <CtaSection lang={lang} dict={dict} />
      <LocationsSection lang={lang} dict={dict} />
      <FlyingVideoLayer
        a11y={dict.a11y}
        filmLabel={dict.hero.filmLabel}
        poster="/images/film-poster.jpg"
      />
    </>
  );
}
