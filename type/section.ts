// Shapes of everything in data/data.json. data/index.ts assigns the JSON to SiteData, so `tsc` fails if the two drift apart.

export interface Link { label: string; url: string }
export interface Heading { eyebrow: string; title: string }
export interface TitledText { title: string; description: string }
export interface Figure { value: string; label: string }
export interface TextSection { heading: string; text: string }
export interface Photo { image: string; alt: string }

export interface MetaData { title: string; description?: string }
export interface BannerData {
  eyebrow: string;
  title: string;
  intro?: string;
  image: string;
  breadcrumbs: { label: string; url?: string }[];
}

export interface MenuLink { label: string; description: string; url: string; icon: string }
export interface NavItem {
  label: string;
  url?: string;
  dropdown?: MenuLink[];
  columns?: { heading: string; items: MenuLink[] }[];
  feature?: { title: string; image: string };
}
export interface HeaderData { brand: string; ctaText: string; ctaUrl: string; navigation: NavItem[] }
export interface FooterData {
  brand: string;
  tagline: string;
  columns: { title: string; links: Link[] }[];
  social: { icon: string; url: string }[];
  copyright: string;
  legalLinks: Link[];
  PoweredBy:{ 
    label: string; 
    url: string ;
  }
}
export interface NotFoundData { code: string; title: string; description: string; buttonText: string; buttonUrl: string; secondButton: Link; linksTitle: string; links: Link[] }
export interface Member { slug: string; name: string; role: string; experience: string; bio: string; focus: string[]; image: string; linkedin: string }

export interface Service {
  slug: string;
  title: string;
  short: string;
  image: string;
  intro: string;
  features: TitledText[];
  stats: Figure[];
}
export interface Industry {
  slug: string;
  name: string;
  heading: string;
  clients: string;
  image: string;
  intro: string;
  risks: string[];
  showOnHome: boolean;
}
export interface CaseStudy {
  slug: string;
  tag: string;
  title: string;
  sub: string;
  image: string;
  challenge: string;
  action: string;
  results: Figure[];
}
export interface Post {
  slug: string;
  tag: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  time: string;
  read: string;
  body: TextSection[];
}
export interface FaqItem { question: string; answer: string }

export interface CtaData { titleLines: string[]; description: string; image: string; primaryButton: Link; secondaryButton: Link }
export interface MarqueeData { label: string; items: string[] }
export interface AboutData {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  secondImage: string;
  secondImageAlt: string;
  badge: Figure;
  facts: Figure[];
  button: Link;
}
export interface StatsData { title: string; image: string; items: Figure[] }
export interface WhyUsData {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  status: string;
  highlight: Figure;
  reasons: TitledText[];
}
export interface PlatformData { eyebrow: string; titleLines: string[]; image: string; imageAlt: string; alerts: TitledText[] }
export interface GalleryData {
  eyebrow: string;
  titleLines: string[];
  button: Link;
  main: Photo;
  wide: Photo;
  small: Photo;
  location: string;
  stat: Figure;
}
export interface TestimonialsData {
  eyebrow: string;
  titleLines: string[];
  items: { quote: string; name: string; role: string; image: string }[];
}
export interface FaqData {
  eyebrow: string;
  titleLines: string[];
  description: string;
  image: string;
  button: Link;
  cardTitle: string;
  cardText: string;
}
export interface Field { label: string; placeholder: string }
export interface LeadFormData {
  fields: { name: Field; email: Field; company: Field; size: { label: string; options: string[] }; message: Field };
  success: string;
}

export interface HeroData {
  badge: string;
  titleLines: string[];
  description: string;
  image: string;
  imageAlt: string;
  counter: { label: string; value: string; bars: number[] };
}
export type ListingHeading = Heading & { button: Link };
export interface SimplePage { metadata: MetaData; banner: BannerData }
export interface FormCopy { subject: string; submit: string }

export interface PagesData {
  home: { hero: HeroData; services: ListingHeading; industries: Heading; work: ListingHeading; insights: ListingHeading };
  about: SimplePage & { values: Heading & { items: TitledText[] } };
  team: SimplePage & { teams: Heading & { items: { code: string; name: string; description: string }[] }; members: Heading & { items: Member[] } };
  teamDetail: { parent: Link; image: string; focusTitle: string; experienceLabel: string; more: Heading };
  missionVision: SimplePage & {
    statements: { items: (Heading & { description: string; image: string; points: string[] })[] };
    goals: Heading & { items: (TitledText & { year: string })[] };
  };
  awards: SimplePage & { awards: Heading & { note: string; items: (TitledText & { year: string; by: string })[] } };
  partners: SimplePage & {
    partners: Heading & { note: string; items: { code: string; name: string; type: string; description: string }[] };
    become: Heading & { button: Link; items: TitledText[] };
  };
  whyChoose: SimplePage & { compare: Heading & { us: string; them: string; rows: { point: string; us: string; them: string }[] } };
  careers: SimplePage & {
    benefits: Heading & { items: TitledText[] };
    roles: Heading & { subjectPrefix: string; items: { title: string; details: string }[] };
  };
  certifications: SimplePage & {
    badges: Heading & { items: { name: string; scope: string; description: string }[]; noteLabel: string; note: string };
  };
  services: SimplePage;
  serviceDetail: { eyebrow: string; parent: Link; button: Link; overview: Heading; features: Heading; more: Heading };
  industries: SimplePage & { button: Link };
  work: SimplePage;
  workDetail: { parent: Link; challengeTitle: string; actionTitle: string; more: Heading };
  gallery: SimplePage & { imageAlt: string; images: string[] };
  insights: SimplePage;
  insightDetail: { parent: Link; more: Heading };
  contact: SimplePage & { info: { label: string; value: string }[]; form: FormCopy; map: Heading & { src: string; label: string; url: string } };
  audit: SimplePage & {
    checks: Heading & { items: string[] };
    form: FormCopy;
    steps: Heading & { items: TitledText[] };
  };
  pricing: SimplePage & {
    button: Link;
    plans: { name: string; audience: string; price: string; featured: boolean; features: string[] }[];
  };
  help: SimplePage & { status: Heading & { state: string; systems: string[]; note: string } };
  privacy: SimplePage & { content: TextSection[] };
  terms: SimplePage & { content: TextSection[] };
}

export interface SiteData {
  common: {
    metadata: { title: string; titleTemplate: string; description: string };
    contactEmail: string;
    header: HeaderData;
    footer: FooterData;
    notFound: NotFoundData;
  };
  collections: { services: Service[]; industries: Industry[]; caseStudies: CaseStudy[]; posts: Post[]; faqs: FaqItem[] };
  sections: {
    cta: CtaData;
    marquee: MarqueeData;
    about: AboutData;
    stats: StatsData;
    whyUs: WhyUsData;
    platform: PlatformData;
    gallery: GalleryData;
    testimonials: TestimonialsData;
    faq: FaqData;
    responseTile: Figure;
    leadForm: LeadFormData;
  };
  pages: PagesData;
}
