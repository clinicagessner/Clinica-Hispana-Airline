export interface Service {
  id: string;
  slug: string;
  title: string;
  titleEn?: string;
  /** Título solo para Google (<title>), si debe ser distinto del H1. */
  metaTitle?: string;
  metaTitleEn?: string;
  shortTitle: string;
  description: string;
  descriptionEn?: string;
  longDescription: string;
  longDescriptionEn?: string;
  icon: string;
  image: string;
  category: 'medicina-general' | 'salud-mujer' | 'examenes' | 'laboratorio' | 'tratamientos';
  keywords: string[];
  keywordsEn?: string[];
  features: string[];
  featuresEn?: string[];
  faqs?: { question: string; answer: string }[];
  faqsEn?: { question: string; answer: string }[];
  highlighted?: boolean;
  order: number;
  /** Fecha de la última reescritura de este servicio; alimenta el `lastmod`. */
  dateModified?: string;
}

export interface Promotion {
  slug: string;
  title: string;
  titleEn: string;
  price: string | null;
  blurb: string;
  blurbEn: string;
  includes: string[];
  includesEn: string[];
  image: string;
  alt: string;
  altEn: string;
  highlighted?: boolean;
  order: number;
  /** Último día de la promo (AAAA-MM-DD, hora de Houston). Pasado ese día deja de mostrarse en el próximo build. */
  validUntil?: string;
  /** Texto con el que se abre el WhatsApp de la clínica (botón del diálogo). */
  whatsappText?: string;
}

export interface ContactInfo {
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  phoneFormatted: string;
  whatsapp: string;
  email: string;
  hours: string;
  hoursWeekday: string;
  hoursWeekend: string;
  googleMapsUrl: string;
  googleMapsEmbed: string;
  googleReviewUrl: string;
  placeId: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface GoogleReview {
  author_name: string;
  rating: number;
  text: string;
  time: number;
  relative_time_description: string;
  profile_photo_url: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  titleEn?: string;
  description: string;
  descriptionEn?: string;
  /** Título para `<title>` cuando el del post no cabe en 60 caracteres. */
  metaTitle?: string;
  /** Descripción para `<meta name="description">` cuando la del post pasa de 155. */
  metaDescription?: string;
  /** Slugs de servicios que el post enlaza al final. Alimenta el enlazado interno. */
  relatedServices?: string[];
  date: string;
  dateModified?: string;
  author: string;
  image?: string;
  featured?: boolean;
  content: string;
  contentEn?: string;
  category?: string;
  categoryEn?: string;
  readTime?: number;
  keywords?: string[];
  keywordsEn?: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  twitter?: string;
  x?: string;
  linkedin?: string;
  youtube?: string;
  tiktok?: string;
  yelp?: string;
  pinterest?: string;
  nextdoor?: string;
  google?: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  baseUrl: string;
  locale: string;
  logoUrl: string;
}

export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface TestimonialData {
  reviews: GoogleReview[];
  averageRating: number;
  totalReviews: number;
}
