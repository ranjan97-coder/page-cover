import React, { useState } from 'react';
import { UserProfile } from '../types';
import { X, Lock, Mail, User, ShieldCheck, Sparkles, Check, Home, KeyRound, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [authMode, setAuthMode] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Forgot password states
  const [forgotStep, setForgotStep] = useState<'request' | 'verify' | 'success'>('request');
  const [generatedOtp, setGeneratedOtp] = useState<string>('592814');
  const [enteredOtp, setEnteredOtp] = useState<string>('');
  const [newPassword, setNewPassword] = useState<string>('');
  const [resetSuccessMessage, setResetSuccessMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const resolvedName = name.trim() || (email.split('@')[0] ? email.split('@')[0].toUpperCase() : 'Creative VIP');
    const resolvedEmail = email.trim() || 'user@hmwpvtltd.com';

    const user: UserProfile = {
      id: `usr-${Date.now()}`,
      name: resolvedName,
      email: resolvedEmail,
      rewardPoints: 250,
      addresses: [
        {
          id: 'addr-1',
          label: 'Home',
          street: '742 Evergreen Terrace',
          city: 'Springfield',
          state: 'OR',
          zipCode: '97477',
          country: 'India',
          isDefault: true
        }
      ]
    };

    onLoginSuccess(user);
    onClose();
  };

  const handleSendResetCode = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address');
      return;
    }
    const randomOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(randomOtp);
    setEnteredOtp(randomOtp);
    setForgotStep('verify');
  };

  const handleVerifyAndReset = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (enteredOtp.trim() !== generatedOtp) {
      setErrorMessage('Invalid verification code');
      return;
    }
    if (!newPassword || newPassword.length < 4) {
      setErrorMessage('Password must be at least 4 characters');
      return;
    }
    setForgotStep('success');
    setResetSuccessMessage('Password reset successfully!');
  };

  const handleLoginAfterReset = () => {
    const resolvedName = email.split('@')[0].toUpperCase() || 'HMW VIP';
    const user: UserProfile = {
      id: `usr-reset-${Date.now()}`,
      name: resolvedName,
      email: email.trim(),
      rewardPoints: 300,
      addresses: [
        {
          id: 'addr-1',
          label: 'Home',
          street: '742 Evergreen Terrace',
          city: 'Springfield',
          state: 'OR',
          zipCode: '97477',
          country: 'India',
          isDefault: true
        }
      ]
    };
    onLoginSuccess(user);
    onClose();
  };

  const handleQuickDemoLogin = (demoName: string, demoEmail: string) => {
    const user: UserProfile = {
      id: `usr-demo-${Date.now()}`,
      name: demoName,
      email: demoEmail,
      rewardPoints: 450,
      addresses: [
        {
          id: 'addr-1',
          label: 'Default Shipping',
          street: '100 Silicon Ave Suite 400',
          city: 'San Francisco',
          state: 'CA',
          zipCode: '94107',
          country: 'India',
          isDefault: true
        }
      ]
    };
    onLoginSuccess(user);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/75 backdrop-blur-md" onClick={onClose}></div>

      {/* Modal Container */}
      <div className="relative w-full max-w-md bg-slate-950/85 backdrop-blur-2xl border border-white/10 rounded-[32px] shadow-2xl overflow-hidden text-white z-10">
        {/* Ambient Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Header */}
        <div className="p-6 border-b border-white/10 bg-white/5 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-blue-400 backdrop-blur-md">
              {authMode === 'forgot' ? <KeyRound className="w-5 h-5 text-amber-400" /> : <Lock className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">
                {authMode === 'forgot'
                  ? 'Password Recovery'
                  : authMode === 'signup'
                  ? 'Create HMW Studio Account'
                  : 'Welcome Back'}
              </h3>
              <p className="text-xs text-white/50">
                {authMode === 'forgot'
                  ? 'Recover access to your custom case studio'
                  : authMode === 'signup'
                  ? 'Save designs & get 20% off your first order'
                  : 'Access your saved cases & track live orders'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-white/70 hover:text-white border border-white/10 transition cursor-pointer"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-4 relative z-10">
          {/* Error notice */}
          {errorMessage && (
            <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300 text-xs font-semibold">
              {errorMessage}
            </div>
          )}

          {authMode === 'forgot' ? (
            /* Forgot Password Flow */
            <div className="space-y-4">
              {resetSuccessMessage && (
                <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{resetSuccessMessage}</span>
                </div>
              )}

              {forgotStep === 'request' && (
                <form onSubmit={handleSendResetCode} className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-white/60 block mb-1.5">Registered Email</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        placeholder="name@domain.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-full pl-11 pr-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-blue-400 backdrop-blur-md"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs sm:text-sm rounded-full shadow-lg shadow-blue-500/20 transition cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Verification Code</span>
                  </button>
                </form>
              )}

              {forgotStep === 'verify' && (
                <form onSubmit={handleVerifyAndReset} className="space-y-3">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-400/20 text-xs flex items-center justify-between">
                    <span className="text-white/60">Demo OTP Code:</span>
                    <span className="text-blue-300 font-mono font-bold text-sm tracking-widest">{generatedOtp}</span>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-white/60 block mb-1">Enter Code</label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={enteredOtp}
                      onChange={(e) => setEnteredOtp(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-center font-mono font-bold tracking-widest text-xs text-white placeholder-white/30 focus:outline-none focus:border-blue-400 backdrop-blur-md"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-white/60 block mb-1">New Password</label>
                    <input
                      type="password"
                      required
                      placeholder="Min 4 characters"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-blue-400 backdrop-blur-md"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-extrabold text-xs sm:text-sm rounded-full shadow-lg shadow-emerald-500/20 transition cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Check className="w-4 h-4" />
                    <span>Save New Password</span>
                  </button>
                </form>
              )}

              {forgotStep === 'success' && (
                <button
                  type="button"
                  onClick={handleLoginAfterReset}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs sm:text-sm rounded-full transition cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Enter HMW Studio</span>
                </button>
              )}

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signin');
                    setForgotStep('request');
                    setErrorMessage(null);
                  }}
                  className="text-xs text-blue-400 hover:underline flex items-center justify-center gap-1 mx-auto"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Sign In</span>
                </button>
              </div>
            </div>
          ) : (
            /* Standard Sign In & Sign Up Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              {authMode === 'signup' && (
                <div>
                  <label className="text-xs font-semibold text-white/60 block mb-1.5">Your Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jordan Lee"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-full pl-11 pr-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-blue-400 backdrop-blur-md"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-white/60 block mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-full pl-11 pr-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-blue-400 backdrop-blur-md"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-white/60">Password</label>
                  {authMode === 'signin' && (
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('forgot');
                        setForgotStep('request');
                        setErrorMessage(null);
                      }}
                      className="text-[11px] text-blue-400 hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-full pl-11 pr-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-blue-400 backdrop-blur-md"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-white hover:bg-white/90 text-slate-950 font-extrabold text-xs sm:text-sm rounded-full shadow-lg shadow-white/10 transition cursor-pointer flex items-center justify-center gap-1.5 mt-2"
              >
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>{authMode === 'signup' ? 'Create Account & Claim 250 Pts' : 'Sign In to Profile'}</span>
              </button>

              {/* Toggle between Sign In / Sign Up */}
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setAuthMode(authMode === 'signup' ? 'signin' : 'signup')}
                  className="text-xs text-white/50 hover:text-white transition cursor-pointer"
                >
                  {authMode === 'signup' ? 'Already have an account? Sign In' : "Don't have an account? Sign Up free"}
                </button>
              </div>

              {/* Instant Demo Quick Logins */}
              <div className="pt-4 border-t border-white/10">
                <span className="text-[10px] uppercase font-bold text-white/40 block mb-2 text-center tracking-wider">
                  1-Click Demo Profiles
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin('Alex Morgan', 'alex.morgan@hmwpvtltd.com')}
                    className="p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-left text-[11px] text-white/70 hover:text-white transition backdrop-blur-md cursor-pointer"
                  >
                    <span className="font-bold block text-white truncate">Alex Morgan</span>
                    <span className="text-[9px] text-blue-400 block">VIP Member</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin('Priya Sharma', 'priya.sharma@hmwpvtltd.com')}
                    className="p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-left text-[11px] text-white/70 hover:text-white transition backdrop-blur-md cursor-pointer"
                  >
                    <span className="font-bold block text-white truncate">Priya Sharma</span>
                    <span className="text-[9px] text-purple-400 block">Design Pro</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin('Guest Creator', 'guest@hmwpvtltd.com')}
                    className="p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-left text-[11px] text-white/70 hover:text-white transition backdrop-blur-md cursor-pointer"
                  >
                    <span className="font-bold block text-white truncate">Guest</span>
                    <span className="text-[9px] text-emerald-400 block">Fresh Slate</span>
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
