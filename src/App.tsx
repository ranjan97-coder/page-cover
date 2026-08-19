/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  UserProfile, 
  CartItem, 
  CaseDesign, 
  Order, 
  PhoneModel, 
  CaseFinish, 
  PreMadeCover,
  OrderStatus 
} from './types';
import { PHONE_MODELS } from './data/phoneModels';
import { CASE_FINISHES } from './data/caseFinishes';
import { COVERS_CATALOG } from './data/coversCatalog';
import { Navbar } from './components/Navbar';
import { CustomizerStudio } from './components/CustomizerStudio';
import { ModelExplorer } from './components/ModelExplorer';
import { CatalogSection } from './components/CatalogSection';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AuthModal } from './components/AuthModal';
import { UserProfileModal } from './components/UserProfileModal';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { LoginPage } from './components/LoginPage';
import { Footer } from './components/Footer';
import {
  loadUserSavedDesigns,
  saveUserSavedDesigns,
  loadUserOrders,
  saveUserOrders,
  loadUserCart,
  saveUserCart
} from './data/userDataPresets';
import { 
  Sparkles, 
  Smartphone, 
  ShieldCheck, 
  Truck, 
  Layers, 
  ChevronRight, 
  Flame, 
  ArrowRight,
  Sliders,
  CheckCircle2,
  Bookmark,
  Zap
} from 'lucide-react';

