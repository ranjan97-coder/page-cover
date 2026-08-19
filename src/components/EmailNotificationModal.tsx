import React, { useState } from 'react';
import { Order } from '../types';
import { SentEmail, generateOrderConfirmationEmail, sendOrderConfirmationEmail } from '../services/emailNotification';
import { downloadReceiptAsHtml } from '../services/receiptDownload';
import { 
  Mail, 
  X, 
  CheckCircle2, 
  Send, 
  ExternalLink, 
  Copy, 
  Check, 
  RotateCw, 
  ShieldCheck, 
  Smartphone, 
  ArrowRight,
  Clock,
  Sparkles,
  Inbox,
  Download
} from 'lucide-react';

interface EmailNotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
}

export const EmailNotificationModal: React.FC<EmailNotificationModalProps> = ({
  isOpen,
  onClose,
  order
}) => {
  const [resendEmail, setResendEmail] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeView, setActiveView] = useState<'html' | 'text'>('html');

  if (!isOpen || !order) return null;

  const emailData: SentEmail = generateOrderConfirmationEmail(order);

  const handleResend = (e: React.FormEvent) => {
    e.preventDefault();
    const targetEmail = resendEmail.trim() || order.customerEmail;
    setIsSending(true);
    
    setTimeout(() => {
      const updatedOrder = { ...order, customerEmail: targetEmail };
      sendOrderConfirmationEmail(updatedOrder);
      setIsSending(false);
      setResendSuccess(true);
      setTimeout(() => setResendSuccess(false), 3500);
    }, 800);
  };

  const handleOpenGmail = () => {
    const subject = encodeURIComponent(emailData.subject);
    const body = encodeURIComponent(emailData.textContent);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(order.customerEmail)}&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank');
  };

  const handleOpenDefaultMail = () => {
    const subject = encodeURIComponent(emailData.subject);
    const body = encodeURIComponent(emailData.textContent);
    window.location.href = `mailto:${order.customerEmail}?subject=${subject}&body=${body}`;
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(emailData.textContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl bg-slate-950/95 border border-white/15 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-2xl text-white my-8 z-10 flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Mail className="w-5 h-5 text-slate-950 font-bold" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-white">Order Confirmation Email</h3>
                <span className="text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  Delivered
                </span>
              </div>
              <p className="text-xs text-white/50">Sent to <strong className="text-white font-mono">{order.customerEmail}</strong></p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-white/70 hover:text-white border border-white/10 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Email Meta Bar */}
        <div className="px-6 py-3 bg-white/5 border-b border-white/10 text-xs space-y-1.5 backdrop-blur-md">
          <div className="flex justify-between items-center text-white/60">
            <span>From: <strong className="text-white">CoverCraft Precision Studios &lt;orders@covercraft.com&gt;</strong></span>
            <span className="text-[11px] font-mono text-white/40">{new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
          <div className="text-white/80">
            <span>Subject: </span>
            <span className="font-bold text-blue-300">{emailData.subject}</span>
          </div>
        </div>

        {/* Resend & External Client Controls */}
        <div className="p-4 bg-blue-500/10 border-b border-blue-400/20 flex flex-wrap items-center justify-between gap-3">
          <form onSubmit={handleResend} className="flex items-center gap-2 flex-1 min-w-[260px]">
            <input
              type="email"
              placeholder={`Resend to another email (e.g. ${order.customerEmail})`}
              value={resendEmail}
              onChange={(e) => setResendEmail(e.target.value)}
              className="flex-1 bg-white/10 border border-white/15 rounded-full px-3.5 py-1.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-blue-400 font-mono"
            />
            <button
              type="submit"
              disabled={isSending}
              className="px-4 py-1.5 bg-blue-500 hover:bg-blue-600 text-white font-bold text-xs rounded-full shadow transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              {isSending ? <RotateCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              <span>{isSending ? 'Sending...' : 'Resend Email'}</span>
            </button>
          </form>

          <div className="flex items-center gap-2">
            <button
              onClick={handleOpenGmail}
              className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-full border border-white/15 transition flex items-center gap-1.5 cursor-pointer"
              title="Open in Gmail web client"
            >
              <ExternalLink className="w-3.5 h-3.5 text-red-400" />
              <span>Open in Gmail</span>
            </button>
            <button
              onClick={handleCopyText}
              className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-full border border-white/15 transition flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {resendSuccess && (
          <div className="mx-6 mt-3 p-3 bg-emerald-500/20 border border-emerald-400/30 rounded-2xl flex items-center gap-2 text-xs text-emerald-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Success! Order confirmation email has been dispatched to <strong>{resendEmail || order.customerEmail}</strong>.</span>
          </div>
        )}

        {/* View Toggle */}
        <div className="px-6 pt-3 flex gap-2 border-b border-white/10 text-xs">
          <button
            onClick={() => setActiveView('html')}
            className={`pb-2 px-3 font-bold border-b-2 transition cursor-pointer ${
              activeView === 'html' ? 'border-blue-400 text-blue-400' : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            Formatted HTML Email
          </button>
          <button
            onClick={() => setActiveView('text')}
            className={`pb-2 px-3 font-bold border-b-2 transition cursor-pointer ${
              activeView === 'text' ? 'border-blue-400 text-blue-400' : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            Raw Text Format
          </button>
        </div>

        {/* Scrollable Email Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-900/60">
          {activeView === 'html' ? (
            <div 
              className="rounded-2xl overflow-hidden shadow-xl"
              dangerouslySetInnerHTML={{ __html: emailData.htmlContent }}
            />
          ) : (
            <pre className="p-4 bg-black/50 border border-white/10 rounded-2xl text-xs font-mono text-white/80 whitespace-pre-wrap leading-relaxed">
              {emailData.textContent}
            </pre>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-white/10 bg-white/5 flex flex-wrap items-center justify-between gap-3 text-xs text-white/50">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Automated SMTP delivery system active</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => downloadReceiptAsHtml(order)}
              className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-full transition cursor-pointer shadow-md"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Invoice</span>
            </button>
            <button
              onClick={onClose}
              className="px-5 py-2 bg-white hover:bg-white/90 text-slate-950 font-bold text-xs rounded-full transition cursor-pointer shadow-md"
            >
              Close Preview
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
