import React, { useState } from 'react';
import { UserProfile, CaseDesign, Order, PhoneModel, CaseFinish } from '../types';
import { PHONE_MODELS } from '../data/phoneModels';
import { CASE_FINISHES } from '../data/caseFinishes';
import { PhoneCaseMockup } from './PhoneCaseMockup';
import { ReceiptModal } from './ReceiptModal';
import { EmailNotificationModal } from './EmailNotificationModal';
import { downloadReceiptAsHtml } from '../services/receiptDownload';
import { 
  X, 
  User, 
  Bookmark, 
  Package, 
  MapPin, 
  Award, 
  Sliders, 
  ShoppingCart, 
  Trash2, 
  ExternalLink, 
  Truck, 
  CheckCircle2, 
  Clock, 
  Copy, 
  Check, 
  Sparkles, 
  ChevronRight, 
  Home, 
  FileText, 
  Printer, 
  Mail,
  Download
} from 'lucide-react';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  savedDesigns: CaseDesign[];
  orders: Order[];
  onLoadDesignInStudio: (design: CaseDesign) => void;
  onAddToCartFromSaved: (design: CaseDesign, model: PhoneModel, finish: CaseFinish) => void;
  onDeleteSavedDesign: (designId: string) => void;
  onOpenOrderTracker: (order: Order) => void;
  onLogout: () => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  user,
  savedDesigns,
  orders,
  onLoadDesignInStudio,
  onAddToCartFromSaved,
  onDeleteSavedDesign,
  onOpenOrderTracker,
  onLogout
}) => {
  const [activeTab, setActiveTab] = useState<'designs' | 'orders' | 'addresses' | 'rewards'>('designs');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [selectedReceiptOrder, setSelectedReceiptOrder] = useState<Order | null>(null);
  const [selectedEmailOrder, setSelectedEmailOrder] = useState<Order | null>(null);

  if (!isOpen) return null;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(text);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-slate-950/85 backdrop-blur-2xl border border-white/10 rounded-[32px] shadow-2xl overflow-hidden text-white z-10 my-8 flex flex-col max-h-[85vh]">
        {/* Ambient Glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Profile Header */}
        <div className="p-6 border-b border-white/10 bg-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-lg border border-white/20">
              {user.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white tracking-tight">{user.name}</h3>
                <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
                  VIP CREATOR
                </span>
              </div>
              <p className="text-xs text-white/50">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 hover:text-white border border-blue-400/30 text-xs font-bold backdrop-blur-md transition cursor-pointer"
              title="Return to Home Page"
            >
              <Home className="w-4 h-4 text-blue-400" />
              <span>Home</span>
            </button>
            <button
              onClick={onLogout}
              className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-full border border-white/15 backdrop-blur-md transition cursor-pointer"
            >
              Sign Out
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

        {/* Navigation Tabs Bar */}
        <div className="px-6 bg-white/5 border-b border-white/10 flex items-center gap-2 overflow-x-auto scrollbar-none relative z-10">
          <button
            onClick={() => setActiveTab('designs')}
            className={`py-3.5 px-3 text-xs font-bold border-b-2 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'designs'
                ? 'border-blue-400 text-blue-400'
                : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>Saved Custom Designs ({savedDesigns.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`py-3.5 px-3 text-xs font-bold border-b-2 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'orders'
                ? 'border-blue-400 text-blue-400'
                : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Orders & Tracking ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`py-3.5 px-3 text-xs font-bold border-b-2 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'addresses'
                ? 'border-blue-400 text-blue-400'
                : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Shipping Addresses</span>
          </button>

          <button
            onClick={() => setActiveTab('rewards')}
            className={`py-3.5 px-3 text-xs font-bold border-b-2 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'rewards'
                ? 'border-blue-400 text-blue-400'
                : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>VIP Rewards ({user.rewardPoints} Pts)</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="flex-1 overflow-y-auto p-6 relative z-10">
          {/* TAB 1: SAVED DESIGNS */}
          {activeTab === 'designs' && (
            <div>
              {savedDesigns.length === 0 ? (
                <div className="text-center py-16 text-white/50 space-y-3">
                  <Bookmark className="w-12 h-12 text-white/20 mx-auto" />
                  <h4 className="text-base font-bold text-white">No Saved Designs Yet</h4>
                  <p className="text-xs text-white/50 max-w-sm mx-auto">
                    Use our 3D Studio to personalize any cover with photos, monograms, and finishes, then click "Save Design".
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {savedDesigns.map((design) => {
                    const model = PHONE_MODELS.find((m) => m.id === design.modelId) || PHONE_MODELS[0];
                    const finish = CASE_FINISHES.find((f) => f.id === design.finishId) || CASE_FINISHES[0];

                    return (
                      <div
                        key={design.id}
                        className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col justify-between group hover:border-white/20 backdrop-blur-md transition shadow-lg"
                      >
                        <div>
                          {/* Mini Realistic Case Mockup */}
                          <div className="aspect-[4/5] bg-white/5 rounded-xl overflow-hidden flex items-center justify-center p-3 border border-white/10 mb-3 relative">
                            <PhoneCaseMockup
                              model={model}
                              finish={finish}
                              design={design}
                              size="md"
                              showShadow={false}
                            />
                            {design.isAiGenerated && (
                              <span className="absolute top-2 right-2 text-[9px] font-bold px-2 py-0.5 rounded-full bg-purple-600/80 text-white backdrop-blur-sm">
                                AI ART
                              </span>
                            )}
                          </div>

                          <h4 className="text-sm font-bold text-white truncate">{design.title}</h4>
                          <p className="text-xs text-blue-400 font-semibold mt-0.5">{model.name}</p>
                          <p className="text-[11px] text-white/50">{finish.name}</p>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                          <button
                            onClick={() => {
                              onLoadDesignInStudio(design);
                              onClose();
                            }}
                            className="flex-1 py-2 px-3 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-full border border-white/15 flex items-center justify-center gap-1 transition cursor-pointer"
                          >
                            <Sliders className="w-3.5 h-3.5 text-blue-400" />
                            Edit
                          </button>

                          <button
                            onClick={() => {
                              onAddToCartFromSaved(design, model, finish);
                              onClose();
                            }}
                            className="py-2 px-4 bg-white hover:bg-white/90 text-slate-950 text-xs font-bold rounded-full shadow transition cursor-pointer"
                            title="Add to Cart"
                          >
                            <ShoppingCart className="w-3.5 h-3.5 text-blue-600" />
                          </button>

                          <button
                            onClick={() => onDeleteSavedDesign(design.id)}
                            className="p-2 text-white/40 hover:text-rose-400 rounded-full hover:bg-white/10 transition cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: ORDER HISTORY & LIVE STATUS TRACKING */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="text-center py-16 text-white/50 space-y-3">
                  <Package className="w-12 h-12 text-white/20 mx-auto" />
                  <h4 className="text-base font-bold text-white">No Orders Placed Yet</h4>
                  <p className="text-xs text-white/50 max-w-sm mx-auto">
                    When you order custom covers, you can track proofing, precision UV laser printing, and carrier transit in real time!
                  </p>
                </div>
              ) : (
                orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4 backdrop-blur-md"
                  >
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-black text-white">{order.id}</span>
                          <span className="text-xs font-mono text-blue-300 bg-blue-500/15 px-2.5 py-0.5 rounded-full border border-blue-400/20">
                            {order.trackingNumber}
                          </span>
                        </div>
                        <p className="text-xs text-white/50 mt-0.5">
                          Placed on {new Date(order.createdAt).toLocaleDateString()} • Carrier: {order.carrier}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="text-right">
                          <span className="text-sm font-black font-mono text-emerald-400 block">₹{Math.round(order.total)}</span>
                        </div>
                        <button
                          onClick={() => downloadReceiptAsHtml(order)}
                          className="px-2.5 py-1.5 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 text-xs font-bold rounded-full flex items-center gap-1 transition cursor-pointer border border-blue-400/25"
                          title="Download Official Tax Invoice (.html)"
                        >
                          <Download className="w-3.5 h-3.5 text-blue-400" />
                          <span className="hidden sm:inline">Download</span>
                        </button>
                        <button
                          onClick={() => setSelectedEmailOrder(order)}
                          className="px-2.5 py-1.5 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 text-xs font-bold rounded-full flex items-center gap-1 transition cursor-pointer border border-emerald-400/20"
                          title="View Confirmation Email"
                        >
                          <Mail className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="hidden sm:inline">Email</span>
                        </button>
                        <button
                          onClick={() => setSelectedReceiptOrder(order)}
                          className="px-2.5 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-full flex items-center gap-1 transition cursor-pointer border border-white/15"
                          title="View & Print Official Receipt"
                        >
                          <FileText className="w-3.5 h-3.5 text-blue-400" />
                          <span className="hidden sm:inline">Receipt</span>
                        </button>
                        <button
                          onClick={() => onOpenOrderTracker(order)}
                          className="px-3.5 py-1.5 bg-white hover:bg-white/90 text-slate-950 text-xs font-bold rounded-full flex items-center gap-1 transition cursor-pointer shadow-md"
                        >
                          <Truck className="w-3.5 h-3.5 text-blue-600" />
                          <span>Track</span>
                        </button>
                      </div>
                    </div>

                    {/* Stepper Progress Bar */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                      <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <div>
                          <p className="text-[11px] font-bold text-white">Order Confirmed</p>
                          <p className="text-[9px] text-white/50">Received by studio</p>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />
                        <div>
                          <p className="text-[11px] font-bold text-white">UV Printing</p>
                          <p className="text-[9px] text-white/50">High-Res Curing</p>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-white/40 shrink-0" />
                        <div>
                          <p className="text-[11px] font-bold text-white">Carrier In Transit</p>
                          <p className="text-[9px] text-white/50">Estimated {order.estimatedDeliveryDate}</p>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-white/40 shrink-0" />
                        <div>
                          <p className="text-[11px] font-bold text-white">Delivery</p>
                          <p className="text-[9px] text-white/50">{order.shippingAddress.city}, {order.shippingAddress.state}</p>
                        </div>
                      </div>
                    </div>

                    {/* Order Items Preview */}
                    <div className="flex items-center gap-2 overflow-x-auto pt-2">
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          className="bg-white/5 p-2 rounded-xl border border-white/10 text-xs flex items-center gap-2 shrink-0"
                        >
                          <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                          <span className="font-semibold text-white">{item.design.title}</span>
                          <span className="text-white/50">({item.model.name})</span>
                          <span className="text-blue-400 font-bold">Qty {item.quantity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 3: SHIPPING ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white">Saved Delivery Addresses</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {user.addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-2 relative backdrop-blur-md"
                  >
                    {addr.isDefault && (
                      <span className="absolute top-3 right-3 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                        DEFAULT
                      </span>
                    )}
                    <h5 className="text-sm font-bold text-white">{addr.label}</h5>
                    <p className="text-xs text-white/80">{addr.street}</p>
                    <p className="text-xs text-white/50">
                      {addr.city}, {addr.state} {addr.zipCode}, {addr.country}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: VIP REWARDS & PERKS */}
          {activeTab === 'rewards' && (
            <div className="space-y-5">
              <div className="p-6 bg-gradient-to-r from-blue-900/30 via-indigo-950/40 to-purple-900/30 border border-white/15 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-xl">
                <div>
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                    Available Craft Points
                  </span>
                  <h3 className="text-3xl font-black text-white mt-1">{user.rewardPoints} Points</h3>
                  <p className="text-xs text-white/70 mt-1">
                    Earn 10 points for every $1 spent. Redeem 500 points for a FREE custom MagSafe upgrade!
                  </p>
                </div>

                <button className="px-6 py-2.5 bg-white hover:bg-white/90 text-slate-950 font-extrabold text-xs rounded-full shadow-lg transition whitespace-nowrap cursor-pointer">
                  Redeem Discount Voucher
                </button>
              </div>

              {/* Referral Box */}
              <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-2 backdrop-blur-md">
                <h5 className="text-xs font-bold text-white">Invite Friends & Get $10 Voucher</h5>
                <div className="flex gap-2">
                  <input
                    type="text"
                    readOnly
                    value={`https://hmwpvtltd.com/invite?ref=${user.id}`}
                    className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs text-white/80 font-mono"
                  />
                  <button
                    onClick={() => handleCopy(`https://hmwpvtltd.com/invite?ref=${user.id}`)}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 text-xs font-bold text-white rounded-full border border-white/15 flex items-center gap-1 transition cursor-pointer"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedCode ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Official Tax Invoice & Printable Receipt Modal */}
      <ReceiptModal
        isOpen={!!selectedReceiptOrder}
        onClose={() => setSelectedReceiptOrder(null)}
        order={selectedReceiptOrder}
        onReturnToHome={onClose}
      />

      {/* Email Notification & Inbox Preview Modal */}
      <EmailNotificationModal
        isOpen={!!selectedEmailOrder}
        onClose={() => setSelectedEmailOrder(null)}
        order={selectedEmailOrder}
      />
    </div>
  );
};