export default function App() {
  // 1. Persistent Active User State (Null by default to show Login Page first)
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('hmw_active_user') || localStorage.getItem('covercraft_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return null;
  });

  // 2. User-specific Saved Designs
  const [savedDesigns, setSavedDesigns] = useState<CaseDesign[]>(() => loadUserSavedDesigns(user));

  // 3. User-specific Orders
  const [orders, setOrders] = useState<Order[]>(() => loadUserOrders(user));

  // 4. User-specific Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>(() => loadUserCart(user));

  // 5. Studio Target State (For editing or loading a specific model/design)
  const [studioTargetModelId, setStudioTargetModelId] = useState<string>('iphone-16-pro-max');
  const [studioTargetDesign, setStudioTargetDesign] = useState<CaseDesign | undefined>(undefined);

  // 6. Modal Visibility States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [activeTrackingOrder, setActiveTrackingOrder] = useState<Order | null>(null);

  // Discount from Cart
  const [appliedCheckoutDiscount, setAppliedCheckoutDiscount] = useState(0);

  // Switch/Reload Data whenever the active user or login account changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('hmw_active_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('hmw_active_user');
    }
    // Load that specific user's saved designs, orders, and cart
    setSavedDesigns(loadUserSavedDesigns(user));
    setOrders(loadUserOrders(user));
    setCartItems(loadUserCart(user));
  }, [user?.email, user?.id]);

  // Sync state updates to the active user's isolated storage
  useEffect(() => {
    saveUserSavedDesigns(user, savedDesigns);
  }, [savedDesigns, user?.email, user?.id]);

  useEffect(() => {
    saveUserOrders(user, orders);
  }, [orders, user?.email, user?.id]);

  useEffect(() => {
    saveUserCart(user, cartItems);
  }, [cartItems, user?.email, user?.id]);

  // Cart Handlers
  const handleAddToCart = (design: CaseDesign, model: PhoneModel, finish: CaseFinish) => {
    const unitPrice = model.basePrice + finish.priceAddon;
    const newItem: CartItem = {
      id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      design: { ...design },
      model: { ...model },
      finish: { ...finish },
      quantity: 1,
      unitPrice,
      totalPrice: unitPrice,
      giftPackaging: false,
      timestamp: new Date().toISOString()
    };

    setCartItems((prev) => [newItem, ...prev]);
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (id: string, qty: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: qty, totalPrice: item.unitPrice * qty }
          : item
      )
    );
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleProceedToCheckout = (discount: number) => {
    setAppliedCheckoutDiscount(discount);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  // Order Placement Success Handler
  const handleOrderSuccess = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]); // Clear cart
    if (user) {
      setUser((prev) =>
        prev ? { ...prev, rewardPoints: prev.rewardPoints + Math.round(newOrder.total * 10) } : null
      );
    }
    setActiveTrackingOrder(newOrder); // Open live tracker immediately!
  };

  // Save Design Handler
  const handleSaveDesign = (design: CaseDesign) => {
    setSavedDesigns((prev) => {
      const existingIdx = prev.findIndex((d) => d.id === design.id);
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = design;
        return updated;
      }
      return [design, ...prev];
    });
  };

  const handleDeleteSavedDesign = (designId: string) => {
    setSavedDesigns((prev) => prev.filter((d) => d.id !== designId));
  };

  // Load Design in Studio Handler
  const handleLoadDesignInStudio = (design: CaseDesign) => {
    setStudioTargetModelId(design.modelId);
    setStudioTargetDesign(design);
    scrollToSection('customizer-studio');
  };

  // Select Model to Customize
  const handleSelectModelToCustomize = (modelId: string) => {
    setStudioTargetModelId(modelId);
    scrollToSection('customizer-studio');
  };

  // Customize Pre-made Cover
  const handleCustomizeCover = (cover: PreMadeCover, targetModelId?: string) => {
    const modelId = targetModelId || cover.defaultModelId;
    const finish = CASE_FINISHES.find((f) => f.id === cover.defaultFinishId) || CASE_FINISHES[0];
    const model = PHONE_MODELS.find((m) => m.id === modelId) || PHONE_MODELS[0];

    const newDesign: CaseDesign = {
      id: `custom-${cover.id}-${Date.now()}`,
      title: cover.title,
      modelId,
      finishId: cover.defaultFinishId,
      backgroundColor: '#090A0F',
      artworkUrl: cover.image,
      artworkScale: 1.0,
      artworkPosition: { x: 0, y: 0 },
      artworkFilter: 'none',
      customTexts: [],
      stickers: [],
      showMagsafeRing: finish.hasMagsafe,
      magsafeRingColor: '#FFFFFF',
      createdAt: new Date().toISOString(),
      basePrice: model.basePrice
    };

    setStudioTargetModelId(modelId);
    setStudioTargetDesign(newDesign);
    scrollToSection('customizer-studio');
  };

  // Quick Add Pre-made Cover to Cart
  const handleQuickAddToCart = (cover: PreMadeCover, targetModelId: string) => {
    const model = PHONE_MODELS.find((m) => m.id === targetModelId) || PHONE_MODELS[0];
    const finish = CASE_FINISHES.find((f) => f.id === cover.defaultFinishId) || CASE_FINISHES[0];

    const design: CaseDesign = {
      id: `quick-${cover.id}-${Date.now()}`,
      title: cover.title,
      modelId: targetModelId,
      finishId: cover.defaultFinishId,
      backgroundColor: '#090A0F',
      artworkUrl: cover.image,
      artworkScale: 1.0,
      artworkPosition: { x: 0, y: 0 },
      artworkFilter: 'none',
      customTexts: [],
      stickers: [],
      showMagsafeRing: finish.hasMagsafe,
      magsafeRingColor: '#FFFFFF',
      createdAt: new Date().toISOString(),
      basePrice: model.basePrice
    };

    handleAddToCart(design, model, finish);
  };

  // Smooth scroll utility
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Return to top Home Page and close all overlays
  const handleNavigateToHome = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(false);
    setIsAuthOpen(false);
    setIsProfileOpen(false);
    setActiveTrackingOrder(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Advance Order Status Simulator
  const handleAdvanceOrderStatus = (orderId: string, nextStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
    );
    if (activeTrackingOrder && activeTrackingOrder.id === orderId) {
      setActiveTrackingOrder((prev) => (prev ? { ...prev, status: nextStatus } : null));
    }
  };

  // If user is not logged in, show the Login Page first
  if (!user) {
    return <LoginPage onLoginSuccess={(loggedInUser) => setUser(loggedInUser)} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col font-sans selection:bg-blue-500 selection:text-white relative overflow-x-hidden">
      {/* Frosted Atmospheric Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute top-[35%] right-[-10%] w-[45%] h-[45%] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[15%] w-[40%] h-[40%] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none"></div>

      {/* Top Navigation */}
      <Navbar
        user={user}
        cartItemsCount={cartItems.reduce((s, i) => s + i.quantity, 0)}
        savedDesignsCount={savedDesigns.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        onNavigateToHome={handleNavigateToHome}
        onNavigateToStudio={() => scrollToSection('customizer-studio')}
        onNavigateToModels={() => scrollToSection('model-explorer')}
        onNavigateToCatalog={() => scrollToSection('catalog-section')}
        onLogout={() => setUser(null)}
      />

      {/* Hero Banner Section */}
      <section id="hero-section" className="relative overflow-hidden py-14 sm:py-18 px-4 z-10">
        <div className="max-w-6xl mx-auto text-center space-y-6">
          {/* Main Display Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.1] max-w-4xl mx-auto select-none">
            <span className="block text-2xl sm:text-4xl lg:text-5xl font-black uppercase tracking-wider bg-gradient-to-r from-amber-300 via-rose-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent mb-3 animate-headline-shimmer drop-shadow-2xl">
              Welcome to HMW Store
            </span>
            Craft Your Custom Phone Cover in Realistic <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent animate-shimmer">3D Studio</span>
          </h1>

          <p className="text-base sm:text-lg text-white/65 max-w-2xl mx-auto leading-relaxed">
            Choose your device from Apple, Samsung, Google Pixel, OnePlus, Nothing, or Xiaomi. Add high-res photos, custom typography, Japanese anime art, and MagSafe impact armor.
          </p>

          {/* Quick CTA Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
            <button
              onClick={() => scrollToSection('customizer-studio')}
              className="px-7 py-3 bg-white text-slate-950 hover:bg-white/90 font-bold text-sm rounded-full shadow-lg shadow-white/10 transition cursor-pointer flex items-center gap-2"
            >
              <Sliders className="w-4 h-4 text-blue-600" />
              <span>Launch 3D Customizer</span>
            </button>

            <button
              onClick={() => scrollToSection('model-explorer')}
              className="px-6 py-3 bg-white/10 hover:bg-white/15 text-white font-semibold text-sm rounded-full border border-white/20 backdrop-blur-md transition cursor-pointer flex items-center gap-2"
            >
              <Smartphone className="w-4 h-4 text-purple-400" />
              <span>Browse All Models</span>
            </button>

            {user && (
              <button
                onClick={() => setIsProfileOpen(true)}
                className="px-5 py-3 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-medium text-sm rounded-full border border-white/10 backdrop-blur-md transition flex items-center gap-2"
              >
                <Bookmark className="w-4 h-4 text-blue-400" />
                <span>My Saved Designs & Orders</span>
              </button>
            )}
          </div>

          {/* Frosted Metric Glass Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto pt-6 text-xs text-white/70">
            <div className="flex items-center justify-center gap-2 p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              <span>15ft Drop Armor</span>
            </div>
            <div className="flex items-center justify-center gap-2 p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
              <Zap className="w-4 h-4 text-purple-400" />
              <span>15W MagSafe Coils</span>
            </div>
            <div className="flex items-center justify-center gap-2 p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-pink-400" />
              <span>1200 DPI UV Cured</span>
            </div>
            <div className="flex items-center justify-center gap-2 p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
              <Truck className="w-4 h-4 text-emerald-400" />
              <span>Live Order Tracking</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <main className="flex-1 space-y-20 relative z-10">
        {/* 1. Interactive 3D Customizer Studio */}
        <CustomizerStudio
          key={`${studioTargetModelId}-${studioTargetDesign?.id || 'new'}`}
          initialModelId={studioTargetModelId}
          initialDesign={studioTargetDesign}
          onAddToCart={handleAddToCart}
          onSaveDesign={handleSaveDesign}
        />

        {/* 2. All Phone Models Showcase */}
        <ModelExplorer onSelectModelToCustomize={handleSelectModelToCustomize} />

        {/* 3. Designer Collections & Pre-made Case Showcase */}
        <CatalogSection
          onCustomizeCover={handleCustomizeCover}
          onQuickAddToCart={handleQuickAddToCart}
        />
      </main>

      {/* Modals & Overlays */}
      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* Multi-step Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onReturnToHome={handleNavigateToHome}
        items={cartItems}
        discountAmount={appliedCheckoutDiscount}
        user={user}
        onOrderSuccess={handleOrderSuccess}
      />

      {/* Auth / Login Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(loggedInUser) => setUser(loggedInUser)}
      />

      {/* User Profile Dashboard Modal */}
      {user && (
        <UserProfileModal
          isOpen={isProfileOpen}
          onClose={() => setIsProfileOpen(false)}
          user={user}
          savedDesigns={savedDesigns}
          orders={orders}
          onLoadDesignInStudio={handleLoadDesignInStudio}
          onAddToCartFromSaved={handleAddToCart}
          onDeleteSavedDesign={handleDeleteSavedDesign}
          onOpenOrderTracker={(order) => {
            setIsProfileOpen(false);
            setActiveTrackingOrder(order);
          }}
          onLogout={() => {
            setUser(null);
            setIsProfileOpen(false);
          }}
        />
      )}

      {/* Real-time Order & Manufacturing Tracker */}
      <OrderTrackerModal
        isOpen={!!activeTrackingOrder}
        onClose={() => setActiveTrackingOrder(null)}
        order={activeTrackingOrder}
        onAdvanceOrderStatus={handleAdvanceOrderStatus}
      />

      {/* Footer */}
      <Footer
        onNavigateToHome={handleNavigateToHome}
        onNavigateToStudio={() => scrollToSection('customizer-studio')}
        onNavigateToModels={() => scrollToSection('model-explorer')}
        onNavigateToCatalog={() => scrollToSection('catalog-section')}
      />
    </div>
  );
}
