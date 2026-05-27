export type ArtworkStatus = 'available' | 'sold' | 'inquire';
export type ArtworkCategory = 'print' | 'original' | 'convention' | 'sketch';

export interface Artwork {
  id: string;
  title: string;
  medium: string;
  dimensions: string;
  year: number;
  category: ArtworkCategory;
  edition: string;
  price: number;
  status: ArtworkStatus;
  tag: string;
  placeholder: string;
  aspect: string;
  description: string;
  notes: string;
  imageSrc?: string;    // set when real art is available: 'images/splash-01.jpg'
  squareUrl?: string;   // Square payment link URL, set when Square is configured
}

export interface Convention {
  id: string;
  name: string;
  short: string;
  dates: string;
  city: string;
  booth: string;
  hall: string;
  status: 'confirmed' | 'pending';
  exclusive: string;
  note: string;
}

export interface CommissionType {
  id: string;
  label: string;
  price: string;
  turn: string;
  desc: string;
}

export interface CartItem extends Artwork {
  qty: number;
}

export type Page = 'home' | 'shop' | 'detail' | 'about' | 'conventions' | 'contact';

export type NavigateFn = (page: Page, arg?: string | null) => void;
