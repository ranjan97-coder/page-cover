import { CaseFinish } from '../types';

export const CASE_FINISHES: CaseFinish[] = [
  {
    id: 'tough-magsafe',
    name: 'Tough MagSafe Armor',
    tagline: 'Ultimate Dual-Layer Shock Absorption & Strong Magnets',
    description: 'Constructed with an impact-absorbing TPU inner cushion encased in an ultra-hard polycarbonate shell. Built-in N52 neodymium magnet array for 15W high-speed MagSafe wireless charging and car mount locking.',
    protectionLevel: 'Military Grade (15ft drop)',
    hasMagsafe: true,
    priceAddon: 100,
    badge: 'BESTSELLER',
    specs: [
      '15ft (4.5m) Multi-angle Drop Certified (MIL-STD-810G)',
      'Built-in 38x N52 Neodymium MagSafe Magnets',
      '2.2mm Raised Camera Bevel & 1.5mm Screen Lip',
      'Anti-Scratch Deflection UV Coating'
    ]
  },
  {
    id: 'slim-snap',
    name: 'Slim Snap Gloss',
    tagline: 'Featherlight 1.2mm Profile with Ultra-Vibrant Shine',
    description: 'Precision molded single-layer polycarbonate engineered to feel as thin as holding the raw phone, finished with a high-gloss crystalline glaze that makes colors pop.',
    protectionLevel: 'Ultra Slim (4ft drop)',
    hasMagsafe: false,
    priceAddon: 0,
    specs: [
      'Ultra-thin 1.2mm profile',
      'Glossy photo-finish vibrancy',
      'Zero bulk, pocket-friendly',
      'Full port and speaker accessibility'
    ]
  },
  {
    id: 'frosted-matte',
    name: 'Frosted Matte Velvet',
    tagline: 'Silk-Touch Anti-Fingerprint & Anti-Glare Feel',
    description: 'Treated with micro-etched oleophobic particles. Repels skin oils, moisture, and greasy smudges while giving a soft, satin touch in the palm.',
    protectionLevel: 'High (10ft drop)',
    hasMagsafe: true,
    priceAddon: 80,
    badge: 'POPULAR',
    specs: [
      'Silk-touch soft matte grip',
      'Oleophobic zero-smudge shield',
      'Air-cushion corner dampers',
      'MagSafe compatible array'
    ]
  },
  {
    id: 'clear-armor',
    name: 'Crystal Clear Impact',
    tagline: '100% Optical Clarity with Anti-Yellowing Shield',
    description: 'Infused with Bayer anti-UV polymers that prevent unsightly yellowing from sunlight. Lets your phone original metallic hue show through your custom graphics.',
    protectionLevel: 'High (10ft drop)',
    hasMagsafe: true,
    priceAddon: 90,
    specs: [
      '180-day anti-yellowing resin guarantee',
      'Crystal-clear polycarbonate backplate',
      'Shock-absorbing TPU perimeter bumpers',
      'Ultra-strong integrated magnetic coil'
    ]
  },
  {
    id: 'vegan-leather',
    name: 'Heritage Vegan Leather',
    tagline: 'Hand-Finished Microfiber Grain with Metallic Accents',
    description: 'Eco-conscious faux pebbled leather with stitched edge aesthetics and anodized aluminum button caps for tactile, clicky responsiveness.',
    protectionLevel: 'High (10ft drop)',
    hasMagsafe: true,
    priceAddon: 120,
    badge: 'LUXURY',
    specs: [
      'Pebble-grain cruelty-free leather',
      'Anodized aluminum tactile button covers',
      'Soft microfiber interior scratch guard',
      'Seamless wireless charging support'
    ]
  },
  {
    id: 'carbon-fiber',
    name: 'Aero Carbon Fiber Weave',
    tagline: '3K Twill Weave Anisotropic Aerospace Shell',
    description: 'Ultra-lightweight aerospace-grade woven carbon fiber composite with an anisotropic optical glint and scratch-proof ceramic clear coat.',
    protectionLevel: 'Military Grade (15ft drop)',
    hasMagsafe: true,
    priceAddon: 140,
    badge: 'PERFORMANCE',
    specs: [
      'Genuine 3K twill weave carbon fiber',
      'Ultra-light 5x steel strength ratio',
      'Anisotropic angle light glint finish',
      'Integrated high-strength MagSafe coil'
    ]
  },
  {
    id: 'holographic',
    name: 'Prism Holographic Shift',
    tagline: 'Dynamic Color-Shifting Light Refraction',
    description: 'Multi-layer dichroic film embedded beneath scratch-proof glass. Changes colors dynamically from magenta and cyan to gold as viewing angles shift under sunlight.',
    protectionLevel: 'High (10ft drop)',
    hasMagsafe: true,
    priceAddon: 100,
    badge: 'TRENDING',
    specs: [
      'Dichroic prism rainbow sheen',
      'Reinforced drop corners',
      'Smooth scratch-proof top layer',
      'MagSafe compatible'
    ]
  },
  {
    id: 'biodegradable',
    name: 'Eco Terra Biodegradable',
    tagline: '100% Plant-Based Wheat Straw Earth Texture',
    description: 'Made from renewable wheat straw and bio-composite polymers that naturally break down in compost without leaving microplastics. Features a tactile speckled earth finish.',
    protectionLevel: 'Medium (6ft drop)',
    hasMagsafe: false,
    priceAddon: 60,
    badge: 'ECO FRIENDLY',
    specs: [
      'Zero plastic, 100% biodegradable bio-resin',
      'Natural organic wheat grain texture',
      'Compostable eco-conscious packaging',
      'Snug natural grip'
    ]
  },
  {
    id: 'glitter-sparkle',
    name: 'Stardust Glitter Liquid',
    tagline: 'Cascading Metallic Flakes & Mineral Shimmer',
    description: 'Sparkling mineral flakes sealed inside dynamic mineral oil or infused into shock-resistant resin for an eye-catching cosmic glow under club lights and sun.',
    protectionLevel: 'Medium (6ft drop)',
    hasMagsafe: false,
    priceAddon: 80,
    specs: [
      'High-refraction metallic glitter infusion',
      'Leak-proof sealed safety barrier',
      'Shockproof TPU perimeter ring',
      'Raised camera lip protection'
    ]
  }
];
