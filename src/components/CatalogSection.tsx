import React, { useState } from 'react';
import { PreMadeCover, PhoneModel, CaseFinish, CaseDesign } from '../types';
import { COVERS_CATALOG, CATEGORIES } from '../data/coversCatalog';
import { PHONE_MODELS } from '../data/phoneModels';
import { CASE_FINISHES } from '../data/caseFinishes';
import { Star, ShoppingCart, Sliders, Sparkles, Flame, Check, ArrowUpRight } from 'lucide-react';

interface CatalogSectionProps {
  onCustomizeCover: (cover: PreMadeCover, targetModelId?: string) => void;
  onQuickAddToCart: (cover: PreMadeCover, targetModelId: string) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  onCustomizeCover,
  onQuickAddToCart
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Designs');
  const [targetDeviceFilter, setTargetDeviceFilter] = useState<string>('all');
  const [quickModelPick, setQuickModelPick] = useState<Record<string, string>>({});

  // Filtered covers
  const filteredCovers = COVERS_CATALOG.filter((cover) => {
    const matchesCategory = selectedCategory === 'All Designs' || cover.category === selectedCategory;
    return matchesCategory;
  });

  return (
    <section id="catalog-section" className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-12">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-pink-400 text-xs font-semibold mb-2 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            Curated Designer Drops
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Trending Phone Cover Collections
          </h2>
          <p className="text-white/60 text-sm max-w-2xl mt-1">
            Handcrafted vector artwork, Japanese ukiyo-e waves, cyberpunk neon palettes, and luxury gold-veined marble — available on all phone models.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-white/50">Sort:</span>
          <span className="text-xs font-semibold text-white bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-400"></span>
            Highest Rated & Most Popular
          </span>
        </div>
      </div>

      {/* Category Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto p-1.5 bg-white/5 border border-white/10 rounded-full backdrop-blur-xl mb-8 scrollbar-none w-fit max-w-full">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition whitespace-nowrap cursor-pointer ${
              selectedCategory === cat
                ? 'bg-white text-slate-950 shadow-md font-bold'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Designer Phone Covers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredCovers.map((cover) => {
          const activeModelId = quickModelPick[cover.id] || cover.defaultModelId;
          const activeModel = PHONE_MODELS.find((m) => m.id === activeModelId) || PHONE_MODELS[0];

          return (
            <div
              key={cover.id}
              className="bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/[0.08] rounded-[32px] overflow-hidden flex flex-col justify-between group shadow-xl backdrop-blur-xl transition duration-300 relative"
            >
              <div>
                {/* Visual Cover Demo Image Canvas */}
                <div className="relative aspect-[4/5] overflow-hidden bg-slate-950/60 flex items-center justify-center p-6">
                  {/* Dynamic background glow */}
                  <div
                    className="absolute inset-0 opacity-25 blur-3xl group-hover:opacity-45 transition duration-500"
                    style={{ backgroundColor: cover.accentColor }}
                  ></div>

                  <img
                    src={cover.image}
                    alt={cover.title}
                    className="relative w-full h-full object-cover rounded-2xl shadow-2xl group-hover:scale-105 transition duration-500 border border-white/15"
                    referrerPolicy="no-referrer"
                  />

                  {/* Badges Overlay */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                    {cover.isBestSeller && (
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-blue-500 text-white shadow-md backdrop-blur-md">
                        BESTSELLER
                      </span>
                    )}
                    {cover.isNew && (
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-purple-500 text-white shadow-md backdrop-blur-md">
                        NEW DROP
                      </span>
                    )}
                  </div>

                  {/* Quick Action Overlay on Hover */}
                  <div className="absolute inset-0 bg-slate-950/75 opacity-0 group-hover:opacity-100 transition duration-200 flex flex-col items-center justify-center gap-2.5 p-5 z-20 backdrop-blur-md">
                    <button
                      onClick={() => onCustomizeCover(cover, activeModelId)}
                      className="w-full py-2.5 bg-white hover:bg-white/90 text-slate-950 text-xs font-bold rounded-full flex items-center justify-center gap-1.5 shadow-lg transition cursor-pointer"
                    >
                      <Sliders className="w-3.5 h-3.5 text-blue-600" />
                      Customize in 3D Studio
                    </button>

                    <button
                      onClick={() => onQuickAddToCart(cover, activeModelId)}
                      className="w-full py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-full flex items-center justify-center gap-1.5 border border-white/20 backdrop-blur-md transition cursor-pointer"
                    >
                      <ShoppingCart className="w-3.5 h-3.5 text-pink-400" />
                      Quick Buy (₹{cover.price})
                    </button>
                  </div>
                </div>

                {/* Details Body */}
                <div className="p-5">
                  {/* Category & Rating */}
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-white/50 font-medium">{cover.category}</span>
                    <div className="flex items-center gap-1 text-amber-400 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{cover.rating}</span>
                      <span className="text-white/40 font-normal">({cover.reviewsCount})</span>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-blue-300 transition truncate">
                    {cover.title}
                  </h3>

                  {/* Model Selector Dropdown */}
                  <div className="mt-3">
                    <label className="text-[11px] text-white/50 block mb-1">Compatible Device</label>
                    <select
                      value={activeModelId}
                      onChange={(e) =>
                        setQuickModelPick((prev) => ({ ...prev, [cover.id]: e.target.value }))
                      }
                      className="w-full bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-400 cursor-pointer backdrop-blur-md"
                    >
                      {PHONE_MODELS.map((model) => (
                        <option key={model.id} value={model.id} className="bg-slate-900 text-white">
                          {model.name} (₹{model.basePrice})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Bottom Price Bar */}
              <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-white/10">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-black text-white">₹{cover.price}</span>
                    {cover.originalPrice && (
                      <span className="text-xs text-white/40 line-through">
                        ₹{cover.originalPrice}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => onCustomizeCover(cover, activeModelId)}
                  className="p-2 bg-white/10 hover:bg-white text-white hover:text-slate-950 border border-white/15 rounded-full transition cursor-pointer"
                  title="Open Customizer"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
