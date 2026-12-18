export interface Product {
  id: string;
  name: string;
  brand: 'Asian Paints' | 'Berger' | 'Jotun' | 'Nippon' | 'Wembley' | 'Esdee' | 'Birla White' | 'Dr. Fixit';
  category: 'interior' | 'exterior' | 'waterproofing' | 'wood' | 'tools' | 'texture';
  tagline: string;
  description: string;
  sheen: 'High Gloss' | 'Soft Sheen' | 'Matte' | 'Eggshell' | 'Metallic' | 'Satin';
  washability: 'Low' | 'Medium' | 'High' | 'Best in Class';
  warranty: string;
  pricePerLiter: number;
  sizes: string[];
  features: string[];
  image: string;
  fallbackImage: string;
  badge?: string;
}

export interface PaintShade {
  id: string;
  code: string;
  name: string;
  hex: string;
  category: 'Warm' | 'Cool' | 'Pastel' | 'Vibrant' | 'Neutral' | 'Dark & Moody';
  family: 'Reds & Pinks' | 'Blues & Teals' | 'Greens' | 'Yellows & Ochres' | 'Purples' | 'Whites & Off-Whites';
  brand: string;
}

export interface Testimonial {
  id: string;
  author: string;
  location: string;
  rating: number;
  quote: string;
  date: string;
  avatar?: string;
  serviceUsed: string;
}

export interface VideoTestimonial {
  id: string;
  title: string;
  videoSrc: string;
  poster?: string;
  clientName: string;
  project: string;
  duration: string;
}

export interface TextureItem {
  id: string;
  title: string;
  category: 'texture' | 'wallpaper';
  subtitle: string;
  imageUrl: string;
  fallbackUrl: string;
  materialType: string;
  idealFor: string;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
  selectedShade?: PaintShade;
}
