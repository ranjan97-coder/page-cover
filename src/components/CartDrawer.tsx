import React, { useState } from 'react';
import { CartItem } from '../types';
import { PhoneCaseMockup } from './PhoneCaseMockup';
import { X, Trash2, Plus, Minus, ShoppingBag, ShieldCheck, Gift, Tag, ArrowRight, Home } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: (appliedDiscount: number, discountCode: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [appliedCouponMessage, setAppliedCouponMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  // Calculation
  const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const shippingCost = subtotal > 499 || subtotal === 0 ? 0 : 49;
  const finalTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (code === 'CRAFT20' || code === 'SAVE20') {
      setDiscountPercent(20);
      setAppliedCouponMessage('20% Discount applied successfully!');
    } else if (code === 'FREESHIP') {
      setDiscountPercent(10);
      setAppliedCouponMessage('10% VIP discount applied!');
    } else {
      setAppliedCouponMessage('Invalid promo code. Try "CRAFT20" for 20% off!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-slate-950/80 backdrop-blur-2xl border-l border-white/10 text-white shadow-2xl flex flex-col justify-between relative overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between relative z-10">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-blue-400" />
              <h3 className="text-lg font-bold text-white tracking-tight">Your Shopping Cart</h3>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-bold border border-blue-400/20">
                {items.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 hover:text-white border border-blue-400/30 text-xs font-bold backdrop-blur-md transition cursor-pointer"
                title="Return to Homepage"
              >
                <Home className="w-3.5 h-3.5 text-blue-400" />
                <span>Home</span>
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-white/70 hover:text-white border border-white/10 transition cursor-pointer"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 relative z-10">
            {items.length === 0 ? (
              <div className="text-center py-16 text-white/50 space-y-3">
                <ShoppingBag className="w-12 h-12 text-white/20 mx-auto" />
                <p className="text-base font-semibold text-white">Your cart is currently empty</p>
                <p className="text-xs text-white/50 max-w-xs mx-auto">
                  Explore our phone models, start customizing your personal cover, or pick from our designer collections!
                </p>
                <button
                  onClick={onClose}
                  className="mt-4 px-6 py-2.5 bg-white hover:bg-white/90 text-slate-950 font-bold text-xs rounded-full shadow-lg shadow-white/10 transition cursor-pointer flex items-center justify-center gap-2 mx-auto"
                >
                  <Home className="w-4 h-4 text-blue-600" />
                  <span>Return to Home & Start Customizing</span>
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white/5 border border-white/10 hover:border-white/20 rounded-2xl p-4 flex gap-3.5 items-center relative group backdrop-blur-md transition"
                >
                  {/* Mini Phone Case Mockup */}
                  <div className="w-16 h-28 shrink-0 bg-white/5 rounded-xl overflow-hidden flex items-center justify-center p-1 border border-white/10 shadow-inner">
                    <PhoneCaseMockup
                      model={item.model}
                      finish={item.finish}
                      design={item.design}
                      size="sm"
                      showShadow={false}
                    />
                  </div>

                  {/* Item Description */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <h4 className="text-sm font-bold text-white truncate pr-2">
                        {item.design.title || 'Custom Phone Cover'}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-white/40 hover:text-rose-400 transition cursor-pointer"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs font-semibold text-blue-400 mt-0.5">{item.model.name}</p>
                    <p className="text-[11px] text-white/50">{item.finish.name}</p>

                    {item.giftPackaging && (
                      <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-400/20 px-2 py-0.5 rounded-full mt-1.5 font-medium">
                        <Gift className="w-3 h-3" /> Gift Box Included
                      </span>
                    )}

                    {/* Quantity & Unit Price */}
                    <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-white/10">
                      <div className="flex items-center gap-2 bg-white/5 rounded-full px-2 py-0.5 border border-white/10 backdrop-blur-sm">
                        <button
                          onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="w-5 h-5 flex items-center justify-center text-white/70 hover:text-white cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="w-5 h-5 flex items-center justify-center text-white/70 hover:text-white cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-black text-emerald-400 font-mono block">
                          ₹{Math.round(item.totalPrice)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Order Summary */}
          {items.length > 0 && (
            <div className="p-6 border-t border-white/10 bg-white/5 backdrop-blur-2xl space-y-3.5 relative z-10">
              {/* Promo code input */}
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Coupon code (e.g. CRAFT20)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-full pl-9 pr-4 py-2 text-xs text-white uppercase focus:outline-none focus:border-blue-400 placeholder-white/40"
                  />
                </div>
                <button
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-xs font-bold text-blue-400 rounded-full border border-white/15 transition cursor-pointer"
                >
                  Apply
                </button>
              </div>

              {appliedCouponMessage && (
                <p className="text-[11px] text-blue-400 font-medium">{appliedCouponMessage}</p>
              )}

              {/* Breakdown in INR */}
              <div className="space-y-1.5 text-xs text-white/60 pt-1">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>
                    <span className="text-white font-mono font-bold">₹{Math.round(subtotal)}</span>
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount ({discountPercent}%)</span>
                    <span>
                      <span className="font-mono font-bold">-₹{Math.round(discountAmount)}</span>
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Standard Shipping</span>
                  <span>
                    {shippingCost === 0 ? (
                      <span className="text-emerald-400 font-semibold">FREE</span>
                    ) : (
                      <span>
                        <span className="text-white font-mono">₹{Math.round(shippingCost)}</span>
                      </span>
                    )}
                  </span>
                </div>
                <div className="flex justify-between items-baseline font-black text-white pt-2 border-t border-white/10">
                  <span>Total Due</span>
                  <div className="text-right">
                    <span className="text-emerald-400 text-lg font-mono">₹{Math.round(finalTotal)}</span>
                  </div>
                </div>
              </div>

              {/* Checkout Trigger */}
              <button
                onClick={() => onProceedToCheckout(discountAmount, couponCode)}
                className="w-full py-3.5 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 hover:opacity-95 text-slate-950 font-extrabold text-sm rounded-full shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <span>Proceed to Checkout (₹{Math.round(finalTotal)})</span>
                <ArrowRight className="w-4 h-4 text-slate-950" />
              </button>

              <div className="flex items-center justify-center gap-3 text-[11px] text-white/40">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-white/40" /> SSL Encrypted
                </span>
                <span>•</span>
                <span>Fast Global Shipping</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
