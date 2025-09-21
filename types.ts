// types.ts

export interface HeaderData {
  logoUrl: string;
  title: string;
  subtitle: string;
  ctaButton: {
    text: string;
    link: string;
  };
}

export interface ProductData {
  imageUrl: string;
  name: string;
  description: string;
  price: string;
  features: string[];
  ctaButton: {
    text: string;
    link: string;
  };
}

export interface Testimonial {
  author: string;
  text: string;
  imageUrl: string;
}

export interface SocialLinks {
  whatsapp: string;
  instagram: string;
  facebook: string;
  email: string;
}

export interface StylingData {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  textColor: string;
  fontFamily: string;
}

export interface PageData {
  header: HeaderData;
  product: ProductData;
  testimonials: Testimonial[];
  social: SocialLinks;
  styling: StylingData;
}
