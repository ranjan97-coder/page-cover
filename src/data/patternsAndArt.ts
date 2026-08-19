export interface ArtPreset {
  id: string;
  name: string;
  category: string;
  url: string;
  thumbnail: string;
}

export const ART_PRESETS: ArtPreset[] = [
  {
    id: 'art-cyber-dragon',
    name: 'Cybernetic Neon Dragon',
    category: 'Cyberpunk',
    url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=200&auto=format&fit=crop&q=80'
  },
  {
    id: 'art-cherry-blossom',
    name: 'Fuji Sakura Blossom',
    category: 'Nature',
    url: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=800&auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=200&auto=format&fit=crop&q=80'
  },
  {
    id: 'art-cosmic-jellyfish',
    name: 'Bioluminescent Abyss',
    category: 'Abstract',
    url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=200&auto=format&fit=crop&q=80'
  },
  {
    id: 'art-liquid-gold',
    name: 'Molten Gold Fluid',
    category: 'Luxury',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=200&auto=format&fit=crop&q=80'
  },
  {
    id: 'art-retro-grid',
    name: 'Synth City Horizon',
    category: 'Retro',
    url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=200&auto=format&fit=crop&q=80'
  },
  {
    id: 'art-samurai-ink',
    name: 'Sumi-e Shadow Blade',
    category: 'Anime',
    url: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=200&auto=format&fit=crop&q=80'
  },
  {
    id: 'art-minimal-lines',
    name: 'Nordic Bauhaus Minimal',
    category: 'Minimal',
    url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=200&auto=format&fit=crop&q=80'
  },
  {
    id: 'art-galaxy-aurora',
    name: 'Icelandic Aurora Night',
    category: 'Nature',
    url: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=200&auto=format&fit=crop&q=80'
  }
];

export const GRADIENT_PRESETS = [
  { name: 'Midnight Purple', from: '#1e1b4b', to: '#4c1d95', angle: 135 },
  { name: 'Sunset Glow', from: '#f43f5e', to: '#fb923c', angle: 45 },
  { name: 'Cyber Neon', from: '#06b6d4', to: '#3b82f6', angle: 90 },
  { name: 'Emerald Forest', from: '#064e3b', to: '#10b981', angle: 160 },
  { name: 'Obsidian Noir', from: '#0f172a', to: '#1e293b', angle: 180 },
  { name: 'Rose Gold Shimmer', from: '#ffe4e6', to: '#fda4af', angle: 30 },
  { name: 'Velvet Plum', from: '#581c87', to: '#be185d', angle: 120 },
  { name: 'Titanium Ice', from: '#e2e8f0', to: '#94a3b8', angle: 45 }
];

export const SOLID_COLORS = [
  '#090A0F', // Jet Black
  '#FFFFFF', // Pure White
  '#DC2626', // Crimson Red
  '#2563EB', // Cobalt Blue
  '#059669', // Forest Green
  '#D97706', // Amber Gold
  '#7C3AED', // Royal Purple
  '#DB2777', // Hot Pink
  '#0D9488', // Deep Teal
  '#475569', // Slate Gray
  '#F59E0B', // Sunburst Orange
  '#831843'  // Dark Burgundy
];

export const STICKER_LIBRARY = [
  { id: 'st-flame', emoji: '🔥', label: 'Flame' },
  { id: 'st-lightning', emoji: '⚡', label: 'Volt' },
  { id: 'st-sparkles', emoji: '✨', label: 'Sparkle' },
  { id: 'st-heart', emoji: '❤️‍🔥', label: 'Heart on Fire' },
  { id: 'st-alien', emoji: '👾', label: '8-bit Alien' },
  { id: 'st-crown', emoji: '👑', label: 'Crown' },
  { id: 'st-dragon', emoji: '🐉', label: 'Dragon' },
  { id: 'st-skull', emoji: '💀', label: 'Cyber Skull' },
  { id: 'st-star', emoji: '⭐', label: 'Star' },
  { id: 'st-rose', emoji: '🌹', label: 'Dark Rose' },
  { id: 'st-butterfly', emoji: '🦋', label: 'Butterfly' },
  { id: 'st-japanese-zen', emoji: '㊙️', label: 'Kanji Secret' },
  { id: 'st-planet', emoji: '🪐', label: 'Saturn' },
  { id: 'st-wave', emoji: '🌊', label: 'Ocean Wave' },
  { id: 'st-yin-yang', emoji: '☯️', label: 'Yin Yang' },
  { id: 'st-diamond', emoji: '💎', label: 'Diamond' }
];

export const FONT_OPTIONS = [
  { name: 'Modern Sans', value: 'Inter, sans-serif' },
  { name: 'Impact Bold', value: '"Impact", sans-serif' },
  { name: 'Luxury Serif', value: '"Playfair Display", Georgia, serif' },
  { name: 'Retro Sci-Fi', value: '"Courier New", monospace' },
  { name: 'Cursive Signature', value: '"Brush Script MT", cursive' },
  { name: 'Futuristic Cyber', value: 'system-ui, sans-serif' }
];

export const AI_INSPIRATIONS = [
  { prompt: 'Cyberpunk rainy Tokyo street with glowing holographic neon signs', theme: 'Cyber Neon' },
  { prompt: 'Minimalist continuous line art of botanical monstera leaf in gold foil', theme: 'Botanical Luxe' },
  { prompt: 'Deep cosmic nebula with swirling violet dust and iridescent starlight', theme: 'Cosmic Shimmer' },
  { prompt: 'Japanese ukiyo-e waves with golden dragon silhouette against sunset', theme: 'Eastern Wave' },
  { prompt: 'Abstract fluid liquid marble with emerald green and metallic copper veins', theme: 'Emerald Vein' }
];
