import { UserProfile, CaseDesign, Order, CartItem } from '../types';
import { PHONE_MODELS } from './phoneModels';
import { CASE_FINISHES } from './caseFinishes';

export const getUserStorageKey = (user: UserProfile | null): string => {
  if (!user) return 'hmw_guest';
  if (user.email && user.email.trim()) {
    return `hmw_user_${user.email.toLowerCase().trim().replace(/[^a-z0-9]/g, '_')}`;
  }
  return `hmw_user_${user.id.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;
};

// Preset data for Alex Morgan (Demo VIP)
const ALEX_DESIGNS: CaseDesign[] = [
  {
    id: 'saved-alex-1',
    title: 'Cyber Ronin Neo Tokyo',
    modelId: 'iphone-16-pro-max',
    finishId: 'tough-magsafe',
    backgroundColor: '#0f172a',
    gradientSecondaryColor: '#e11d48',
    gradientAngle: 140,
    artworkUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80',
    artworkScale: 1.0,
    artworkPosition: { x: 0, y: 0 },
    artworkFilter: 'vibrant',
    customTexts: [
      {
        id: 'txt-1',
        text: 'NEO • 2026',
        fontFamily: 'Inter, sans-serif',
        fontSize: 20,
        color: '#FFFFFF',
        x: 50,
        y: 80,
        rotation: 0,
        letterSpacing: 4,
        style: 'glow'
      }
    ],
    stickers: [
      {
        id: 'st-1',
        emoji: '🔥',
        x: 50,
        y: 65,
        size: 36,
        rotation: 0
      }
    ],
    showMagsafeRing: true,
    magsafeRingColor: '#FFFFFF',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    basePrice: 899
  },
  {
    id: 'saved-alex-2',
    title: 'Emerald Gold Vein Marble',
    modelId: 'samsung-s25-ultra',
    finishId: 'vegan-leather',
    backgroundColor: '#064e3b',
    gradientSecondaryColor: '#059669',
    gradientAngle: 120,
    artworkUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&auto=format&fit=crop&q=80',
    artworkScale: 1.1,
    artworkPosition: { x: 0, y: 0 },
    artworkFilter: 'none',
    customTexts: [
      {
        id: 'txt-2',
        text: 'A • M',
        fontFamily: '"Playfair Display", Georgia, serif',
        fontSize: 28,
        color: '#FBBF24',
        x: 50,
        y: 75,
        rotation: 0,
        letterSpacing: 6,
        style: 'gold-foil'
      }
    ],
    stickers: [],
    showMagsafeRing: true,
    magsafeRingColor: '#FBBF24',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    basePrice: 899
  }
];

const ALEX_ORDERS: Order[] = [
  {
    id: 'ORD-982415',
    trackingNumber: 'HMW-748912-IN',
    customerName: 'Alex Morgan',
    customerEmail: 'alex.morgan@hmwpvtltd.com',
    customerPhone: '+91 98765 43210',
    shippingAddress: {
      street: '742 Evergreen Terrace',
      city: 'Springfield',
      state: 'OR',
      zipCode: '97477',
      country: 'India'
    },
    items: [
      {
        id: 'cart-alex-1',
        design: {
          id: 'des-alex-1',
          title: 'Cyber Ronin Neo Tokyo',
          modelId: 'iphone-16-pro-max',
          finishId: 'tough-magsafe',
          backgroundColor: '#090A0F',
          artworkUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80',
          artworkScale: 1.0,
          artworkPosition: { x: 0, y: 0 },
          artworkFilter: 'none',
          customTexts: [],
          stickers: [],
          showMagsafeRing: true,
          magsafeRingColor: '#FFFFFF',
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          basePrice: 899
        },
        model: PHONE_MODELS.find(m => m.id === 'iphone-16-pro-max') || PHONE_MODELS[0],
        finish: CASE_FINISHES.find(f => f.id === 'tough-magsafe') || CASE_FINISHES[0],
        quantity: 1,
        unitPrice: 999,
        totalPrice: 999,
        giftPackaging: true,
        timestamp: new Date(Date.now() - 86400000).toISOString()
      }
    ],
    subtotal: 999,
    discount: 150,
    shippingCost: 0,
    total: 849,
    status: 'uv_printing',
    carrier: 'FedEx Express Air',
    estimatedDeliveryDate: 'Fri, Aug 22',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    paymentMethod: 'credit_card',
    timeline: [
      {
        status: 'order_placed',
        title: 'Order Confirmed',
        description: 'Custom order received & queued for precision manufacturing.',
        timestamp: 'Yesterday 10:24 AM',
        completed: true
      },
      {
        status: 'design_verified',
        title: 'Proofing & Calibration',
        description: '1200 DPI vector color gamut rendering verified.',
        timestamp: 'Yesterday 02:15 PM',
        completed: true
      },
      {
        status: 'uv_printing',
        title: 'Precision UV Laser Printing',
        description: 'Japanese Mimaki direct-to-substrate coating actively curing.',
        timestamp: 'Today 08:30 AM',
        completed: true,
        current: true
      },
      {
        status: 'quality_checked',
        title: 'Drop & Alignment Inspection',
        description: 'MagSafe coil magnetic strength check and scratch-resistant topcoat bake.',
        timestamp: 'Pending',
        completed: false
      },
      {
        status: 'shipped',
        title: 'Carrier In Transit',
        description: 'Package scanned at automated sorting hub.',
        timestamp: 'Pending',
        completed: false
      },
      {
        status: 'delivered',
        title: 'Delivered',
        description: 'Safe arrival at recipient address.',
        timestamp: 'Pending',
        completed: false
      }
    ]
  }
];

// Preset data for Priya Sharma (Demo Pro)
const PRIYA_DESIGNS: CaseDesign[] = [
  {
    id: 'saved-priya-1',
    title: 'Hyper Cosmic Nebula & Stars',
    modelId: 'pixel-9-pro',
    finishId: 'holographic',
    backgroundColor: '#0c0a2a',
    gradientSecondaryColor: '#8b5cf6',
    gradientAngle: 135,
    artworkUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80',
    artworkScale: 1.05,
    artworkPosition: { x: 0, y: 0 },
    artworkFilter: 'vibrant',
    customTexts: [
      {
        id: 'txt-p1',
        text: 'PRIYA • S',
        fontFamily: 'Inter, sans-serif',
        fontSize: 22,
        color: '#E0E7FF',
        x: 50,
        y: 82,
        rotation: 0,
        letterSpacing: 5,
        style: 'glow'
      }
    ],
    stickers: [
      {
        id: 'st-p1',
        emoji: '✨',
        x: 50,
        y: 60,
        size: 32,
        rotation: 0
      }
    ],
    showMagsafeRing: true,
    magsafeRingColor: '#A78BFA',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    basePrice: 849
  },
  {
    id: 'saved-priya-2',
    title: 'Japanese Cherry Blossom Wave',
    modelId: 'iphone-16-pro',
    finishId: 'clear-armor',
    backgroundColor: '#18181b',
    gradientSecondaryColor: '#ec4899',
    gradientAngle: 90,
    artworkUrl: 'https://images.unsplash.com/photo-1528164344705-475426879c0d?w=800&auto=format&fit=crop&q=80',
    artworkScale: 1.0,
    artworkPosition: { x: 0, y: 0 },
    artworkFilter: 'none',
    customTexts: [],
    stickers: [
      {
        id: 'st-p2',
        emoji: '🌸',
        x: 50,
        y: 50,
        size: 40,
        rotation: 0
      }
    ],
    showMagsafeRing: false,
    magsafeRingColor: '#FFFFFF',
    createdAt: new Date(Date.now() - 86400000 * 6).toISOString(),
    basePrice: 849
  }
];

const PRIYA_ORDERS: Order[] = [
  {
    id: 'ORD-771923',
    trackingNumber: 'HMW-552914-IN',
    customerName: 'Priya Sharma',
    customerEmail: 'priya.sharma@hmwpvtltd.com',
    customerPhone: '+91 91234 56789',
    shippingAddress: {
      street: '100 Silicon Ave Suite 400',
      city: 'Bengaluru',
      state: 'KA',
      zipCode: '560001',
      country: 'India'
    },
    items: [
      {
        id: 'cart-priya-1',
        design: {
          id: 'des-priya-1',
          title: 'Hyper Cosmic Nebula & Stars',
          modelId: 'pixel-9-pro',
          finishId: 'holographic',
          backgroundColor: '#0c0a2a',
          artworkUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80',
          artworkScale: 1.0,
          artworkPosition: { x: 0, y: 0 },
          artworkFilter: 'none',
          customTexts: [],
          stickers: [],
          showMagsafeRing: true,
          magsafeRingColor: '#A78BFA',
          createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
          basePrice: 849
        },
        model: PHONE_MODELS.find(m => m.id === 'pixel-9-pro') || PHONE_MODELS[2],
        finish: CASE_FINISHES.find(f => f.id === 'holographic') || CASE_FINISHES[2],
        quantity: 1,
        unitPrice: 949,
        totalPrice: 949,
        giftPackaging: false,
        timestamp: new Date(Date.now() - 86400000 * 2).toISOString()
      }
    ],
    subtotal: 949,
    discount: 100,
    shippingCost: 0,
    total: 849,
    status: 'quality_checked',
    carrier: 'BlueDart Air Express',
    estimatedDeliveryDate: 'Sat, Aug 23',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    paymentMethod: 'upi',
    timeline: [
      {
        status: 'order_placed',
        title: 'Order Confirmed',
        description: 'Order received & queued.',
        timestamp: '2 Days Ago',
        completed: true
      },
      {
        status: 'design_verified',
        title: 'Proofing & Calibration',
        description: 'High-res color gamut verified.',
        timestamp: 'Yesterday 11:00 AM',
        completed: true
      },
      {
        status: 'uv_printing',
        title: 'UV Printing Completed',
        description: 'Dual glow substrate layer cured.',
        timestamp: 'Yesterday 04:00 PM',
        completed: true
      },
      {
        status: 'quality_checked',
        title: 'Quality & Drop Certified',
        description: 'Passed 15ft shock resistance and finish polish inspection.',
        timestamp: 'Today 09:15 AM',
        completed: true,
        current: true
      },
      {
        status: 'shipped',
        title: 'Ready for Courier Handover',
        description: 'Awaiting sorting hub scan.',
        timestamp: 'Pending',
        completed: false
      },
      {
        status: 'delivered',
        title: 'Delivered',
        description: 'Safe arrival at recipient address.',
        timestamp: 'Pending',
        completed: false
      }
    ]
  }
];

// Load user-specific Saved Designs
export const loadUserSavedDesigns = (user: UserProfile | null): CaseDesign[] => {
  const key = getUserStorageKey(user);
  const raw = localStorage.getItem(`hmw_saved_designs_${key}`);
  if (raw) {
    try { return JSON.parse(raw); } catch (e) {}
  }
  // Check preset defaults for known demo profiles
  if (user?.email?.toLowerCase().includes('alex.morgan')) {
    return ALEX_DESIGNS;
  }
  if (user?.email?.toLowerCase().includes('priya.sharma')) {
    return PRIYA_DESIGNS;
  }
  // All other individual accounts / guest start with an empty clean slate
  return [];
};

export const saveUserSavedDesigns = (user: UserProfile | null, designs: CaseDesign[]): void => {
  const key = getUserStorageKey(user);
  localStorage.setItem(`hmw_saved_designs_${key}`, JSON.stringify(designs));
};

// Load user-specific Orders
export const loadUserOrders = (user: UserProfile | null): Order[] => {
  const key = getUserStorageKey(user);
  const raw = localStorage.getItem(`hmw_orders_${key}`);
  if (raw) {
    try { return JSON.parse(raw); } catch (e) {}
  }
  // Check preset defaults for known demo profiles
  if (user?.email?.toLowerCase().includes('alex.morgan')) {
    return ALEX_ORDERS;
  }
  if (user?.email?.toLowerCase().includes('priya.sharma')) {
    return PRIYA_ORDERS;
  }
  // All other individual accounts / guest start with zero orders
  return [];
};

export const saveUserOrders = (user: UserProfile | null, orders: Order[]): void => {
  const key = getUserStorageKey(user);
  localStorage.setItem(`hmw_orders_${key}`, JSON.stringify(orders));
};

// Load user-specific Cart
export const loadUserCart = (user: UserProfile | null): CartItem[] => {
  const key = getUserStorageKey(user);
  const raw = localStorage.getItem(`hmw_cart_${key}`);
  if (raw) {
    try { return JSON.parse(raw); } catch (e) {}
  }
  return [];
};

export const saveUserCart = (user: UserProfile | null, cart: CartItem[]): void => {
  const key = getUserStorageKey(user);
  localStorage.setItem(`hmw_cart_${key}`, JSON.stringify(cart));
};
