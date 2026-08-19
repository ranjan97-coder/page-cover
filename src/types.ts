export type PhoneBrand = 'Apple' | 'Samsung' | 'Google' | 'OnePlus' | 'Nothing' | 'Xiaomi';

export interface PhoneModel {
  id: string;
  brand: PhoneBrand;
  name: string;
  releaseYear: number;
  dimensions: string; // e.g. "6.9 inch"
  cameraType: 'iphone-pro' | 'iphone-base' | 'samsung-ultra' | 'samsung-base' | 'pixel-bar' | 'oneplus-circle' | 'nothing-glyph';
  colors: string[];
  basePrice: number;
  imageThumbnail: string;
  description: string;
}

export type CaseFinishId = 
  | 'tough-magsafe' 
  | 'slim-snap' 
  | 'frosted-matte' 
  | 'clear-armor' 
  | 'vegan-leather' 
  | 'carbon-fiber'
  | 'holographic' 
  | 'biodegradable'
  | 'glitter-sparkle';

export interface CaseFinish {
  id: CaseFinishId;
  name: string;
  tagline: string;
  description: string;
  protectionLevel: 'Medium (6ft drop)' | 'High (10ft drop)' | 'Military Grade (15ft drop)' | 'Ultra Slim (4ft drop)';
  hasMagsafe: boolean;
  priceAddon: number;
  texturePattern?: string;
  badge?: string;
  specs: string[];
}

export interface CustomSticker {
  id: string;
  url?: string;
  emoji?: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  size: number; // in pixels
  rotation: number; // degrees
}

export interface CustomText {
  id: string;
  text: string;
  fontFamily: string;
  fontSize: number;
  color: string;
  x: number; // percentage
  y: number; // percentage
  rotation: number;
  letterSpacing: number;
  style: 'normal' | 'curved' | 'glow' | 'outline' | 'gold-foil';
}

export interface CaseDesign {
  id: string;
  title: string;
  modelId: string;
  finishId: CaseFinishId;
  backgroundColor: string;
  gradientSecondaryColor?: string;
  gradientAngle?: number;
  backgroundPattern?: string;
  artworkUrl?: string;
  artworkScale: number; // 0.5 to 3.0
  artworkPosition: { x: number; y: number }; // percentage offset (-100 to 100)
  artworkRotation?: number; // degrees 0-360
  artworkFit?: 'cover' | 'contain' | 'fill';
  artworkFlipH?: boolean;
  artworkFlipV?: boolean;
  artworkBrightness?: number; // 50 to 150% (default 100)
  artworkContrast?: number; // 50 to 150% (default 100)
  artworkOpacity?: number; // 0.1 to 1.0 (default 1)
  artworkBlur?: number; // 0 to 10px (default 0)
  artworkFilter: 'none' | 'vintage' | 'vibrant' | 'bw' | 'cyberpunk' | 'warm';
  customTexts: CustomText[];
  stickers: CustomSticker[];
  showMagsafeRing: boolean;
  magsafeRingColor: string;
  createdAt: string;
  basePrice: number;
  isAiGenerated?: boolean;
}

export interface PreMadeCover {
  id: string;
  title: string;
  category: 'Trending' | 'Anime & Manga' | 'Cyberpunk' | 'Botanical & Nature' | 'Minimalist Art' | 'Marble & Luxury' | 'Streetwear' | 'Retro Waves';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  accentColor: string;
  tags: string[];
  supportedBrands: PhoneBrand[];
  defaultModelId: string;
  defaultFinishId: CaseFinishId;
  isBestSeller?: boolean;
  isNew?: boolean;
}

export interface CartItem {
  id: string;
  design: CaseDesign;
  model: PhoneModel;
  finish: CaseFinish;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  giftPackaging: boolean;
  notes?: string;
  timestamp: string;
}

export type OrderStatus = 
  | 'order_placed'
  | 'design_verified'
  | 'uv_printing'
  | 'quality_checked'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered';

export interface OrderStatusUpdate {
  status: OrderStatus;
  title: string;
  description: string;
  timestamp: string;
  completed: boolean;
  current?: boolean;
}

export interface Order {
  id: string;
  trackingNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
  status: OrderStatus;
  carrier: string;
  estimatedDeliveryDate: string;
  createdAt: string;
  timeline: OrderStatusUpdate[];
  paymentMethod: 'upi' | 'phonepe' | 'paytm' | 'gpay' | 'credit_card' | 'apple_pay' | 'google_pay' | 'cod';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  rewardPoints: number;
  addresses: Array<{
    id: string;
    label: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    isDefault: boolean;
  }>;
}
