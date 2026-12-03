export interface NavLink {
  href: string;
  label: string;
}

export interface MailtoTemplate {
  to: string;
  subject: string;
  body: string;
}

export type MarkId = 'softtouch' | 'aaranya' | 'common' | 'habit' | 'kavita' | 'dhara';

export interface MoleculeImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type CaseStudyImage = MoleculeImage;

export interface MateroCaseStudyContent {
  heroImage: CaseStudyImage;
  specs: { label: string; value: string }[];
  logoStory: {
    paragraphs: string[];
    images: CaseStudyImage[];
  };
  typePalette: {
    heading: string;
    body: string;
    image: CaseStudyImage;
    colors: {
      name: string;
      hex: string;
      meta: string;
      share: number;
      label: string;
      darkText?: boolean;
    }[];
  };
  frontageImage: CaseStudyImage;
  graphicElements: {
    heading: string;
    body: string;
    images: CaseStudyImage[];
  };
  collateral: {
    heading: string;
    body: string;
    primaryImage: CaseStudyImage;
    stackedImages: CaseStudyImage[];
    bottomImages: CaseStudyImage[];
  };
  challenge: { heading: string; body: string };
  solution: {
    heading: string;
    body: string;
    tapeImage: CaseStudyImage;
    deliveryImages: CaseStudyImage[];
  };
  applications: {
    heading: string;
    body: string;
    truckImage: CaseStudyImage;
    fieldImages: CaseStudyImage[];
  };
  digital: {
    heading: string;
    body: string;
    image: CaseStudyImage;
  };
  collaboration: { heading: string; body: string };
}

export interface BonsaiBloomsCaseStudyContent {
  heroImage: CaseStudyImage;
  specs: { label: string; value: string }[];
  logoStory: {
    paragraphs: string[];
    images: CaseStudyImage[];
  };
  typePalette: {
    heading: string;
    body: string;
    images: CaseStudyImage[];
    colors: {
      name: string;
      hex: string;
      meta: string;
      share: number;
      label: string;
      darkText?: boolean;
    }[];
  };
  receptionImage: CaseStudyImage;
  graphicElements: {
    heading: string;
    body: string;
    images: CaseStudyImage[];
  };
  collateral: {
    heading: string;
    body: string;
    topImages: CaseStudyImage[];
    bottomImages: CaseStudyImage[];
  };
  challenge: { heading: string; body: string };
  solution: {
    heading: string;
    body: string;
    uniformImage: CaseStudyImage;
    bagImages: CaseStudyImage[];
  };
  applications: {
    heading: string;
    body: string;
    classroomImage: CaseStudyImage;
    campusImages: CaseStudyImage[];
  };
  everyday: {
    heading: string;
    body: string;
    image: CaseStudyImage;
  };
  collaboration: { heading: string; body: string };
}

export interface AoneSalesCaseStudyContent {
  heroImage: CaseStudyImage;
  specs: { label: string; value: string }[];
  idea: { heading: string; body: string };
  logoAnatomy: {
    image: CaseStudyImage;
    parts: { number: string; tag: string; title: string; detail: string }[];
    variants: CaseStudyImage[];
  };
  typePalette: {
    heading: string;
    body: string;
    images: CaseStudyImage[];
    colors: {
      name: string;
      hex: string;
      meta: string;
      share: number;
      label: string;
      darkText?: boolean;
    }[];
  };
  flowGraphic: {
    heading: string;
    body: string;
    image: CaseStudyImage;
  };
  touchpoints: {
    heading: string;
    stops: {
      id: string;
      time: string;
      title: string;
      body: string;
      wideImage?: CaseStudyImage;
      gridImages: CaseStudyImage[];
    }[];
  };
  counts: { value: string; label: string }[];
  collaboration: { heading: string; body: string };
}

