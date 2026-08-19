import React, { useState } from 'react';
import { Order, OrderStatus } from '../types';
import { ReceiptModal } from './ReceiptModal';
import { EmailNotificationModal } from './EmailNotificationModal';
import { downloadReceiptAsHtml } from '../services/receiptDownload';
import { 
  X, 
  Truck, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Sparkles, 
  Copy, 
  Check, 
  ShieldCheck, 
  Package, 
  ChevronRight,
  Printer,
  Home,
  ArrowLeft,
  FileText,
  Mail,
  Send,
  Download
} from 'lucide-react';

interface OrderTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
  onAdvanceOrderStatus?: (orderId: string, nextStatus: OrderStatus) => void;
}

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({
  isOpen,
  onClose,
  order,
  onAdvanceOrderStatus
}) => {
  const [copied, setCopied] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);

  if (!isOpen || !order) return null;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const statusSteps: Array<{ key: OrderStatus; label: string; sub: string }> = [
    { key: 'order_placed', label: 'Order Confirmed', sub: 'Received & Queued' },
    { key: 'design_verified', label: 'Digital Proofing', sub: '1200 DPI Raster Cured' },
    { key: 'uv_printing', label: 'Precision UV Print', sub: 'Direct Substrate Coating' },
    { key: 'quality_checked', label: 'Inspection & MagSafe', sub: '15ft Drop Alignment Check' },
    { key: 'shipped', label: 'Carrier In Transit', sub: 'Dispatched via Express' },
    { key: 'delivered', label: 'Delivered', sub: 'Signed at Doorstep' }
  ];

  const getStepIndex = (st: OrderStatus) => {
    const idx = statusSteps.findIndex((s) => s.key === st);
    return idx >= 0 ? idx : 0;
  };

  const currentStepIdx = getStepIndex(order.status);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/75 backdrop-blur-md" onClick={onClose}></div>

      {/* Modal Container */}
      <div className="relative w-full max-w-3xl bg-slate-950/85 backdrop-blur-2xl border border-white/10 rounded-[32px] shadow-2xl overflow-hidden text-white z-10 my-8 flex flex-col">
        {/* Ambient Glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 bg-white/5 flex items-center justify-between relative z-10 sticky top-0 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-blue-400 backdrop-blur-md shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">Live Order Tracker</h3>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  REAL-TIME
                </span>
              </div>
              <p className="text-xs text-white/50 mt-0.5">Order ID: {order.id}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => downloadReceiptAsHtml(order)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition cursor-pointer shadow-sm"
              title="Download Official Tax Invoice (.html)"
            >
              <Download className="w-3.5 h-3.5 text-white" />
              <span className="hidden sm:inline">Download</span>
            </button>

            <button
              onClick={() => setShowEmailModal(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/30 text-xs font-bold backdrop-blur-md transition cursor-pointer shadow-sm"
              title="View Confirmation Email"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Email Sent</span>
            </button>

            <button
              onClick={() => setShowReceipt(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs font-bold backdrop-blur-md transition cursor-pointer shadow-sm"
              title="View & Print Official Receipt"
            >
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden sm:inline">Receipt</span>
            </button>

            <button
              onClick={onClose}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 hover:text-white border border-blue-400/30 text-xs font-bold backdrop-blur-md transition cursor-pointer shadow-sm"
              title="Return to Home Page"
            >
              <Home className="w-4 h-4 text-blue-400" />
              <span className="hidden sm:inline">Homepage</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-white/70 hover:text-white border border-white/10 transition cursor-pointer"
              title="Close Modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Email Dispatch Alert Banner */}
        <div className="px-6 py-2.5 bg-gradient-to-r from-emerald-950/40 via-teal-950/30 to-blue-950/40 border-b border-emerald-500/20 flex flex-wrap items-center justify-between gap-2 text-xs backdrop-blur-md">
          <div className="flex items-center gap-2 text-emerald-300">
            <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>
              Confirmation message & tax invoice emailed to <strong className="text-white font-mono">{order.customerEmail}</strong>
            </span>
          </div>
          <button
            onClick={() => setShowEmailModal(true)}
            className="text-[11px] font-bold text-emerald-400 hover:text-emerald-300 underline underline-offset-2 flex items-center gap-1 cursor-pointer"
          >
            <span>View / Resend Email</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        {/* Tracking Code Bar */}
        <div className="px-6 py-4 bg-white/5 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10 backdrop-blur-md">
          <div>
            <span className="text-[10px] text-white/50 uppercase tracking-widest block font-bold">
              Carrier Tracking Number ({order.carrier})
            </span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-base font-mono font-bold text-blue-300">{order.trackingNumber}</span>
              <button
                onClick={() => handleCopy(order.trackingNumber)}
                className="p-1.5 bg-white/10 hover:bg-white/20 rounded-full text-white/70 hover:text-white transition cursor-pointer"
                title="Copy tracking number"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <span className="text-[10px] text-white/50 uppercase tracking-widest block font-bold">
              Estimated Delivery
            </span>
            <span className="text-sm font-bold text-white flex items-center gap-1.5 justify-start sm:justify-end mt-0.5">
              <Clock className="w-4 h-4 text-emerald-400" />
              {order.estimatedDeliveryDate}
            </span>
          </div>
        </div>

        {/* Interactive Stepper Visualizer */}
        <div className="p-6 space-y-6 relative z-10">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-white/50">
              <span className="font-bold text-white">Manufacturing & Transit Timeline</span>
              <span>Stage {currentStepIdx + 1} of {statusSteps.length}</span>
            </div>

            <div className="relative">
              {/* Progress Line */}
              <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-white/10"></div>
              <div
                className="absolute left-4 top-4 w-0.5 bg-blue-400 transition-all duration-500"
                style={{ height: `${(currentStepIdx / (statusSteps.length - 1)) * 100}%` }}
              ></div>

              {/* Steps */}
              <div className="space-y-5">
                {statusSteps.map((step, idx) => {
                  const isPast = idx < currentStepIdx;
                  const isCurrent = idx === currentStepIdx;
                  const isFuture = idx > currentStepIdx;

                  return (
                    <div key={step.key} className="flex items-start gap-4 relative">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all ${
                          isPast
                            ? 'bg-blue-500 text-white shadow-md'
                            : isCurrent
                            ? 'bg-blue-500 text-white ring-4 ring-blue-400/20 animate-pulse'
                            : 'bg-white/10 text-white/40 border border-white/10'
                        }`}
                      >
                        {isPast ? <Check className="w-4 h-4" /> : idx + 1}
                      </div>

                      <div className="flex-1 pt-1">
                        <div className="flex items-center justify-between">
                          <h4
                            className={`text-sm font-bold ${
                              isCurrent ? 'text-blue-400' : isPast ? 'text-white' : 'text-white/40'
                            }`}
                          >
                            {step.label}
                          </h4>
                          {isCurrent && (
                            <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
                              IN PROGRESS
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-white/50 mt-0.5">{step.sub}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Advance Simulation Controls */}
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-xs text-white/70">
                Studio Workflow Simulator: Preview next status step
              </span>
            </div>

            <button
              onClick={() => {
                const nextIdx = (currentStepIdx + 1) % statusSteps.length;
                onAdvanceOrderStatus?.(order.id, statusSteps[nextIdx].key);
              }}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-xs font-semibold text-white rounded-full border border-white/15 transition cursor-pointer"
            >
              Advance Step ➔
            </button>
          </div>

          {/* Delivery Address & Order Receipt Recap */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-xs space-y-1 backdrop-blur-md">
              <span className="text-white/50 block font-semibold flex items-center justify-between">
                <span>Delivery Address</span>
                <span className="text-[10px] text-blue-400 font-mono">ID: {order.id.slice(0, 8)}</span>
              </span>
              <p className="font-bold text-white">{order.customerName}</p>
              <p className="text-white/80">{order.shippingAddress.street}</p>
              <p className="text-white/50">
                {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
              </p>
            </div>

            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-xs space-y-2 backdrop-blur-md">
              <span className="text-white/50 block font-semibold">Payment & Order Summary</span>
              
              {/* Itemized list */}
              <div className="space-y-1 max-h-24 overflow-y-auto pr-1">
                {order.items.map((item, i) => (
                  <div key={i} className="flex justify-between text-white/80 text-[11px]">
                    <span className="truncate pr-2">{item.design.title || 'Custom Case'} ({item.model.name}) x{item.quantity}</span>
                    <span className="font-mono text-emerald-400 shrink-0">
                      ₹{Math.round(item.totalPrice)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between text-white/70 text-xs pt-1 border-t border-white/10">
                <span>Subtotal</span>
                <span className="font-mono text-white">
                  ₹{Math.round(order.subtotal)}
                </span>
              </div>

              <div className="flex justify-between text-white/80 text-xs">
                <span>Payment Method</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  {order.paymentMethod === 'upi' || order.paymentMethod === 'phonepe' || order.paymentMethod === 'paytm' || order.paymentMethod === 'gpay'
                    ? 'UPI Instant (Verified)'
                    : order.paymentMethod === 'credit_card'
                    ? 'Credit / Debit Card'
                    : order.paymentMethod === 'apple_pay'
                    ? 'Apple / GPay Wallet'
                    : 'Cash on Delivery'}
                </span>
              </div>

              <div className="flex justify-between font-bold text-white pt-1.5 border-t border-white/10 items-baseline">
                <span>Total Paid</span>
                <div className="text-right">
                  <span className="text-emerald-400 font-mono text-sm">₹{Math.round(order.total)}</span>
                </div>
              </div>

              {/* View Tax Invoice Trigger */}
              <button
                onClick={() => setShowReceipt(true)}
                className="w-full mt-2 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl border border-white/15 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                <FileText className="w-3.5 h-3.5 text-blue-400" />
                <span>View & Print Official Tax Invoice</span>
              </button>
            </div>
          </div>
          {/* Primary Return to Home Button */}
          <div className="pt-2">
            <button
              onClick={onClose}
              className="w-full py-3.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm rounded-full shadow-lg shadow-blue-500/25 transition cursor-pointer flex items-center justify-center gap-2 group"
            >
              <Home className="w-4 h-4 group-hover:scale-110 transition" />
              <span>Return to Homepage / Design Studio</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-white/5 flex flex-wrap items-center justify-between gap-3 text-xs text-white/50 relative z-10">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            CoverCraft 100% Quality & Print Guarantee
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => downloadReceiptAsHtml(order)}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold shadow-md transition cursor-pointer"
              title="Download Official Tax Invoice (.html)"
            >
              <Download className="w-3.5 h-3.5 text-white" />
              <span>Download Receipt</span>
            </button>
            <button
              onClick={() => setShowEmailModal(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 hover:text-white rounded-full border border-emerald-400/30 transition cursor-pointer font-semibold"
              title="View Confirmation Email"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-400" />
              <span>Email Confirmation</span>
            </button>
            <button
              onClick={() => setShowReceipt(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full border border-white/15 transition cursor-pointer font-semibold"
            >
              <Printer className="w-3.5 h-3.5 text-blue-400" />
              <span>Print / View</span>
            </button>
            <button
              onClick={onClose}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 hover:text-white rounded-full border border-blue-400/30 transition cursor-pointer font-semibold"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
          </div>
        </div>

        {/* Floating Quick Return to Home Button on Mobile */}
        <div className="sticky bottom-3 z-30 px-4 sm:hidden flex justify-center pointer-events-none pb-2">
          <button
            onClick={onClose}
            className="pointer-events-auto flex items-center gap-2 px-6 py-2.5 bg-blue-600/90 text-white border border-blue-400/30 rounded-full shadow-2xl shadow-blue-600/50 backdrop-blur-xl font-bold text-xs hover:bg-blue-500 transition active:scale-95 cursor-pointer"
          >
            <Home className="w-4 h-4 text-white" />
            <span>Return to Homepage</span>
          </button>
        </div>
      </div>

      {/* Official Tax Invoice & Printable Receipt Modal */}
      <ReceiptModal
        isOpen={showReceipt}
        onClose={() => setShowReceipt(false)}
        order={order}
        onReturnToHome={onClose}
      />

      {/* Email Notification & Inbox Preview Modal */}
      <EmailNotificationModal
        isOpen={showEmailModal}
        onClose={() => setShowEmailModal(false)}
        order={order}
      />
    </div>
  );
};
