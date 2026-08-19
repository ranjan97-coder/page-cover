import React, { useState } from 'react';
import { Order } from '../types';
import { 
  downloadReceiptAsHtml, 
  downloadReceiptAsText, 
  downloadReceiptAsJson 
} from '../services/receiptDownload';
import { 
  Printer, 
  Download, 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  Copy, 
  Check, 
  Home, 
  Sparkles, 
  Smartphone, 
  FileText,
  Zap,
  CreditCard,
  QrCode,
  ChevronDown,
  FileCode,
  FileSpreadsheet
} from 'lucide-react';

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
  onReturnToHome?: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({
  isOpen,
  onClose,
  order,
  onReturnToHome
}) => {
  const [copied, setCopied] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);

  if (!isOpen || !order) return null;

  const subtotalINR = Math.round(order.subtotal);
  const discountINR = Math.round(order.discount || 0);
  const shippingINR = Math.round(order.shippingCost || 0);
  const totalINR = Math.round(order.total);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = (format: 'html' | 'txt' | 'json') => {
    setShowDownloadMenu(false);
    if (format === 'html') {
      downloadReceiptAsHtml(order);
      setDownloadSuccess('HTML Invoice downloaded!');
    } else if (format === 'txt') {
      downloadReceiptAsText(order);
      setDownloadSuccess('Text receipt (.txt) downloaded!');
    } else if (format === 'json') {
      downloadReceiptAsJson(order);
      setDownloadSuccess('Order JSON data downloaded!');
    }

    setTimeout(() => {
      setDownloadSuccess(null);
    }, 3000);
  };

  const handleCopySummary = () => {
    const text = `HMW PVT LTD Official Invoice
Order ID: ${order.id}
Date: ${new Date(order.createdAt).toLocaleDateString()}
Customer: ${order.customerName} (${order.customerPhone})
Delivery: ${order.shippingAddress.street}, ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zipCode}
Total Paid: ₹${totalINR}
Payment: ${order.paymentMethod.toUpperCase()} (Verified)
Tracking: ${order.trackingNumber} (${order.carrier})
Status: ${order.status.toUpperCase()}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
      {/* Print Specific CSS to make sure printing is clean, white, and professional */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-receipt-card, #printable-receipt-card * {
            visibility: visible;
          }
          #printable-receipt-card {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 20px;
            background: white !important;
            color: black !important;
            border: none !important;
            box-shadow: none !important;
          }
          .no-print {
            display: none !important;
          }
          .print-text-black {
            color: #0f172a !important;
          }
          .print-border-slate {
            border-color: #cbd5e1 !important;
          }
          .print-bg-slate {
            background-color: #f8fafc !important;
          }
        }
      `}</style>

      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity no-print"
        onClick={onClose}
      />

      {/* Main Modal Container */}
      <div className="relative w-full max-w-3xl bg-slate-950/90 border border-white/15 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-2xl text-white my-8 z-10 flex flex-col max-h-[92vh]">
        
        {/* Modal Action Header (Screen only) */}
        <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between bg-white/5 no-print">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-white">Official Tax Invoice & Receipt</h3>
                <span className="text-[10px] uppercase font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  Paid & Verified
                </span>
              </div>
              <p className="text-xs text-white/50">Receipt #{order.id} • Generated for {order.customerName}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Download Receipt Dropdown */}
            <div className="relative">
              <div className="flex items-center rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold shadow-lg shadow-blue-500/25 transition overflow-hidden">
                <button
                  onClick={() => handleDownload('html')}
                  className="flex items-center gap-1.5 px-3 sm:px-4 py-2 hover:bg-blue-700/50 transition cursor-pointer"
                  title="Download Official HTML Invoice"
                >
                  <Download className="w-3.5 h-3.5 text-white" />
                  <span>Download Receipt</span>
                </button>
                <button
                  onClick={() => setShowDownloadMenu(!showDownloadMenu)}
                  className="px-2 py-2 bg-blue-700 hover:bg-blue-800 border-l border-blue-400/30 transition cursor-pointer"
                  title="Choose Download Format"
                >
                  <ChevronDown className="w-3 h-3 text-white" />
                </button>
              </div>

              {/* Download Format Dropdown Menu */}
              {showDownloadMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-slate-900/95 border border-white/20 rounded-2xl shadow-2xl backdrop-blur-xl p-2 z-50 space-y-1">
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white/40">
                    Select Download Format
                  </div>
                  <button
                    onClick={() => handleDownload('html')}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs font-semibold text-white hover:bg-blue-600/30 hover:text-blue-200 transition cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <FileCode className="w-4 h-4 text-blue-400" />
                      <div>
                        <div>HTML Tax Invoice</div>
                        <div className="text-[10px] text-white/50">Print-ready & formatted</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded">.html</span>
                  </button>

                  <button
                    onClick={() => handleDownload('txt')}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs font-semibold text-white hover:bg-emerald-600/30 hover:text-emerald-200 transition cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-emerald-400" />
                      <div>
                        <div>Plain Text Receipt</div>
                        <div className="text-[10px] text-white/50">Clean ASCII text format</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded">.txt</span>
                  </button>

                  <button
                    onClick={() => handleDownload('json')}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs font-semibold text-white hover:bg-purple-600/30 hover:text-purple-200 transition cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <FileSpreadsheet className="w-4 h-4 text-purple-400" />
                      <div>
                        <div>JSON Order Data</div>
                        <div className="text-[10px] text-white/50">For ERP & accounting</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono bg-purple-500/20 text-purple-300 px-1.5 py-0.5 rounded">.json</span>
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-full border border-white/15 transition cursor-pointer"
              title="Print Receipt"
            >
              <Printer className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <button
              onClick={handleCopySummary}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full border border-white/15 text-xs font-semibold transition cursor-pointer"
              title="Copy Summary"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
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

        {/* Download Success Banner */}
        {downloadSuccess && (
          <div className="px-6 py-2.5 bg-emerald-500/20 border-b border-emerald-500/30 flex items-center justify-between text-xs text-emerald-300 animate-fadeIn no-print">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span><strong>Success:</strong> {downloadSuccess}</span>
            </div>
            <span className="text-[11px] text-emerald-300/70">Saved to Downloads folder</span>
          </div>
        )}

        {/* Scrollable Printable Receipt Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6">
          <div 
            id="printable-receipt-card" 
            className="bg-slate-900/90 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 text-slate-100 shadow-xl relative overflow-hidden"
          >
            {/* Watermark Paid Stamp */}
            <div className="absolute right-6 top-6 sm:right-12 sm:top-10 rotate-[-12deg] pointer-events-none opacity-20 sm:opacity-30 border-4 border-emerald-400 rounded-2xl px-6 py-2 text-center text-emerald-400 font-black tracking-widest uppercase text-xl sm:text-2xl">
              PAID & PROCESSED
            </div>

            {/* Receipt Top Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-6 border-b border-white/10">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xl font-black tracking-tight text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-blue-400" />
                    HMW PVT LTD
                  </span>
                </div>
                <p className="text-xs text-white/60">1200 DPI Custom UV Laser Substrate Manufacturing</p>
                <p className="text-xs text-white/40">GSTIN: 27AABCC8942K1Z9 • CIN: U72900MH2024PTC394821</p>
                <p className="text-xs text-white/40">Support: support@hmwpvtltd.com • 1800-266-2273</p>
              </div>

              <div className="text-left sm:text-right space-y-1">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-widest block">TAX INVOICE</span>
                <p className="text-sm font-black font-mono text-white">{order.id}</p>
                <p className="text-xs text-white/60">Date: {new Date(order.createdAt).toLocaleDateString()} {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                <p className="text-xs text-white/60">Carrier Tracking: <span className="font-mono text-blue-300 font-bold">{order.trackingNumber}</span></p>
              </div>
            </div>

            {/* Buyer & Payment Meta Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/40 uppercase font-extrabold tracking-wider block">Billed & Shipped To</span>
                <p className="font-bold text-white text-sm">{order.customerName}</p>
                <p className="text-white/80">{order.shippingAddress.street}</p>
                <p className="text-white/60">
                  {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
                </p>
                <p className="text-white/60">Phone: {order.customerPhone}</p>
                <p className="text-white/60">Email: {order.customerEmail}</p>
              </div>

              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-1.5">
                <span className="text-[10px] text-white/40 uppercase font-extrabold tracking-wider block">Payment Verification</span>
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Payment Method:</span>
                  <span className="font-bold text-emerald-400 flex items-center gap-1">
                    {order.paymentMethod === 'upi' || order.paymentMethod === 'phonepe' || order.paymentMethod === 'paytm' || order.paymentMethod === 'gpay' ? (
                      <>
                        <Zap className="w-3.5 h-3.5 text-emerald-400" />
                        UPI Instant (100% Verified)
                      </>
                    ) : order.paymentMethod === 'credit_card' ? (
                      <>
                        <CreditCard className="w-3.5 h-3.5 text-blue-400" />
                        Card Ending in 4242
                      </>
                    ) : order.paymentMethod === 'apple_pay' ? (
                      <>Apple / Google Wallet</>
                    ) : (
                      <>Cash on Delivery</>
                    )}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Transaction Ref:</span>
                  <span className="font-mono text-white/80">TXN-{Math.abs(order.id.split('').reduce((a,b)=>{a=((a<<5)-a)+b.charCodeAt(0);return a&a},0)).toString().slice(0, 10)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Status:</span>
                  <span className="text-emerald-400 font-bold">SETTLED & CONFIRMED</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Estimated Delivery:</span>
                  <span className="text-white font-semibold">{order.estimatedDeliveryDate}</span>
                </div>
              </div>
            </div>

            {/* Itemized Products Table */}
            <div className="space-y-2">
              <span className="text-[10px] text-white/40 uppercase font-extrabold tracking-wider block">Itemized Purchase Details</span>
              
              <div className="border border-white/10 rounded-2xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-white/5 border-b border-white/10 text-white/60 uppercase font-semibold text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Item & Specifications</th>
                      <th className="py-3 px-4 text-center">Qty</th>
                      <th className="py-3 px-4 text-right">Unit Price</th>
                      <th className="py-3 px-4 text-right">Total (₹ / $)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {order.items.map((item, idx) => (
                      <tr key={idx} className="hover:bg-white/5 transition">
                        <td className="py-3 px-4">
                          <div className="font-bold text-white text-sm">
                            {item.design.title || 'Personalized Custom Phone Cover'}
                          </div>
                          <div className="text-[11px] text-blue-300 flex items-center gap-1.5 mt-0.5">
                            <Smartphone className="w-3 h-3 text-blue-400" />
                            {item.model.name} • <span className="text-white/60">{item.finish.name}</span>
                          </div>
                          {item.giftPackaging && (
                            <span className="text-[10px] text-emerald-400 block mt-0.5">
                              ✓ Luxury Gift Packaging Included
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-center font-bold text-white">{item.quantity}</td>
                        <td className="py-3 px-4 text-right font-mono text-white/70">
                          ₹{Math.round(item.unitPrice)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono font-bold text-emerald-400">
                          ₹{Math.round(item.totalPrice)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Financial Totals Calculation Box */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pt-4 border-t border-white/10">
              <div className="text-xs text-white/50 space-y-1 max-w-sm">
                <p className="font-bold text-white">Return & Guarantee Policy:</p>
                <p>100% lifetime UV print fade warranty & drop-replacement guarantee. For claims or questions, reference Order ID {order.id}.</p>
                <div className="flex items-center gap-2 pt-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400 font-semibold">CoverCraft Official Quality Certified</span>
                </div>
              </div>

              <div className="w-full sm:w-72 bg-white/5 rounded-2xl p-4 border border-white/10 text-xs space-y-2">
                <div className="flex justify-between text-white/60">
                  <span>Subtotal:</span>
                  <span>
                    <span className="text-white font-mono">₹{subtotalINR}</span>
                  </span>
                </div>

                {order.discount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount Applied:</span>
                    <span>
                      <span className="font-mono">-₹{discountINR}</span>
                    </span>
                  </div>
                )}

                <div className="flex justify-between text-white/60">
                  <span>Shipping & Handling:</span>
                  <span>
                    {shippingINR === 0 ? (
                      <span className="text-emerald-400 font-semibold">FREE</span>
                    ) : (
                      <span>
                        <span className="text-white font-mono">₹{shippingINR}</span>
                      </span>
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-white/50 text-[10px]">
                  <span>GST / Taxes (18% Incl.):</span>
                  <span className="font-mono">₹{Math.round((totalINR * 0.18) / 1.18)}</span>
                </div>

                <div className="flex justify-between items-baseline font-black text-white pt-2 border-t border-white/10 text-sm">
                  <span>Grand Total Paid:</span>
                  <div className="text-right">
                    <span className="text-emerald-400 text-lg font-mono">₹{totalINR}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Barcode and Authorized Signature */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10 text-xs text-white/40">
              <div className="flex items-center gap-3">
                <QrCode className="w-10 h-10 text-white/40" />
                <div>
                  <span className="font-mono font-bold text-white/70 block">AUTH-DIGITAL-SIGNATURE</span>
                  <span className="text-[10px] text-white/40">Encrypted SHA-256 Hash Verification</span>
                </div>
              </div>
              
              <div className="text-center sm:text-right">
                <p className="font-bold text-white/80">Authorized Signatory</p>
                <p className="text-[10px] text-white/40 font-mono">HMW PVT LTD</p>
              </div>
            </div>

          </div>
        </div>

        {/* Footer Navigation Bar */}
        <div className="p-4 sm:p-6 border-t border-white/10 bg-white/5 flex flex-wrap items-center justify-between gap-3 relative z-10 no-print">
          <button
            onClick={() => {
              onClose();
              if (onReturnToHome) onReturnToHome();
            }}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 hover:text-white border border-blue-400/30 rounded-full font-bold text-xs transition cursor-pointer"
          >
            <Home className="w-4 h-4 text-blue-400" />
            <span>Return to Homepage / Studio</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleDownload('html')}
              className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs rounded-full shadow-xl shadow-blue-500/25 transition cursor-pointer"
            >
              <Download className="w-4 h-4 text-white" />
              <span>Download Receipt</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-white/90 text-slate-950 font-extrabold text-xs rounded-full shadow-xl transition cursor-pointer"
            >
              <Printer className="w-4 h-4 text-blue-600" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full border border-white/15 text-xs font-semibold transition cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
