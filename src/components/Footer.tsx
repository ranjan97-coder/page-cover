import React from 'react';
import { Smartphone, ShieldCheck, Sparkles, Truck, RotateCcw, Heart } from 'lucide-react';
import { BRAND_LIST } from '../data/phoneModels';

interface FooterProps {
  onNavigateToHome?: () => void;
  onNavigateToStudio: () => void;
  onNavigateToModels: () => void;
  onNavigateToCatalog: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateToHome,
  onNavigateToStudio,
  onNavigateToModels,
  onNavigateToCatalog
}) => {
  return (
    <footer className="w-full bg-neutral-950 border-t border-neutral-800/80 text-white mt-16">
      {/* Value Proposition Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12 border-b border-neutral-850 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800">
          <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">15ft Drop Certified</h4>
            <p className="text-xs text-neutral-400 mt-0.5">MIL-STD-810G dual layer corner air-cushioning defense.</p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800">
          <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">1200 DPI UV Curing</h4>
            <p className="text-xs text-neutral-400 mt-0.5">Japanese Mimaki ultra-vibrant anti-fade scratchproof finish.</p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800">
          <div className="w-10 h-10 rounded-xl bg-purple-400/10 border border-purple-400/20 flex items-center justify-center text-purple-400 shrink-0">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Global Express Transit</h4>
            <p className="text-xs text-neutral-400 mt-0.5">Automated dispatch with live step-by-step parcel tracking.</p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800">
          <div className="w-10 h-10 rounded-xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400 shrink-0">
            <RotateCcw className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">30-Day Fit Guarantee</h4>
            <p className="text-xs text-neutral-400 mt-0.5">100% precision 1:1 camera and port alignment guarantee.</p>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-5 gap-8">
        <div className="md:col-span-2 space-y-3">
          <div 
            onClick={onNavigateToHome || onNavigateToStudio}
            className="flex items-center gap-2.5 cursor-pointer select-none group"
            title="Return to Home Page"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-500 flex items-center justify-center text-white font-black group-hover:scale-105 transition shadow-md shadow-blue-500/20 border border-white/20">
              <Smartphone className="w-4 h-4 text-white stroke-[2.5]" />
            </div>
            <span className="text-lg font-black tracking-tight text-white group-hover:text-blue-300 transition flex items-center gap-1.5">
              <span>HMW</span>
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent font-extrabold">Studio</span>
            </span>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
            The next-generation custom phone case engineering platform by HMW PVT LTD. Upload your artwork, create custom monograms, or choose from our designer drops for Apple, Samsung, Google, OnePlus, Nothing, and Xiaomi devices.
          </p>

          <div className="pt-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-2">
              Supported Brands
            </span>
            <div className="flex flex-wrap gap-1.5">
              {BRAND_LIST.map((b) => (
                <span key={b} className="text-[10px] px-2 py-0.5 rounded bg-neutral-850 text-neutral-300 border border-neutral-800">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Studio & Tools</h5>
          <ul className="space-y-2 text-xs text-neutral-400">
            <li>
              <button onClick={onNavigateToStudio} className="hover:text-amber-400 transition">
                3D Interactive Customizer
              </button>
            </li>
            <li>
              <button onClick={onNavigateToModels} className="hover:text-amber-400 transition">
                Phone Models Showcase
              </button>
            </li>
            <li>
              <button onClick={onNavigateToCatalog} className="hover:text-amber-400 transition">
                Designer Case Drops
              </button>
            </li>
            <li>
              <button onClick={onNavigateToStudio} className="hover:text-amber-400 transition">
                AI Pattern Generator
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Case Finishes</h5>
          <ul className="space-y-2 text-xs text-neutral-400">
            <li>Tough MagSafe Armor</li>
            <li>Slim Snap Gloss</li>
            <li>Frosted Matte Velvet</li>
            <li>Crystal Clear Impact</li>
            <li>Heritage Vegan Leather</li>
            <li>Prism Holographic</li>
            <li>Eco Biodegradable</li>
          </ul>
        </div>

        <div>
          <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Customer Support</h5>
          <ul className="space-y-2 text-xs text-neutral-400">
            <li>Live Order Tracking</li>
            <li>Warranty & Returns</li>
            <li>Shipping FAQs</li>
            <li>Bulk & Corporate Orders</li>
            <li>support@hmwpvtltd.com</li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal & Copyright Bar */}
      <div className="border-t border-neutral-900 bg-black/60 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>© 2026 HMW PVT LTD. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-neutral-400 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-neutral-400 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-neutral-400 cursor-pointer">Fitment Guarantee</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
