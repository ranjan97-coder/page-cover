import { PhoneModel, PhoneBrand } from '../types';

export const PHONE_MODELS: PhoneModel[] = [
  // Apple
  {
    id: 'iphone-16-pro-max',
    brand: 'Apple',
    name: 'iPhone 16 Pro Max',
    releaseYear: 2024,
    dimensions: '6.9" Super Retina XDR',
    cameraType: 'iphone-pro',
    colors: ['#393836', '#E3E4E5', '#989793', '#B8A495'],
    basePrice: 899,
    imageThumbnail: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&auto=format&fit=crop&q=80',
    description: 'Flagship titanium build with large triple camera module & Action Button cutout.'
  },
  {
    id: 'iphone-16-pro',
    brand: 'Apple',
    name: 'iPhone 16 Pro',
    releaseYear: 2024,
    dimensions: '6.3" Super Retina XDR',
    cameraType: 'iphone-pro',
    colors: ['#393836', '#E3E4E5', '#989793', '#B8A495'],
    basePrice: 849,
    imageThumbnail: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&auto=format&fit=crop&q=80',
    description: 'Compact titanium powerhouse with precision triple lens bevel.'
  },
  {
    id: 'iphone-16',
    brand: 'Apple',
    name: 'iPhone 16',
    releaseYear: 2024,
    dimensions: '6.1" OLED Display',
    cameraType: 'iphone-base',
    colors: ['#282A2E', '#DDE6ED', '#F0B8B8', '#BDE0FE', '#C9E4DE'],
    basePrice: 799,
    imageThumbnail: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&auto=format&fit=crop&q=80',
    description: 'Vertical pill dual-camera aesthetic with vibrant backplate styling.'
  },
  {
    id: 'iphone-16-plus',
    brand: 'Apple',
    name: 'iPhone 16 Plus',
    releaseYear: 2024,
    dimensions: '6.7" OLED Display',
    cameraType: 'iphone-base',
    colors: ['#282A2E', '#DDE6ED', '#F0B8B8', '#BDE0FE', '#C9E4DE'],
    basePrice: 829,
    imageThumbnail: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&auto=format&fit=crop&q=80',
    description: 'Generous 6.7-inch display profile with modern dual-lens alignment.'
  },
  {
    id: 'iphone-15-pro-max',
    brand: 'Apple',
    name: 'iPhone 15 Pro Max',
    releaseYear: 2023,
    dimensions: '6.7" Titanium Body',
    cameraType: 'iphone-pro',
    colors: ['#202124', '#8A8D8F', '#3B444B', '#ECEAE4'],
    basePrice: 849,
    imageThumbnail: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&auto=format&fit=crop&q=80',
    description: 'Natural Titanium contour with high-relief camera island.'
  },
  {
    id: 'iphone-15',
    brand: 'Apple',
    name: 'iPhone 15 / 15 Plus',
    releaseYear: 2023,
    dimensions: '6.1" / 6.7" Ceramic Shield',
    cameraType: 'iphone-base',
    colors: ['#1C1D1F', '#F4D35E', '#A0CED9', '#FDE2E4', '#D8F3DC'],
    basePrice: 749,
    imageThumbnail: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&auto=format&fit=crop&q=80',
    description: 'Diagonal dual-camera arrangement with contoured matte edge grip.'
  },

  // Samsung
  {
    id: 'samsung-s25-ultra',
    brand: 'Samsung',
    name: 'Galaxy S25 Ultra',
    releaseYear: 2025,
    dimensions: '6.8" Dynamic AMOLED 2X',
    cameraType: 'samsung-ultra',
    colors: ['#1F2421', '#9EA9A1', '#495159', '#D3D3D3'],
    basePrice: 899,
    imageThumbnail: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&auto=format&fit=crop&q=80',
    description: 'Architectural sharp corners, S-Pen silo port & individual floating quad-lens rings.'
  },
  {
    id: 'samsung-s25-plus',
    brand: 'Samsung',
    name: 'Galaxy S25 / S25+',
    releaseYear: 2025,
    dimensions: '6.2" / 6.7" AMOLED',
    cameraType: 'samsung-base',
    colors: ['#1C1E24', '#C5D0E6', '#EAD94C', '#A3C4BC'],
    basePrice: 849,
    imageThumbnail: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&auto=format&fit=crop&q=80',
    description: 'Clean linear triple-lens column with curved ergonomic corner radius.'
  },
  {
    id: 'samsung-s24-ultra',
    brand: 'Samsung',
    name: 'Galaxy S24 Ultra',
    releaseYear: 2024,
    dimensions: '6.8" Flat Titanium Screen',
    cameraType: 'samsung-ultra',
    colors: ['#3A3B3C', '#E2DCD2', '#5A5661', '#CAB99E'],
    basePrice: 849,
    imageThumbnail: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&auto=format&fit=crop&q=80',
    description: 'Boxy industrial profile with independent circular camera cuts.'
  },
  {
    id: 'samsung-s24',
    brand: 'Samsung',
    name: 'Galaxy S24',
    releaseYear: 2024,
    dimensions: '6.2" FHD+ Display',
    cameraType: 'samsung-base',
    colors: ['#232528', '#8B8C90', '#F1E3D3', '#9EB3C2'],
    basePrice: 749,
    imageThumbnail: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&auto=format&fit=crop&q=80',
    description: 'Compact daily form factor with seamless edge bumper.'
  },

  // Google Pixel
  {
    id: 'pixel-9-pro-xl',
    brand: 'Google',
    name: 'Pixel 9 Pro XL',
    releaseYear: 2024,
    dimensions: '6.8" Super Actua Display',
    cameraType: 'pixel-bar',
    colors: ['#1B1C1D', '#E2E3DD', '#A4B0A0', '#DFCAD5'],
    basePrice: 899,
    imageThumbnail: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=80',
    description: 'Iconic pill-shaped camera visor with elevated edge shielding.'
  },
  {
    id: 'pixel-9-pro',
    brand: 'Google',
    name: 'Pixel 9 Pro / Pixel 9',
    releaseYear: 2024,
    dimensions: '6.3" Actua Display',
    cameraType: 'pixel-bar',
    colors: ['#1B1C1D', '#E2E3DD', '#A4B0A0', '#F28F3B'],
    basePrice: 849,
    imageThumbnail: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=80',
    description: 'Modern rounded camera bar with premium matte glass finish.'
  },
  {
    id: 'pixel-8-pro',
    brand: 'Google',
    name: 'Pixel 8 Pro',
    releaseYear: 2023,
    dimensions: '6.7" OLED Screen',
    cameraType: 'pixel-bar',
    colors: ['#1E1F22', '#69A3DC', '#DDD4C4'],
    basePrice: 749,
    imageThumbnail: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=80',
    description: 'Full-width metal camera visor framing triple optical sensors.'
  },

  // OnePlus
  {
    id: 'oneplus-13',
    brand: 'OnePlus',
    name: 'OnePlus 13',
    releaseYear: 2024,
    dimensions: '6.82" 2K 120Hz AMOLED',
    cameraType: 'oneplus-circle',
    colors: ['#1A1A1A', '#3C5233', '#466060'],
    basePrice: 849,
    imageThumbnail: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500&auto=format&fit=crop&q=80',
    description: 'Signature circular Hasselblad camera dial with smooth offset curve.'
  },
  {
    id: 'oneplus-12',
    brand: 'OnePlus',
    name: 'OnePlus 12',
    releaseYear: 2024,
    dimensions: '6.82" ProXDR Display',
    cameraType: 'oneplus-circle',
    colors: ['#222325', '#2E5042', '#EFEFEF'],
    basePrice: 799,
    imageThumbnail: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500&auto=format&fit=crop&q=80',
    description: 'Watch-inspired circular chronometer camera module.'
  },

  // Nothing
  {
    id: 'nothing-phone-2',
    brand: 'Nothing',
    name: 'Nothing Phone (2)',
    releaseYear: 2023,
    dimensions: '6.7" Flexible LTPO OLED',
    cameraType: 'nothing-glyph',
    colors: ['#1F1F1F', '#FFFFFF'],
    basePrice: 799,
    imageThumbnail: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&auto=format&fit=crop&q=80',
    description: 'Dual vertical camera cutout tailored for transparent glyph light aesthetic.'
  },

  // Xiaomi
  {
    id: 'xiaomi-14-ultra',
    brand: 'Xiaomi',
    name: 'Xiaomi 14 Ultra',
    releaseYear: 2024,
    dimensions: '6.73" WQHD+ AMOLED',
    cameraType: 'oneplus-circle',
    colors: ['#1C1C1E', '#EAEAEA', '#305A88'],
    basePrice: 899,
    imageThumbnail: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&auto=format&fit=crop&q=80',
    description: 'Centered large circular Leica camera halo with textured grip rim.'
  }
];

export const BRAND_LIST: PhoneBrand[] = ['Apple', 'Samsung', 'Google', 'OnePlus', 'Nothing', 'Xiaomi'];
