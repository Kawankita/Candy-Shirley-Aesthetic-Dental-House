import type { Locale } from "@/data/clinic";

export type CursorMode = "play" | "pause" | "drag";

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceCopy {
  id: string;
  number: string;
  tag: string;
  title: string;
  description: string;
  bullets: string[];
  cta: string;
  icon: "sparkles" | "sun" | "shield" | "layers" | "heart" | "activity";
  variant: "dark" | "light" | "blush";
}

export interface StatCopy {
  id: string;
  value: string;
  suffix: string;
  decimals: number;
  label: string;
  meta: string;
}

export interface DoctorCopy {
  id: string;
  name: string;
  role: string;
  focus: string;
  bio: string;
  tags: string[];
  cta: string;
  monogram: string;
  portraitNote: string;
  theme: "champagne" | "blush" | "smoke";
  isPlaceholder?: boolean;
}

export interface FaqCopy {
  id: string;
  question: string;
  answer: string;
}

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    ogLocale: string;
    keywords: string[];
    ogAlt: string;
  };
  a11y: {
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    primaryNav: string;
    switchLanguage: string;
    switchToEnglish: string;
    switchToIndonesian: string;
    playFilm: string;
    pauseFilm: string;
    muteFilm: string;
    unmuteFilm: string;
    filmProgress: string;
    backToTop: string;
  };
  header: {
    nav: NavItem[];
    cta: string;
    menuTitle: string;
    menuMeta: string;
    openHoursShort: string;
  };
  hero: {
    kicker: string;
    title: string;
    lead: string;
    rating: string;
    cta: string;
    secondary: string;
    scrollHint: string;
    statement: string;
    darkCaption: string;
    darkNote: string;
    filmLabel: string;
    filmPosterAlt: string;
    heroImageAlt: string;
    scrollLabel: string;
    editorialIndex: string;
    locationLine: string;
    openStatus: string;
  };
  about: {
    labelNo: string;
    label: string;
    title: string;
    lead: string;
    body: string;
    stats: StatCopy[];
    videoLabel: string;
    videoCaption: string;
    quote: string;
    quoteBy: string;
    footnote: string;
  };
  services: {
    labelNo: string;
    label: string;
    title: string;
    lead: string;
    hint: string;
    mobileHint: string;
    cta: string;
    items: ServiceCopy[];
    disclaimer: string;
  };
  doctors: {
    labelNo: string;
    label: string;
    title: string;
    lead: string;
    items: DoctorCopy[];
    aside: string;
    disclaimer: string;
  };
  results: {
    labelNo: string;
    label: string;
    title: string;
    lead: string;
    caseLabel: string;
    caseTitle: string;
    caseDescription: string;
    facts: { label: string; value: string }[];
    cta: string;
    disclaimer: string;
    before: string;
    after: string;
    sliderLabel: string;
    dragHint: string;
    illustration: string;
    beforeAlt: string;
    afterAlt: string;
    positionLabel: string;
  };
  reviews: {
    labelNo: string;
    label: string;
    title: string;
    lead: string;
    rating: string;
    ratingOutOf: string;
    reviewCount: string;
    ratingNote: string;
    writeCta: string;
    sortLabel: string;
    sort: {
      newest: string;
      oldest: string;
      highest: string;
      lowest: string;
    };
    showing: string;
    pageLabel: string;
    prevPage: string;
    nextPage: string;
    disclaimer: string;
    authors: Record<string, string>;
    cardMeta: string;
    sourceLabel: string;
  };
  faq: {
    labelNo: string;
    label: string;
    title: string;
    lead: string;
    items: FaqCopy[];
    asideTitle: string;
    asideText: string;
    asideCta: string;
    expandLabel: string;
  };
  cta: {
    labelNo: string;
    label: string;
    title: string;
    lead: string;
    button: string;
    micro: string;
    mediaBadge: string;
    sideLeftAlt: string;
    sideRightAlt: string;
    mainAlt: string;
    note: string;
  };
  locations: {
    labelNo: string;
    label: string;
    title: string;
    lead: string;
    clinicName: string;
    addressLines: string[];
    hoursTitle: string;
    hours: { label: string; value: string }[];
    routeCta: string;
    waCta: string;
    callCta: string;
    mapTitle: string;
    mapPin: string;
    mapPopup: string;
    mapDistrict: string;
    mapZoomIn: string;
    mapZoomOut: string;
    mapOpen: string;
    contactTitle: string;
    instagramLabel: string;
    linktreeLabel: string;
    directionsNote: string;
    mapChip: string;
  };
  footer: {
    tagline: string;
    columns: {
      clinic: { title: string; links: FooterLink[] };
      services: { title: string; links: FooterLink[] };
      info: { title: string; links: FooterLink[] };
      contact: { title: string; links: FooterLink[] };
    };
    hoursTitle: string;
    hours: string[];
    wordmark: string;
    wordmarkShort: string;
    copyright: string;
    credit: string;
    legal: string;
  };
  mobileFab: {
    open: string;
    close: string;
    whatsapp: string;
    call: string;
    instagram: string;
    helper: string;
  };
  curtain: {
    tagline: string;
    city: string;
  };
  cursor: {
    play: string;
    pause: string;
    drag: string;
  };
  common: {
    waGeneral: string;
    chatWhatsapp: string;
    consultWhatsapp: string;
    externalNote: string;
    placeholderNote: string;
  };
}

export interface ReviewRecord {
  id: string;
  authorId: keyof Dictionary["reviews"]["authors"] & string;
  rating: number;
  order: number;
  quote: Record<Locale, string>;
}
