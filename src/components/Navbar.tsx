import React, { useState } from 'react';
import { UserProfile, CartItem, CaseDesign } from '../types';
import { 
  Smartphone, 
  ShoppingBag, 
  User, 
  Bookmark, 
  Sparkles, 
  Sliders, 
  Layers, 
  Search, 
  Menu, 
  X,
  Flame,
  Truck,
  Home,
  LogOut
} from 'lucide-react';

interface NavbarProps {
  user: UserProfile | null;
  cartItemsCount: number;
  savedDesignsCount: number;
  onOpenCart: () => void;
  onOpenAuth: () => void;
  onOpenProfile: () => void;
  onNavigateToHome: () => void;
  onNavigateToStudio: () => void;
  onNavigateToModels: () => void;
  onNavigateToCatalog: () => void;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  cartItemsCount,
  savedDesignsCount,
  onOpenCart,
  onOpenAuth,
  onOpenProfile,
  onNavigateToHome,
  onNavigateToStudio,
  onNavigateToModels,
  onNavigateToCatalog,
  onLogout
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/70 backdrop-blur-2xl border-b border-white/10">
      {/* Top Running Notification Marquee */}
      <div className="w-full bg-gradient-to-r from-blue-900/50 via-indigo-900/50 to-purple-900/50 border-b border-white/10 text-white/90 py-1.5 overflow-hidden relative backdrop-blur-md">
        <div className="animate-marquee whitespace-nowrap flex items-center text-xs font-semibold">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-6 px-6">
              <span className="flex items-center gap-1.5 text-blue-300">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-pink-400 bg-clip-text text-transparent font-extrabold uppercase tracking-wider">
                  ✨ Welcome to HMW Store ✨
                </span>
              </span>
              <span className="text-white/40">•</span>
              <span className="text-white/90">Premium 3D Custom Phone Covers For All Models</span>
              <span className="text-white/40">•</span>
              <span className="text-emerald-400 font-bold">20% OFF with code <span className="underline decoration-emerald-400 decoration-2 text-white">CRAFT20</span></span>
              <span className="text-white/40">•</span>
              <span className="text-purple-300 font-medium">Free Express Shipping & MagSafe Impact Armor</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Navbar Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div
          onClick={onNavigateToHome}
          className="flex items-center gap-3 cursor-pointer select-none group"
          title="Return to Home Page"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-500 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-all border border-white/20">
            <Smartphone className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black tracking-tight text-white group-hover:text-blue-300 transition-all flex items-center gap-1.5">
                <span className="bg-gradient-to-r from-white via-slate-100 to-blue-100 bg-clip-text text-transparent">HMW</span>
                <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent font-extrabold">Studio</span>
              </span>
            </div>
            <span className="text-[9px] uppercase tracking-widest text-white/50 block -mt-0.5 font-medium">
              Custom Phone Covers
            </span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1.5 p-1 bg-white/5 border border-white/10 rounded-full backdrop-blur-xl">
          <button
            onClick={onNavigateToHome}
            className="px-4 py-1.5 rounded-full text-xs font-medium text-white/80 hover:text-white hover:bg-white/10 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Home className="w-3.5 h-3.5 text-blue-400" />
            <span>Home</span>
          </button>

          <button
            onClick={onNavigateToStudio}
            className="px-4 py-1.5 rounded-full text-xs font-medium text-white/80 hover:text-white hover:bg-white/10 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Sliders className="w-3.5 h-3.5 text-indigo-400" />
            <span>3D Studio</span>
          </button>

          <button
            onClick={onNavigateToModels}
            className="px-4 py-1.5 rounded-full text-xs font-medium text-white/80 hover:text-white hover:bg-white/10 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Smartphone className="w-3.5 h-3.5 text-purple-400" />
            <span>All Models</span>
          </button>

          <button
            onClick={onNavigateToCatalog}
            className="px-4 py-1.5 rounded-full text-xs font-medium text-white/80 hover:text-white hover:bg-white/10 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            <span>Designer Drops</span>
          </button>
        </nav>

