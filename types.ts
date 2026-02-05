export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'UI Kit' | 'Template' | 'Icon Set' | 'Course' | 'Software';
  image: string;
  rating: number;
  features: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum SortOption {
  NEWEST = 'NEWEST',
  PRICE_LOW = 'PRICE_LOW',
  PRICE_HIGH = 'PRICE_HIGH',
  POPULAR = 'POPULAR'
}

export interface SiteContent {
  heroTitle: string;
  heroSubtitle: string;
  heroButtonText: string;
  aboutMissionTitle: string;
  aboutMissionText: string;
}