export interface MoleculeCaseStudyContent {
  heroImage: MoleculeImage;
  specs: { label: string; value: string }[];
  logoStory: { heading: string; paragraphs: string[]; images: MoleculeImage[] };
  bigIdea: {
    heading: string;
    body: string;
    principles: { symbol: string; number: string; name: string; detail: string }[];
  };
  typePalette: {
    heading: string;
    body: string;
    image: MoleculeImage;
    interiorImage: MoleculeImage;
    colors: { name: string; hex: string; share: number; label: string; darkText?: boolean }[];
  };
  graphicSystem: { heading: string; body: string; image: MoleculeImage };
  collateral: {
    heading: string;
    body: string;
    primaryImage: MoleculeImage;
    stackedImages: MoleculeImage[];
    bottomImages: MoleculeImage[];
  };
  challenge: { heading: string; body: string };
  solution: {
    heading: string;
    body: string;
    periodicImage: MoleculeImage;
    manualImage: MoleculeImage;
    naming: { label: string; value: string }[];
  };
  photography: { heading: string; body: string; images: MoleculeImage[] };
  applications: { heading: string; body: string; image: MoleculeImage };
  social: { heading: string; body: string; image: MoleculeImage };
  collaboration: { heading: string; body: string };
}

export interface CaseStudyPillar {
  title: string;
  summary: string;
  details: string[];
}

export interface CaseStudyDetails {
  clientType: string;
  timeline: string;
  deliverables: string[];
  challenge: string;
  solution: string;
  pillars: {
    strategy?: CaseStudyPillar;
    identity?: CaseStudyPillar;
    packaging?: CaseStudyPillar;
    communications?: CaseStudyPillar;
    applications?: CaseStudyPillar;
  };
}

export interface Project {
  id: string;
  name: string;
  year: string;
  category: string;
  discipline?: string;
  summary: string;
  image?: string;
  placeholder: boolean;
  preview: { alt: string; mark?: MarkId };
  href?: string;
  comingSoon?: boolean;
  theme?: {
    bg: string;
    text: string;
    accent: string;
  };
  caseStudy?: CaseStudyDetails;
}

export interface Service {
  id: string;
  title: string;
  fact: string;
  description: string;
}

export interface ProcessStage {
  id: string;
  name: string;
  shortName?: string;
  line: string;
  gives: string;
  index?: string;
  phase?: string;
  description?: string;
  timeline?: string;
  deliverablesBox?: string;
  deliverables?: string[];
  duration?: string;
  output?: string;
}

export interface AboutStat {
  number: string;
  label: string;
  subline?: string;
}

export interface AboutContent {
  heading: string;
  tag: string;
  name: string;
  rolesLabel: string;
  roles: string[];
  story: string[];
  statsLeft: AboutStat[];
  statsRight: AboutStat[];
  role: string;
  location: string;
  lead: string;
  bio: { text: string; placeholder?: boolean };
  portrait: { src: string; alt: string; placeholder?: boolean };
}

export interface SocialLink {
  id: 'instagram' | 'youtube' | 'x' | 'linkedin' | string;
  label: string;
  handle: string;
  href: string;
}

export interface PhoneContact {
  display: string;
  value: string;
  whatsapp: string;
  placeholder?: boolean;
}

export interface ContactRoute {
  id: 'email' | 'whatsapp' | 'phone' | 'instagram' | 'youtube' | 'x' | 'linkedin' | 'location' | 'availability' | string;
  label: string;
  value: string;
  href?: string;
  placeholder?: boolean;
}

export interface ClosingCTA {
  tag: string;
  headline: string;
  body: string;
  button: string;
  bookingUrl?: string;
  href?: string;
}

export interface PreloaderQuote {
  id: string;
  index: string;
  pillar: string;
  quote: string;
  note: string;
}

export interface PreloaderConfig {
  kicker: string;
  placeholder: boolean;
  placeholderLabel: string;
  skipLabel: string;
  footerLeft?: string;
  footerRight?: string;
  quotes: PreloaderQuote[];
}

export interface IntroPoint {
  kicker: string;
  statement: string;
}

export interface IntroContent {
  label: string;
  sublabel?: string;
  heading: string;
  points: IntroPoint[];
  lead?: string;
  body?: string;
}

export interface ShowreelContent {
  tag: string;
  headline: string;
  statement: string;
  title: string;
  youtubeId: string;
  caption: string;
}