        {/* Right Action Icons & Auth Profile */}
        <div className="flex items-center gap-3">
          {/* Saved Designs Button */}
          {user && (
            <button
              onClick={onOpenProfile}
              className="relative px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 transition hidden sm:flex items-center gap-1.5 text-xs font-medium backdrop-blur-md"
              title="Saved Designs"
            >
              <Bookmark className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden lg:inline">Saved</span>
              {savedDesignsCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-blue-500 text-white text-[10px] font-bold">
                  {savedDesignsCount}
                </span>
              )}
            </button>
          )}

          {/* Cart Drawer Trigger */}
          <button
            id="navbar-cart-btn"
            onClick={onOpenCart}
            className="relative px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/15 text-white border border-white/20 flex items-center gap-2 transition cursor-pointer backdrop-blur-md"
          >
            <ShoppingBag className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-semibold hidden sm:inline">Cart</span>
            {cartItemsCount > 0 ? (
              <span className="w-4 h-4 rounded-full bg-blue-500 text-white text-[10px] font-bold flex items-center justify-center">
                {cartItemsCount}
              </span>
            ) : null}
          </button>

          {/* User Account / Profile Button */}
          {user ? (
            <div className="flex items-center gap-1.5">
              <button
                onClick={onOpenProfile}
                className="flex items-center gap-2.5 p-1 sm:pl-2.5 sm:pr-1.5 sm:py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition cursor-pointer backdrop-blur-md"
                title="Open Profile & Orders"
              >
                <div className="text-left hidden sm:block">
                  <span className="text-xs font-bold text-white block leading-tight truncate max-w-[90px]">
                    {user.name}
                  </span>
                  <span className="text-[9px] text-blue-400 font-medium block leading-none">
                    {user.rewardPoints} Pts
                  </span>
                </div>
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 text-white font-bold text-xs flex items-center justify-center border border-white/20 shadow">
                  {user.name.charAt(0)}
                </div>
              </button>

              {onLogout && (
                <button
                  onClick={onLogout}
                  className="p-2 rounded-full bg-white/5 hover:bg-red-500/20 text-white/60 hover:text-red-400 border border-white/10 transition hidden sm:flex items-center justify-center cursor-pointer"
                  title="Log out to Login Page"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="px-4 py-1.5 bg-white text-slate-950 font-bold text-xs rounded-full hover:bg-white/90 transition cursor-pointer flex items-center gap-1.5 shadow-md"
            >
              <User className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </button>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900/90 backdrop-blur-2xl border-b border-white/10 p-4 space-y-2">
          <button
            onClick={() => {
              onNavigateToHome();
              setMobileMenuOpen(false);
            }}
            className="w-full text-left p-3 rounded-2xl bg-white/5 border border-white/10 text-sm font-medium text-white flex items-center gap-2"
          >
            <Home className="w-4 h-4 text-blue-400" />
            <span>Home Page</span>
          </button>

          <button
            onClick={() => {
              onNavigateToStudio();
              setMobileMenuOpen(false);
            }}
            className="w-full text-left p-3 rounded-2xl bg-white/5 border border-white/10 text-sm font-medium text-white flex items-center gap-2"
          >
            <Sliders className="w-4 h-4 text-indigo-400" />
            <span>3D Customizer Studio</span>
          </button>

          <button
            onClick={() => {
              onNavigateToModels();
              setMobileMenuOpen(false);
            }}
            className="w-full text-left p-3 rounded-2xl bg-white/5 border border-white/10 text-sm font-medium text-white flex items-center gap-2"
          >
            <Smartphone className="w-4 h-4 text-purple-400" />
            <span>All Phone Models</span>
          </button>

          <button
            onClick={() => {
              onNavigateToCatalog();
              setMobileMenuOpen(false);
            }}
            className="w-full text-left p-3 rounded-2xl bg-white/5 border border-white/10 text-sm font-medium text-white flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-pink-400" />
            <span>Designer Collections</span>
          </button>

          {user && (
            <div className="pt-2 border-t border-white/10 space-y-2">
              <button
                onClick={() => {
                  onOpenProfile();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left p-3 rounded-2xl bg-blue-500/10 border border-blue-400/20 text-sm font-medium text-blue-300 flex items-center gap-2"
              >
                <User className="w-4 h-4 text-blue-400" />
                <span>My Profile ({user.name})</span>
              </button>

              {onLogout && (
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left p-3 rounded-2xl bg-red-500/10 border border-red-400/20 text-sm font-medium text-red-300 flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4 text-red-400" />
                  <span>Log Out to Login Page</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
};
