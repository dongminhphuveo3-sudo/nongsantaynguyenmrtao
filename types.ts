
export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  description: string;
  origin: string;
  image: string;
  featured?: boolean;
}

export interface InquiryData {
  name: string;
  phone: string;
  email: string;
  product?: string;
  message: string;
}

export enum Page {
  HOME = 'home',
  PRODUCTS = 'products',
  ABOUT = 'about',
  CONTACT = 'contact',
}