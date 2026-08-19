import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CartItem, Order, UserProfile, OrderStatus } from '../types';
import { sendOrderConfirmationEmail } from '../services/emailNotification';
import { 
  X, 
  ShieldCheck, 
  CreditCard, 
  Truck, 
  MapPin, 
  CheckCircle2, 
  Lock, 
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Smartphone,
  Home,
  QrCode,
  Zap,
  Copy,
  Check,
  RotateCw,
  Clock,
  ExternalLink,
  Wallet,
  AlertCircle,
  Mail
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReturnToHome?: () => void;
  items: CartItem[];
  discountAmount: number;
  user: UserProfile | null;
  onOrderSuccess: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  onReturnToHome,
  items,
  discountAmount,
  user,
  onOrderSuccess
}) => {
  const [step, setStep] = useState<'shipping' | 'payment' | 'review'>('shipping');
  const [isProcessing, setIsProcessing] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    name: user?.name || 'Alex Morgan',
    email: user?.email || 'alex.morgan@example.com',
    phone: '+91 98765 43210',
    street: user?.addresses[0]?.street || '742 Evergreen Terrace',
    city: user?.addresses[0]?.city || 'Springfield',
    state: user?.addresses[0]?.state || 'OR',
    zipCode: user?.addresses[0]?.zipCode || '97477',
    country: 'India',
    shippingMethod: 'standard', // 'standard' | 'express'
    paymentMethod: 'upi' as 'upi' | 'phonepe' | 'paytm' | 'gpay' | 'credit_card' | 'apple_pay' | 'google_pay' | 'cod',
    cardNumber: '•••• •••• •••• 4242',
    cardExpiry: '09/28',
    cardCvc: '888',
    saveAddress: true
  });

  // UPI State
  const [upiTab, setUpiTab] = useState<'apps' | 'qr' | 'id'>('apps');
  const [selectedUpiApp, setSelectedUpiApp] = useState<'phonepe' | 'paytm' | 'gpay' | 'bhim'>('phonepe');
  const [upiIdInput, setUpiIdInput] = useState('user@ybl');
  const [upiStatus, setUpiStatus] = useState<'idle' | 'request_sent' | 'verified'>('idle');
  const [isVerifyingUpi, setIsVerifyingUpi] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [qrTimer, setQrTimer] = useState(299); // 4:59

  // QR Timer Countdown effect
  useEffect(() => {
    if (!isOpen || step !== 'payment' || formData.paymentMethod !== 'upi' || upiTab !== 'qr') return;
    const interval = setInterval(() => {
      setQrTimer((prev) => (prev > 0 ? prev - 1 : 300));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen, step, formData.paymentMethod, upiTab]);

  // If modal is closed, do not render UI (all hooks must be declared above)
  if (!isOpen) return null;

  const handleReturnHome = () => {
    onClose();
    if (onReturnToHome) {
      onReturnToHome();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Calculations
  const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
  const shippingFee = formData.shippingMethod === 'express' ? 99 : subtotal > 499 ? 0 : 49;
  const finalTotal = Math.max(0, subtotal - discountAmount + shippingFee);
  const finalTotalINR = Math.round(finalTotal);

  // Merchant UPI VPA Details
  const merchantVpa = 'hmw.payments@okhdfcbank';
  const merchantName = 'HMW PVT LTD';
  const upiIntentUri = `upi://pay?pa=${merchantVpa}&pn=${encodeURIComponent(merchantName)}&am=${finalTotalINR}&cu=INR&tn=${encodeURIComponent('HMW PVT LTD Custom Phone Case Order')}`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=6&data=${encodeURIComponent(upiIntentUri)}`;

  const handleCopyUpi = (vpaText: string) => {
    navigator.clipboard.writeText(vpaText);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleSendUpiCollectRequest = () => {
    if (!upiIdInput.includes('@')) return;
    setIsVerifyingUpi(true);
    setUpiStatus('request_sent');
    setTimeout(() => {
      setIsVerifyingUpi(false);
      setUpiStatus('verified');
    }, 2000);
  };

  const handlePlaceOrder = () => {
    setIsProcessing(true);

    setTimeout(() => {
      // Fire confetti celebration
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // Safe fallback
      }

      const trackingNumber = `HMW-${Math.floor(100000 + Math.random() * 900000)}-IN`;
      const orderId = `ORD-${Date.now().toString().slice(-6)}`;
      const now = new Date();
      const estDate = new Date();
      estDate.setDate(estDate.getDate() + (formData.shippingMethod === 'express' ? 2 : 4));

      const newOrder: Order = {
        id: orderId,
        trackingNumber,
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        shippingAddress: {
          street: formData.street,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country
        },
        items: [...items],
        subtotal,
        discount: discountAmount,
        shippingCost: shippingFee,
        total: finalTotal,
        status: 'order_placed',
        carrier: formData.shippingMethod === 'express' ? 'FedEx Priority Air' : 'USPS Ground Advantage',
        estimatedDeliveryDate: estDate.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric'
        }),
        createdAt: now.toISOString(),
        paymentMethod: formData.paymentMethod,
        timeline: [
          {
            status: 'order_placed',
            title: 'Order Confirmed',
            description: 'Your custom phone cover order has been securely received by our studio.',
            timestamp: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            completed: true,
            current: true
          },
          {
            status: 'design_verified',
            title: 'Digital Proofing & Calibration',
            description: 'Automated 1200 DPI vector rendering and color gamut verification.',
            timestamp: 'Pending',
            completed: false
          },
          {
            status: 'uv_printing',
            title: 'Precision UV Laser Printing',
            description: 'Direct-to-substrate 6-color Japanese Mimaki UV curing process.',
            timestamp: 'Pending',
            completed: false
          },
          {
            status: 'quality_checked',
            title: 'Drop & Alignment Inspection',
            description: 'MagSafe magnetic strength check and scratch-resistant topcoat bake.',
            timestamp: 'Pending',
            completed: false
          },
          {
            status: 'shipped',
            title: 'Handed to Carrier',
            description: 'Package scanned at automated sorting facility.',
            timestamp: 'Pending',
            completed: false
          },
          {
            status: 'delivered',
            title: 'Delivered to Doorstep',
            description: 'Safe arrival at recipient address.',
            timestamp: 'Pending',
            completed: false
          }
        ]
      };

      // Automatically dispatch order confirmation email to customer's email address
      sendOrderConfirmationEmail(newOrder);

      setIsProcessing(false);
      onOrderSuccess(newOrder);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/75 backdrop-blur-md" onClick={onClose}></div>

      {/* Modal Container */}
      <div className="relative w-full max-w-3xl bg-slate-950/80 backdrop-blur-2xl border border-white/10 rounded-[32px] shadow-2xl overflow-hidden text-white z-10 my-8">
        {/* Ambient Glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Header with Stepper */}
        <div className="p-6 border-b border-white/10 bg-white/5 flex items-center justify-between relative z-10">
          <div>
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-blue-400" />
              <h3 className="text-xl font-bold text-white tracking-tight">Express Secure Checkout</h3>
            </div>
            <p className="text-xs text-white/50 mt-0.5">256-bit encrypted custom manufacturing gateway</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleReturnHome}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 hover:text-white border border-blue-400/30 text-xs font-bold backdrop-blur-md transition cursor-pointer"
              title="Return to Home Page"
            >
              <Home className="w-4 h-4 text-blue-400" />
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

        {/* Step Indicator & Dual Currency Live Bar */}
        <div className="px-6 py-2.5 bg-white/5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs relative z-10">
          <div className="flex items-center gap-3">
            <div
              className={`flex items-center gap-1.5 font-bold ${
                step === 'shipping' ? 'text-blue-400' : 'text-white/40'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-[10px] font-black">
                1
              </span>
              <span>Shipping</span>
            </div>
            <div className="w-4 sm:w-6 h-px bg-white/10"></div>
            <div
              className={`flex items-center gap-1.5 font-bold ${
                step === 'payment' ? 'text-blue-400' : 'text-white/40'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${
                  step === 'payment' || step === 'review'
                    ? 'bg-blue-500 text-white'
                    : 'bg-white/10 text-white/40'
                }`}
              >
                2
              </span>
              <span>Payment</span>
            </div>
            <div className="w-4 sm:w-6 h-px bg-white/10"></div>
            <div
              className={`flex items-center gap-1.5 font-bold ${
                step === 'review' ? 'text-blue-400' : 'text-white/40'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${
                  step === 'review' ? 'bg-blue-500 text-white' : 'bg-white/10 text-white/40'
                }`}
              >
                3
              </span>
              <span>Review</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
            <span className="text-[10px] text-white/50 font-medium uppercase tracking-wider">Due:</span>
            <span className="font-extrabold font-mono text-emerald-400 text-xs">₹{finalTotalINR}</span>
            <span className="text-[10px] text-white/40 font-mono">(${finalTotal.toFixed(2)})</span>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto relative z-10">
          {/* STEP 1: SHIPPING ADDRESS */}
          {step === 'shipping' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-blue-400" />
                  Delivery Destination
                </h4>
                <span className="text-[11px] text-white/60">
                  {items.length} {items.length === 1 ? 'case' : 'cases'} • <span className="text-emerald-400 font-bold font-mono">₹{finalTotalINR} (${finalTotal.toFixed(2)})</span>
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] text-white/50 block mb-1">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs text-white focus:outline-none focus:border-blue-400 backdrop-blur-md"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-white/50 block mb-1">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs text-white focus:outline-none focus:border-blue-400 backdrop-blur-md"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-[11px] text-white/50 block mb-1">Street Address</label>
                  <input
                    type="text"
                    value={formData.street}
                    onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs text-white focus:outline-none focus:border-blue-400 backdrop-blur-md"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-white/50 block mb-1">City</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs text-white focus:outline-none focus:border-blue-400 backdrop-blur-md"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] text-white/50 block mb-1">State / Prov</label>
                    <input
                      type="text"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs text-white focus:outline-none focus:border-blue-400 backdrop-blur-md"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-white/50 block mb-1">Zip Code</label>
                    <input
                      type="text"
                      value={formData.zipCode}
                      onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs text-white focus:outline-none focus:border-blue-400 backdrop-blur-md"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Speed Options with Dual Currency */}
              <div className="pt-3">
                <label className="text-[11px] font-semibold uppercase tracking-wider text-white/50 block mb-2">
                  Select Shipping Speed
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div
                    onClick={() => setFormData({ ...formData, shippingMethod: 'standard' })}
                    className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between backdrop-blur-md ${
                      formData.shippingMethod === 'standard'
                        ? 'bg-white/15 border-blue-400 ring-1 ring-blue-400'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Truck className="w-4 h-4 text-blue-400" />
                      <div>
                        <p className="text-xs font-bold text-white">Standard Delivery</p>
                        <p className="text-[10px] text-white/50">3 - 5 business days</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-emerald-400 block">
                        {subtotal > 499 ? 'FREE' : '₹49'}
                      </span>
                    </div>
                  </div>

                  <div
                    onClick={() => setFormData({ ...formData, shippingMethod: 'express' })}
                    className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between backdrop-blur-md ${
                      formData.shippingMethod === 'express'
                        ? 'bg-white/15 border-blue-400 ring-1 ring-blue-400'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Sparkles className="w-4 h-4 text-purple-400" />
                      <div>
                        <p className="text-xs font-bold text-white">Priority Express Air</p>
                        <p className="text-[10px] text-white/50">1 - 2 business days</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-blue-400 block">₹99</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: PAYMENT METHOD */}
          {step === 'payment' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-blue-400" />
                  Select Payment Method
                </h4>
                <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                  <Zap className="w-3 h-3" />
                  Total: ₹{finalTotalINR} (${finalTotal.toFixed(2)})
                </span>
              </div>

              {/* Payment Method Selector Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {/* 1. UPI / QR / Apps */}
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'upi' })}
                  className={`p-3 rounded-2xl border transition flex flex-col items-center justify-center gap-1 cursor-pointer text-center relative ${
                    formData.paymentMethod === 'upi'
                      ? 'bg-gradient-to-br from-indigo-900/60 via-purple-900/60 to-blue-900/60 border-blue-400 ring-2 ring-blue-400 shadow-lg text-white font-bold'
                      : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="absolute -top-2 right-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-[9px] font-extrabold px-1.5 py-0.2 rounded-full uppercase tracking-wider shadow">
                    Popular
                  </span>
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span className="text-xs">UPI / Apps / QR</span>
                  <span className="text-[9px] text-white/50">PhonePe, Paytm, GPay</span>
                </button>

                {/* 2. Credit / Debit Cards */}
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'credit_card' })}
                  className={`p-3 rounded-2xl border transition flex flex-col items-center justify-center gap-1 cursor-pointer text-center ${
                    formData.paymentMethod === 'credit_card'
                      ? 'bg-white/15 border-blue-400 ring-2 ring-blue-400 text-white font-bold'
                      : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-blue-400" />
                  <span className="text-xs">Debit / Card</span>
                  <span className="text-[9px] text-white/50">Visa, RuPay, Master</span>
                </button>

                {/* 3. Apple / Google Wallet */}
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'apple_pay' })}
                  className={`p-3 rounded-2xl border transition flex flex-col items-center justify-center gap-1 cursor-pointer text-center ${
                    formData.paymentMethod === 'apple_pay'
                      ? 'bg-white/15 border-blue-400 ring-2 ring-blue-400 text-white font-bold'
                      : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Smartphone className="w-4 h-4 text-purple-400" />
                  <span className="text-xs">Mobile Wallet</span>
                  <span className="text-[9px] text-white/50">Apple / GPay Card</span>
                </button>

                {/* 4. Cash on Delivery */}
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                  className={`p-3 rounded-2xl border transition flex flex-col items-center justify-center gap-1 cursor-pointer text-center ${
                    formData.paymentMethod === 'cod'
                      ? 'bg-white/15 border-blue-400 ring-2 ring-blue-400 text-white font-bold'
                      : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Truck className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs">Cash on Delivery</span>
                  <span className="text-[9px] text-white/50">Pay at Doorstep</span>
                </button>
              </div>

              {/* UPI INTEGRATED PAYMENT MODULE */}
              {formData.paymentMethod === 'upi' && (
                <div className="bg-white/5 rounded-2xl border border-white/10 p-4 space-y-4 backdrop-blur-xl">
                  {/* UPI Sub-Tabs */}
                  <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10">
                    <button
                      type="button"
                      onClick={() => setUpiTab('apps')}
                      className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                        upiTab === 'apps'
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                          : 'text-white/60 hover:text-white'
                      }`}
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>Direct UPI Apps</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setUpiTab('qr')}
                      className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                        upiTab === 'qr'
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                          : 'text-white/60 hover:text-white'
                      }`}
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      <span>Scan QR Code</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setUpiTab('id')}
                      className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                        upiTab === 'id'
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                          : 'text-white/60 hover:text-white'
                      }`}
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>Enter UPI ID</span>
                    </button>
                  </div>

                  {/* 1. DIRECT UPI APPS (PhonePe, Paytm, Google Pay, BHIM) */}
                  {upiTab === 'apps' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs text-white/70">
                        <span>Select your UPI App for 1-Tap Payment:</span>
                        <span className="font-bold text-white font-mono">₹{finalTotalINR}</span>
                      </div>

                      {/* App Option Cards */}
                      <div className="grid grid-cols-2 gap-2.5">
                        {/* PhonePe */}
                        <div
                          onClick={() => setSelectedUpiApp('phonepe')}
                          className={`p-3 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                            selectedUpiApp === 'phonepe'
                              ? 'bg-purple-950/60 border-purple-400 ring-2 ring-purple-400/80 shadow-lg'
                              : 'bg-white/5 border-white/10 hover:bg-white/10'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl bg-[#5f259f] flex items-center justify-center font-bold text-white text-base shadow">
                              पे
                            </div>
                            <div>
                              <p className="text-xs font-bold text-white">PhonePe</p>
                              <p className="text-[10px] text-white/50">Instant 1-Click</p>
                            </div>
                          </div>
                          {selectedUpiApp === 'phonepe' && (
                            <CheckCircle2 className="w-4 h-4 text-purple-400" />
                          )}
                        </div>

                        {/* Paytm */}
                        <div
                          onClick={() => setSelectedUpiApp('paytm')}
                          className={`p-3 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                            selectedUpiApp === 'paytm'
                              ? 'bg-sky-950/60 border-sky-400 ring-2 ring-sky-400/80 shadow-lg'
                              : 'bg-white/5 border-white/10 hover:bg-white/10'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl bg-[#002e6e] border border-sky-400/30 flex items-center justify-center font-extrabold text-sky-300 text-xs shadow">
                              Paytm
                            </div>
                            <div>
                              <p className="text-xs font-bold text-white">Paytm UPI</p>
                              <p className="text-[10px] text-white/50">Fast & Secure</p>
                            </div>
                          </div>
                          {selectedUpiApp === 'paytm' && (
                            <CheckCircle2 className="w-4 h-4 text-sky-400" />
                          )}
                        </div>

                        {/* Google Pay */}
                        <div
                          onClick={() => setSelectedUpiApp('gpay')}
                          className={`p-3 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                            selectedUpiApp === 'gpay'
                              ? 'bg-blue-950/60 border-blue-400 ring-2 ring-blue-400/80 shadow-lg'
                              : 'bg-white/5 border-white/10 hover:bg-white/10'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl bg-slate-900 border border-white/20 flex items-center justify-center font-bold text-xs text-white shadow">
                              <span className="text-blue-400">G</span>
                              <span className="text-emerald-400">P</span>
                              <span className="text-amber-400">a</span>
                              <span className="text-rose-400">y</span>
                            </div>
                            <div>
                              <p className="text-xs font-bold text-white">Google Pay</p>
                              <p className="text-[10px] text-white/50">Tez Transfer</p>
                            </div>
                          </div>
                          {selectedUpiApp === 'gpay' && (
                            <CheckCircle2 className="w-4 h-4 text-blue-400" />
                          )}
                        </div>

                        {/* BHIM / Other UPI */}
                        <div
                          onClick={() => setSelectedUpiApp('bhim')}
                          className={`p-3 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                            selectedUpiApp === 'bhim'
                              ? 'bg-amber-950/60 border-amber-400 ring-2 ring-amber-400/80 shadow-lg'
                              : 'bg-white/5 border-white/10 hover:bg-white/10'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-600 to-emerald-600 flex items-center justify-center font-black text-white text-[11px] shadow">
                              UPI
                            </div>
                            <div>
                              <p className="text-xs font-bold text-white">Other UPI</p>
                              <p className="text-[10px] text-white/50">BHIM / CRED / All</p>
                            </div>
                          </div>
                          {selectedUpiApp === 'bhim' && (
                            <CheckCircle2 className="w-4 h-4 text-amber-400" />
                          )}
                        </div>
                      </div>

                      {/* Primary Direct Pay Action Button */}
                      <div className="pt-2 space-y-2">
                        <a
                          href={upiIntentUri}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => {
                            setUpiStatus('request_sent');
                            setTimeout(() => setUpiStatus('verified'), 3500);
                          }}
                          className={`w-full py-3.5 px-4 rounded-full font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition cursor-pointer text-white ${
                            selectedUpiApp === 'phonepe'
                              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-purple-500/25'
                              : selectedUpiApp === 'paytm'
                              ? 'bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 shadow-sky-500/25'
                              : selectedUpiApp === 'gpay'
                              ? 'bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 shadow-blue-500/25'
                              : 'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 shadow-amber-500/25'
                          }`}
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>
                            Pay ₹{finalTotalINR} via {selectedUpiApp === 'phonepe' ? 'PhonePe' : selectedUpiApp === 'paytm' ? 'Paytm' : selectedUpiApp === 'gpay' ? 'Google Pay' : 'Any UPI App'}
                          </span>
                        </a>

                        <div className="flex items-center justify-between text-[11px] text-white/50 px-1">
                          <span className="flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                            NPCI & Bank 256-bit Secure
                          </span>
                          <button
                            type="button"
                            onClick={() => setUpiStatus('verified')}
                            className="text-blue-400 hover:text-blue-300 font-semibold cursor-pointer underline"
                          >
                            Simulate Auto-Approval
                          </button>
                        </div>
                      </div>

                      {/* Live Status indicator */}
                      {upiStatus === 'request_sent' && (
                        <div className="p-3 bg-amber-500/10 border border-amber-400/30 rounded-xl text-xs text-amber-300 flex items-center gap-2">
                          <RotateCw className="w-4 h-4 animate-spin text-amber-400 shrink-0" />
                          <span>Approve payment in your {selectedUpiApp.toUpperCase()} app. Verifying automatically...</span>
                        </div>
                      )}

                      {upiStatus === 'verified' && (
                        <div className="p-3 bg-emerald-500/10 border border-emerald-400/30 rounded-xl text-xs text-emerald-300 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span className="font-bold">UPI Payment of ₹{finalTotalINR} Verified!</span>
                          </div>
                          <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-mono">
                            UTR: {Math.floor(100000000000 + Math.random() * 900000000000)}
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* 2. SCAN DYNAMIC QR CODE */}
                  {upiTab === 'qr' && (
                    <div className="flex flex-col items-center text-center space-y-3 py-1">
                      <div className="bg-white p-3 rounded-2xl shadow-xl border border-white/20 relative group">
                        <img
                          src={qrCodeUrl}
                          alt="UPI Payment QR Code"
                          className="w-44 h-44 object-contain rounded-lg"
                        />
                        <div className="mt-1 flex items-center justify-center gap-1.5 text-[10px] font-bold text-slate-800">
                          <span className="text-purple-700">PhonePe</span> • <span className="text-sky-700">Paytm</span> • <span className="text-blue-700">GPay</span> • <span className="text-emerald-700">BHIM</span>
                        </div>
                      </div>

                      <div>
                        <p className="text-sm font-bold text-white flex items-center justify-center gap-1.5">
                          <span>Pay Exactly</span>
                          <span className="text-emerald-400 text-base font-mono">₹{finalTotalINR}</span>
                          <span className="text-white/40 text-xs">(${finalTotal.toFixed(2)})</span>
                        </p>
                        <p className="text-xs text-white/50 mt-0.5">
                          Scan using any UPI App (PhonePe, Paytm, Google Pay, CRED)
                        </p>
                      </div>

                      {/* VPA Copy Pill */}
                      <div className="flex items-center gap-2 bg-black/40 border border-white/10 px-3 py-1.5 rounded-full text-xs text-white/80">
                        <span className="text-white/50">UPI ID:</span>
                        <span className="font-mono font-bold text-blue-300">{merchantVpa}</span>
                        <button
                          type="button"
                          onClick={() => handleCopyUpi(merchantVpa)}
                          className="p-1 hover:bg-white/10 rounded-full transition cursor-pointer text-white/70 hover:text-white"
                          title="Copy UPI ID"
                        >
                          {copiedUpi ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>

                      {/* Timer & Confirm Action */}
                      <div className="w-full flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                        <div className="flex items-center gap-1.5 text-amber-400">
                          <Clock className="w-3.5 h-3.5" />
                          <span className="font-mono">
                            Expires in {Math.floor(qrTimer / 60)}:{(qrTimer % 60).toString().padStart(2, '0')}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setUpiStatus('verified');
                            setStep('review');
                          }}
                          className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-full text-xs shadow-md transition cursor-pointer flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>I Have Paid</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* 3. ENTER CUSTOM UPI ID (VPA) */}
                  {upiTab === 'id' && (
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs text-white/70 block mb-1">
                          Enter your UPI ID / Virtual Payment Address:
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="e.g. yourname@ybl or mobile@paytm"
                            value={upiIdInput}
                            onChange={(e) => setUpiIdInput(e.target.value)}
                            className="flex-1 bg-black/40 border border-white/15 rounded-full px-4 py-2 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-blue-400 font-mono"
                          />
                          <button
                            type="button"
                            onClick={handleSendUpiCollectRequest}
                            disabled={isVerifyingUpi || !upiIdInput.includes('@')}
                            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-full transition disabled:opacity-50 cursor-pointer shadow-md"
                          >
                            {isVerifyingUpi ? 'Sending...' : 'Request Pay'}
                          </button>
                        </div>
                      </div>

                      {/* Quick Handle Chips */}
                      <div>
                        <span className="text-[10px] text-white/50 block mb-1.5">Common Handles:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {['@ybl', '@paytm', '@oksbi', '@okhdfcbank', '@okicici', '@axl', '@ibl'].map((handle) => (
                            <button
                              key={handle}
                              type="button"
                              onClick={() => {
                                const base = upiIdInput.split('@')[0] || 'user';
                                setUpiIdInput(`${base}${handle}`);
                              }}
                              className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-white/80 transition cursor-pointer"
                            >
                              {handle}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Status Feedback */}
                      {upiStatus === 'request_sent' && (
                        <div className="p-3.5 bg-blue-500/10 border border-blue-400/30 rounded-2xl text-xs text-blue-200 space-y-1">
                          <p className="font-bold flex items-center gap-1.5">
                            <RotateCw className="w-3.5 h-3.5 animate-spin text-blue-400" />
                            Collect Request Sent to {upiIdInput}
                          </p>
                          <p className="text-[11px] text-white/60">
                            Open PhonePe, Paytm or your UPI app and enter your 4/6-digit UPI PIN to approve.
                          </p>
                        </div>
                      )}

                      {upiStatus === 'verified' && (
                        <div className="p-3 bg-emerald-500/10 border border-emerald-400/30 rounded-xl text-xs text-emerald-300 flex items-center justify-between">
                          <span className="font-bold flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            Payment Approved by {upiIdInput}!
                          </span>
                          <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-mono">
                            Verified
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Live Credit Card Visual Simulation */}
              {formData.paymentMethod === 'credit_card' && (
                <div className="space-y-3">
                  <div className="bg-gradient-to-tr from-slate-900 via-indigo-950 to-blue-950/80 p-5 rounded-[24px] border border-white/15 shadow-2xl max-w-sm mx-auto space-y-4 backdrop-blur-xl">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] uppercase font-bold text-blue-400 tracking-widest">
                        CoverCraft Card
                      </span>
                      <CreditCard className="w-5 h-5 text-white/60" />
                    </div>
                    <div className="text-base font-mono tracking-widest text-white">
                      {formData.cardNumber}
                    </div>
                    <div className="flex justify-between text-xs text-white/60">
                      <div>
                        <span className="text-[9px] block">CARD HOLDER</span>
                        <span className="font-bold text-white uppercase">{formData.name}</span>
                      </div>
                      <div>
                        <span className="text-[9px] block">EXPIRES</span>
                        <span className="font-bold text-white">{formData.cardExpiry}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 max-w-sm mx-auto">
                    <div>
                      <label className="text-[10px] text-white/50 block mb-0.5">Exp Date</label>
                      <input
                        type="text"
                        value={formData.cardExpiry}
                        onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-white/50 block mb-0.5">CVC / CVV</label>
                      <input
                        type="text"
                        value={formData.cardCvc}
                        onChange={(e) => setFormData({ ...formData, cardCvc: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-xs text-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {formData.paymentMethod === 'apple_pay' && (
                <div className="p-6 text-center bg-white/5 rounded-2xl border border-white/10 space-y-2 backdrop-blur-md">
                  <p className="text-sm font-bold text-white flex items-center justify-center gap-1.5">
                    <Smartphone className="w-4 h-4 text-purple-400" />
                    Biometric Touch / Face ID Ready
                  </p>
                  <p className="text-xs text-white/50">
                    Your Apple Wallet / Google Pay default card will be charged upon final order confirmation.
                  </p>
                </div>
              )}

              {formData.paymentMethod === 'cod' && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-400/20 rounded-2xl text-xs text-emerald-300 backdrop-blur-md">
                  Pay with cash or UPI QR upon delivery directly to the courier delivery executive.
                </div>
              )}
            </div>
          )}

          {/* STEP 3: REVIEW & ORDER SUMMARY */}
          {step === 'review' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Final Order Review
              </h4>

              {/* Items recap */}
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-between text-xs backdrop-blur-md"
                  >
                    <div>
                      <p className="font-bold text-white">{item.design.title || 'Custom Phone Cover'}</p>
                      <p className="text-white/50">
                        {item.model.name} • {item.finish.name} (Qty: {item.quantity})
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-emerald-400 font-mono block">₹{Math.round(item.totalPrice)}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery & Payment Method Recap */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-xs space-y-1 backdrop-blur-md">
                  <p className="font-bold text-white flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-blue-400" />
                    Shipping to:
                  </p>
                  <p className="text-white/80">
                    {formData.name} ({formData.phone})
                  </p>
                  <p className="text-white/50">
                    {formData.street}, {formData.city}, {formData.state} {formData.zipCode}
                  </p>
                </div>

                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-xs space-y-1 backdrop-blur-md">
                  <p className="font-bold text-white flex items-center gap-1.5">
                    <CreditCard className="w-3.5 h-3.5 text-purple-400" />
                    Payment Method:
                  </p>
                  <p className="text-white/90 font-semibold">
                    {formData.paymentMethod === 'upi' ? (
                      <span className="text-emerald-400 flex items-center gap-1">
                        <Zap className="w-3 h-3" />
                        UPI Instant ({selectedUpiApp === 'phonepe' ? 'PhonePe' : selectedUpiApp === 'paytm' ? 'Paytm' : selectedUpiApp === 'gpay' ? 'Google Pay' : 'UPI QR / ID'})
                      </span>
                    ) : formData.paymentMethod === 'credit_card' ? (
                      <span>Card ending in 4242</span>
                    ) : formData.paymentMethod === 'apple_pay' ? (
                      <span>Apple / Google Wallet</span>
                    ) : (
                      <span>Cash on Delivery</span>
                    )}
                  </p>
                  <p className="text-[10px] text-white/50">
                    {formData.paymentMethod === 'upi' ? 'Zero processing fees • Instant UV queue' : 'Secure 256-bit encrypted checkout'}
                  </p>
                </div>
              </div>

              {/* Email Confirmation Notice */}
              <div className="p-3.5 bg-gradient-to-r from-blue-900/30 to-indigo-900/30 border border-blue-400/30 rounded-2xl flex items-center gap-3 text-xs">
                <div className="w-8 h-8 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-blue-300" />
                </div>
                <div>
                  <p className="font-bold text-white">Instant Order Confirmation Email</p>
                  <p className="text-[11px] text-blue-200/80">
                    A receipt, itemized specs, and carrier tracking link will be automatically dispatched to <strong className="text-white font-mono">{formData.email}</strong> upon placing order.
                  </p>
                </div>
              </div>

              {/* Total Summary */}
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-xs space-y-1.5 backdrop-blur-md">
                <div className="flex justify-between text-white/50">
                  <span>Subtotal</span>
                  <span className="text-white font-mono font-bold">₹{Math.round(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Promo Discount</span>
                    <span className="font-mono font-bold">-₹{Math.round(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-white/50">
                  <span>Shipping</span>
                  <span>{shippingFee === 0 ? <span className="text-emerald-400 font-semibold">FREE</span> : <span className="text-white font-mono">₹{shippingFee}</span>}</span>
                </div>
                <div className="flex justify-between items-baseline font-black text-white pt-2 border-t border-white/10">
                  <span>Total Amount Due</span>
                  <div className="text-right">
                    <span className="text-emerald-400 text-lg font-mono">₹{finalTotalINR}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="p-6 border-t border-white/10 bg-white/5 flex items-center justify-between relative z-10">
          {step !== 'shipping' ? (
            <button
              onClick={() => setStep(step === 'review' ? 'payment' : 'shipping')}
              className="px-4 py-2 text-xs font-semibold text-white/70 hover:text-white flex items-center gap-1.5 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          ) : (
            <div></div>
          )}

          {step !== 'review' ? (
            <button
              onClick={() => setStep(step === 'shipping' ? 'payment' : 'review')}
              className="px-6 py-2.5 bg-white hover:bg-white/90 text-slate-950 font-bold text-xs rounded-full shadow-lg shadow-white/10 transition flex items-center gap-1.5 cursor-pointer"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4 text-blue-600" />
            </button>
          ) : (
            <button
              onClick={handlePlaceOrder}
              disabled={isProcessing}
              className="px-8 py-3 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 hover:opacity-95 text-slate-950 font-extrabold text-sm rounded-full shadow-xl shadow-emerald-500/20 transition flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isProcessing ? (
                <span>Submitting to UV Production...</span>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-slate-950" />
                  <span>Place Order (₹{finalTotalINR})</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
