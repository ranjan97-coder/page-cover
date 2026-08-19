import React, { useState } from 'react';
import { PhoneModel, PhoneBrand } from '../types';
import { PHONE_MODELS, BRAND_LIST } from '../data/phoneModels';
import { CASE_FINISHES } from '../data/caseFinishes';
import { Smartphone, Search, Sparkles, ArrowRight, ShieldCheck, Check, Layers } from 'lucide-react';

interface ModelExplorerProps {
  onSelectModelToCustomize: (modelId: string) => void;
}

export const ModelExplorer: React.FC<ModelExplorerProps> = ({ onSelectModelToCustomize }) => {
  const [selectedBrand, setSelectedBrand] = useState<PhoneBrand | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePreviewModel, setActivePreviewModel] = useState<PhoneModel | null>(null);

  // Filter models
  const filteredModels = PHONE_MODELS.filter((model) => {
    const matchesBrand = selectedBrand === 'All' || model.brand === selectedBrand;
    const matchesSearch =
      model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      model.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      model.dimensions.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBrand && matchesSearch;
  });

  return (
    <section id="model-explorer" className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-12">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-blue-400 text-xs font-semibold mb-2 backdrop-blur-md">
            <Smartphone className="w-3.5 h-3.5" />
            Complete Hardware Compatibility
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Explore All Supported Phone Models
          </h2>
          <p className="text-white/60 text-sm max-w-2xl mt-1">
            Precision 1:1 camera cutouts, tactile aluminum button pass-throughs, and wireless MagSafe charging tailored for every flagship and mainstream release.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search phone model (e.g. S25, iPhone 16)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-full pl-9 pr-4 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-blue-400 backdrop-blur-md transition"
          />
        </div>
      </div>

      {/* Brand Selector Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto p-1.5 bg-white/5 border border-white/10 rounded-full backdrop-blur-xl mb-8 scrollbar-none w-fit max-w-full">
        <button
          onClick={() => setSelectedBrand('All')}
          className={`px-4 py-2 rounded-full text-xs font-semibold transition whitespace-nowrap ${
            selectedBrand === 'All'
              ? 'bg-white text-slate-950 shadow-md font-bold'
              : 'text-white/70 hover:text-white hover:bg-white/10'
          }`}
        >
          All Brands ({PHONE_MODELS.length})
        </button>

        {BRAND_LIST.map((brand) => {
          const count = PHONE_MODELS.filter((m) => m.brand === brand).length;
          return (
            <button
              key={brand}
              onClick={() => setSelectedBrand(brand)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition whitespace-nowrap flex items-center gap-1.5 ${
                selectedBrand === brand
                  ? 'bg-white text-slate-950 shadow-md font-bold'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <span>{brand}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${selectedBrand === brand ? 'bg-slate-950/20 text-slate-950' : 'bg-white/10 text-white/60'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Models Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredModels.map((model) => (
          <div
            key={model.id}
            className="bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/[0.08] rounded-[32px] p-6 flex flex-col justify-between group shadow-xl backdrop-blur-xl transition duration-300 relative overflow-hidden"
          >
            {/* Ambient inner card glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-blue-500/20 transition"></div>

            <div className="relative z-10">
              {/* Header with Brand & Year */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400 bg-blue-500/15 px-3 py-0.5 rounded-full border border-blue-400/20 backdrop-blur-md">
                  {model.brand}
                </span>
                <span className="text-xs text-white/50">{model.releaseYear} Series</span>
              </div>

              {/* Demo Picture & Camera Spec Preview */}
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-900/60 mb-4 border border-white/10 flex items-center justify-center p-2 shadow-inner">
                <img
                  src={model.imageThumbnail}
                  alt={model.name}
                  className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition duration-500 opacity-85 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-3">
                  <span className="text-[11px] font-medium text-white/90 flex items-center gap-1 backdrop-blur-sm">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                    Custom Mold Ready
                  </span>
                </div>
              </div>

              {/* Model Info */}
              <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition">
                {model.name}
              </h3>
              <p className="text-xs text-white/50 mt-1 line-clamp-2 leading-relaxed">
                {model.description}
              </p>

              {/* Hardware Specs Pills */}
              <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/10 text-[11px] text-white/60">
                <span className="bg-white/5 border border-white/5 px-2.5 py-1 rounded-full">{model.dimensions}</span>
                <span className="bg-white/5 border border-white/5 px-2.5 py-1 rounded-full capitalize">{model.cameraType.replace('-', ' ')}</span>
              </div>
            </div>

            {/* Bottom Price & Customizer Trigger */}
            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between relative z-10">
              <div>
                <span className="text-[10px] text-white/40 uppercase tracking-wider block">Starting at</span>
                <span className="text-base font-black text-white">₹{model.basePrice}</span>
              </div>

              <button
                onClick={() => onSelectModelToCustomize(model.id)}
                className="px-4 py-2 bg-white/10 group-hover:bg-white text-white group-hover:text-slate-950 border border-white/20 group-hover:border-white text-xs font-bold rounded-full flex items-center gap-1.5 transition cursor-pointer shadow-sm"
              >
                <span>Customize</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredModels.length === 0 && (
        <div className="text-center py-16 bg-white/5 rounded-[32px] border border-white/10 backdrop-blur-xl">
          <Smartphone className="w-10 h-10 text-white/30 mx-auto mb-2" />
          <h4 className="text-base font-bold text-white">No phone models found</h4>
          <p className="text-xs text-white/50 mt-1">Try adjusting your search query or brand filter.</p>
        </div>
      )}
    </section>
  );
};
