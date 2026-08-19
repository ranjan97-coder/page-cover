import React, { useState } from 'react';
import { UserProfile } from '../types';
import { PHONE_MODELS } from '../data/phoneModels';
import { CASE_FINISHES } from '../data/caseFinishes';
import { PhoneCaseMockup } from './PhoneCaseMockup';
import { 
  Smartphone, 
  Lock, 
  Mail, 
  User, 
  ArrowRight, 
  ArrowLeft,
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  Zap, 
  Eye, 
  EyeOff,
  Layers,
  Truck,
  Award,
  KeyRound,
  Check,
  Send
} from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: (user: UserProfile) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [authMode, setAuthMode] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [activeModelIdx, setActiveModelIdx] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Forgot Password State
  const [forgotStep, setForgotStep] = useState<'request' | 'verify' | 'success'>('request');
  const [generatedOtp, setGeneratedOtp] = useState<string>('482910');
  const [enteredOtp, setEnteredOtp] = useState<string>('');
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmNewPassword, setConfirmNewPassword] = useState<string>('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [resetSuccessMessage, setResetSuccessMessage] = useState<string | null>(null);

  // Showcase models preview carousel
  const showcaseModels = [
    {
      model: PHONE_MODELS.find(m => m.id === 'iphone-16-pro-max') || PHONE_MODELS[0],
      title: 'Cyber Ronin Neo Tokyo',
      art: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80',
      tag: 'iPhone 16 Pro Max'
    },
    {
      model: PHONE_MODELS.find(m => m.id === 'samsung-s25-ultra') || PHONE_MODELS[1],
      title: 'Emerald Gold Vein Marble',
      art: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&auto=format&fit=crop&q=80',
      tag: 'Samsung S25 Ultra'
    },
    {
      model: PHONE_MODELS.find(m => m.id === 'pixel-9-pro') || PHONE_MODELS[2],
      title: 'Hyper Cosmic Nebula',
      art: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80',
      tag: 'Google Pixel 9 Pro'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (authMode === 'signup' && !name.trim()) {
      setErrorMessage('Please enter your full name');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address');
      return;
    }
    if (!password || password.length < 4) {
      setErrorMessage('Password must be at least 4 characters');
      return;
    }

    const resolvedName = name.trim() || email.split('@')[0].toUpperCase();
    const resolvedEmail = email.trim();

    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      name: resolvedName,
      email: resolvedEmail,
      rewardPoints: authMode === 'signup' ? 500 : 320,
      addresses: [
        {
          id: 'addr-1',
          label: 'Default Address',
          street: '742 Evergreen Terrace',
          city: 'Springfield',
          state: 'OR',
          zipCode: '97477',
          country: 'India',
          isDefault: true
        }
      ]
    };

    onLoginSuccess(newUser);
  };

  // Handle send reset code
  const handleSendResetCode = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please enter your registered email address');
      return;
    }

    const randomOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(randomOtp);
    setEnteredOtp(randomOtp); // Pre-fill for instant test convenience
    setForgotStep('verify');
  };

  // Handle verify OTP & reset password
  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (enteredOtp.trim() !== generatedOtp) {
      setErrorMessage('Invalid verification OTP. Please enter the 6-digit code shown.');
      return;
    }

    if (!newPassword || newPassword.length < 4) {
      setErrorMessage('New password must be at least 4 characters.');
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    setForgotStep('success');
    setResetSuccessMessage('Password has been successfully updated! You can now access HMW Studio.');
  };

  // Instant login after password reset
  const handleLoginAfterReset = () => {
    const resolvedName = email.split('@')[0].toUpperCase() || 'HMW VIP';
    const newUser: UserProfile = {
      id: `usr-reset-${Date.now()}`,
      name: resolvedName,
      email: email.trim(),
      rewardPoints: 350,
      addresses: [
        {
          id: 'addr-1',
          label: 'Primary Delivery',
          street: '742 Evergreen Terrace',
          city: 'Springfield',
          state: 'OR',
          zipCode: '97477',
          country: 'India',
          isDefault: true
        }
      ]
    };
    onLoginSuccess(newUser);
  };

  const handleQuickDemoLogin = (demoName: string, demoEmail: string) => {
    const demoUser: UserProfile = {
      id: 'usr-alex-morgan',
      name: demoName,
      email: demoEmail,
      rewardPoints: 450,
      addresses: [
        {
          id: 'addr-1',
          label: 'Home Address',
          street: '742 Evergreen Terrace',
          city: 'Springfield',
          state: 'OR',
          zipCode: '97477',
          country: 'India',
          isDefault: true
        }
      ]
    };
    onLoginSuccess(demoUser);
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-white flex flex-col justify-between relative overflow-hidden selection:bg-blue-500 selection:text-white">
      {/* Background Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-[40%] right-[30%] w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Header */}
      <header className="w-full border-b border-white/10 bg-slate-950/70 backdrop-blur-xl relative z-20 py-4 px-6 sm:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3 select-none">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/25 border border-white/20">
            <Smartphone className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black tracking-tight flex items-center gap-1.5">
                <span className="bg-gradient-to-r from-white via-slate-100 to-blue-100 bg-clip-text text-transparent">HMW</span>
                <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent font-extrabold">Studio</span>
              </span>
            </div>
            <span className="text-[9px] uppercase tracking-widest text-white/50 block font-medium">
              Custom Phone Covers & 3D Studio
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleQuickDemoLogin('Guest Creator', 'guest@hmwpvtltd.com')}
            className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/15 backdrop-blur-md transition cursor-pointer flex items-center gap-1.5"
          >
            <span>Explore as Guest</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Main Login / Hero Split Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-8 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        
        {/* Left Column: Visual Showcase & Product Highlights */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-blue-500/20 via-indigo-500/20 to-purple-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>Official HMW Studio Platform</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1]">
            Create Custom Phone Covers with{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              Live 3D Studio
            </span>
          </h1>

          <p className="text-sm sm:text-base text-white/70 max-w-xl leading-relaxed">
            Sign in to customize 100+ phone models (Apple, Samsung, Google, OnePlus, Nothing, Xiaomi) with 1200 DPI UV laser precision, custom monograms, stickers, and MagSafe impact armor.
          </p>

          {/* Interactive Showcase Preview */}
          <div className="p-6 bg-slate-900/80 border border-white/10 rounded-3xl backdrop-blur-2xl shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <span className="text-[10px] uppercase font-bold text-blue-400 tracking-wider block">Live 3D Mockup</span>
                <h4 className="text-base font-black text-white">{showcaseModels[activeModelIdx].title}</h4>
                <p className="text-xs text-white/50">{showcaseModels[activeModelIdx].tag}</p>
              </div>

              <div className="flex gap-1.5">
                {showcaseModels.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveModelIdx(idx)}
                    className={`px-2.5 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
                      activeModelIdx === idx
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30'
                        : 'bg-white/5 text-white/60 hover:bg-white/10'
                    }`}
                  >
                    {item.model.brand}
                  </button>
                ))}
              </div>
            </div>

            <div className="py-4 flex items-center justify-center">
              <div className="w-48 sm:w-56 drop-shadow-[0_20px_40px_rgba(59,130,246,0.3)] transform hover:scale-105 transition duration-500">
                <PhoneCaseMockup
                  model={showcaseModels[activeModelIdx].model}
                  finish={CASE_FINISHES[0]}
                  design={{
                    id: `demo-${activeModelIdx}`,
                    title: showcaseModels[activeModelIdx].title,
                    modelId: showcaseModels[activeModelIdx].model.id,
                    finishId: 'tough-magsafe',
                    backgroundColor: '#0f172a',
                    artworkUrl: showcaseModels[activeModelIdx].art,
                    artworkScale: 1.0,
                    artworkPosition: { x: 0, y: 0 },
                    customTexts: [
                      {
                        id: 'txt-1',
                        text: 'HMW • 2026',
                        fontFamily: 'Inter, sans-serif',
                        fontSize: 20,
                        color: '#FFFFFF',
                        x: 50,
                        y: 78,
                        rotation: 0,
                        letterSpacing: 4,
                        style: 'glow'
                      }
                    ],
                    stickers: [
                      {
                        id: 'st-1',
                        emoji: '🔥',
                        x: 50,
                        y: 65,
                        size: 32,
                        rotation: 0
                      }
                    ],
                    showMagsafeRing: true,
                    magsafeRingColor: '#FFFFFF',
                    createdAt: new Date().toISOString(),
                    basePrice: 29.99
                  }}
                  viewAngle="perspective"
                  enableHoverTilt={true}
                />
              </div>
            </div>

            {/* Badges Grid */}
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-center">
              <div className="p-2 rounded-2xl bg-white/5 border border-white/5">
                <span className="text-[10px] text-white/50 block">Drop Armor</span>
                <span className="text-xs font-bold text-emerald-400">15ft Certified</span>
              </div>
              <div className="p-2 rounded-2xl bg-white/5 border border-white/5">
                <span className="text-[10px] text-white/50 block">UV Printing</span>
                <span className="text-xs font-bold text-blue-400">1200 DPI HD</span>
              </div>
              <div className="p-2 rounded-2xl bg-white/5 border border-white/5">
                <span className="text-[10px] text-white/50 block">Delivery</span>
                <span className="text-xs font-bold text-purple-400">Free Express</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Authentication Card Form */}
        <div className="lg:col-span-5 w-full">
          <div className="bg-slate-900/90 border border-white/15 rounded-3xl p-6 sm:p-8 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
            {/* Ambient inner glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* If in Forgot Password mode, show dedicated Reset Screen */}
            {authMode === 'forgot' ? (
              <div className="space-y-5">
                {/* Header with back button */}
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('signin');
                      setForgotStep('request');
                      setErrorMessage(null);
                      setResetSuccessMessage(null);
                    }}
                    className="flex items-center gap-1.5 text-xs font-bold text-blue-400 hover:text-blue-300 transition cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to Sign In</span>
                  </button>

                  <div className="flex items-center gap-1 text-[11px] font-semibold text-white/50 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                    <KeyRound className="w-3 h-3 text-amber-400" />
                    <span>Password Recovery</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
                    <span>Reset Your Password</span>
                  </h3>
                  <p className="text-xs text-white/60">
                    {forgotStep === 'request'
                      ? 'Enter your registered email address to receive a secure recovery code.'
                      : forgotStep === 'verify'
                      ? `We sent a 6-digit verification code to ${email || 'your email'}.`
                      : 'Your password has been successfully updated.'}
                  </p>
                </div>

                {/* Error Banner */}
                {errorMessage && (
                  <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300 text-xs font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-ping" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Success Banner */}
                {resetSuccessMessage && (
                  <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{resetSuccessMessage}</span>
                  </div>
                )}

                {/* Step 1: Request Code Form */}
                {forgotStep === 'request' && (
                  <form onSubmit={handleSendResetCode} className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-white/70 block mb-1.5">Registered Email</label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          required
                          placeholder="name@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none focus:border-blue-400 backdrop-blur-md transition"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-xl shadow-blue-500/25 transition cursor-pointer flex items-center justify-center gap-2 mt-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Recovery Code</span>
                    </button>
                  </form>
                )}

                {/* Step 2: Enter OTP & New Password */}
                {forgotStep === 'verify' && (
                  <form onSubmit={handleResetPassword} className="space-y-4">
                    {/* Simulated OTP banner badge */}
                    <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-white/60 block text-[10px] uppercase font-bold tracking-wider">Demo Test Code</span>
                        <span className="text-blue-300 font-mono font-bold text-sm tracking-widest">{generatedOtp}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setEnteredOtp(generatedOtp)}
                        className="px-2.5 py-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 rounded-lg text-[11px] font-bold transition cursor-pointer border border-blue-400/30"
                      >
                        Auto-Fill
                      </button>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-white/70 block mb-1.5">6-Digit Verification Code</label>
                      <input
                        type="text"
                        required
                        maxLength={6}
                        placeholder="Enter 6-digit code"
                        value={enteredOtp}
                        onChange={(e) => setEnteredOtp(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm text-center font-mono font-bold tracking-widest text-white placeholder-white/30 focus:outline-none focus:border-blue-400 backdrop-blur-md transition"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-white/70 block mb-1.5">New Password</label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input
                          type={showNewPassword ? 'text' : 'password'}
                          required
                          placeholder="Min 4 characters"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-11 py-3 text-xs text-white placeholder-white/30 focus:outline-none focus:border-blue-400 backdrop-blur-md transition"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition"
                        >
                          {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-white/70 block mb-1.5">Confirm New Password</label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input
                          type={showNewPassword ? 'text' : 'password'}
                          required
                          placeholder="Repeat new password"
                          value={confirmNewPassword}
                          onChange={(e) => setConfirmNewPassword(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none focus:border-blue-400 backdrop-blur-md transition"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 hover:from-emerald-500 hover:to-blue-500 text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-xl shadow-emerald-500/25 transition cursor-pointer flex items-center justify-center gap-2 mt-2"
                    >
                      <Check className="w-4 h-4" />
                      <span>Save New Password & Verify</span>
                    </button>
                  </form>
                )}

                {/* Step 3: Success Action */}
                {forgotStep === 'success' && (
                  <div className="space-y-4 pt-2">
                    <button
                      type="button"
                      onClick={handleLoginAfterReset}
                      className="w-full py-3.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-xl shadow-blue-500/25 transition cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>Continue to 3D Customizer Studio</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('signin');
                        setForgotStep('request');
                      }}
                      className="w-full py-2.5 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white rounded-2xl text-xs font-bold transition border border-white/10"
                    >
                      Return to Sign In
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Standard Sign In / Sign Up Flow */
              <>
                {/* Auth Toggle Tabs */}
                <div className="flex p-1 bg-white/5 border border-white/10 rounded-2xl mb-6 backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('signin');
                      setErrorMessage(null);
                    }}
                    className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                      authMode === 'signin'
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('signup');
                      setErrorMessage(null);
                    }}
                    className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                      authMode === 'signup'
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    Create Account
                  </button>
                </div>

                <div className="mb-6 space-y-1">
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    {authMode === 'signup' ? 'Join HMW Studio VIP' : 'Welcome Back'}
                  </h3>
                  <p className="text-xs text-white/60">
                    {authMode === 'signup'
                      ? 'Sign up to unlock 20% OFF and store custom 3D designs.'
                      : 'Enter your credentials to manage orders & custom cases.'}
                  </p>
                </div>

                {/* Error banner if any */}
                {errorMessage && (
                  <div className="p-3 mb-4 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300 text-xs font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-ping" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Login / Sign Up Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  {authMode === 'signup' && (
                    <div>
                      <label className="text-xs font-bold text-white/70 block mb-1.5">Full Name</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="e.g. Alex Morgan"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none focus:border-blue-400 backdrop-blur-md transition"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="text-xs font-bold text-white/70 block mb-1.5">Email Address</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none focus:border-blue-400 backdrop-blur-md transition"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-bold text-white/70">Password</label>
                      {authMode === 'signin' && (
                        <button
                          type="button"
                          onClick={() => {
                            setAuthMode('forgot');
                            setForgotStep('request');
                            setErrorMessage(null);
                            setResetSuccessMessage(null);
                          }}
                          className="text-[11px] text-blue-400 hover:underline cursor-pointer flex items-center gap-1 font-semibold"
                        >
                          <KeyRound className="w-3 h-3" />
                          <span>Forgot password?</span>
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-11 py-3 text-xs text-white placeholder-white/30 focus:outline-none focus:border-blue-400 backdrop-blur-md transition"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-xl shadow-blue-500/25 transition cursor-pointer flex items-center justify-center gap-2 mt-2"
                  >
                    <span>{authMode === 'signup' ? 'Create Account & Enter Studio' : 'Sign In to HMW Studio'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                {/* Divider */}
                <div className="relative my-6 text-center">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/10" />
                  </div>
                  <span className="relative bg-slate-900 px-3 text-[11px] font-bold uppercase tracking-wider text-white/40">
                    Or Quick Access
                  </span>
                </div>

                {/* 1-Click Demo Login Presets */}
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin('Alex Morgan', 'alex.morgan@hmwpvtltd.com')}
                    className="w-full py-2.5 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-xs font-bold text-white flex items-center justify-between transition cursor-pointer group"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-300 font-bold text-[10px]">
                        VIP
                      </div>
                      <div className="text-left">
                        <span className="block text-white group-hover:text-blue-300 transition">1-Click Demo: Alex Morgan</span>
                        <span className="text-[10px] text-white/40 block">Pre-loaded orders & custom designs</span>
                      </div>
                    </div>
                    <Zap className="w-4 h-4 text-amber-400" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin('Priya Sharma', 'priya.sharma@hmwpvtltd.com')}
                    className="w-full py-2.5 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-xs font-bold text-white flex items-center justify-between transition cursor-pointer group"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-lg bg-purple-500/20 border border-purple-400/30 flex items-center justify-center text-purple-300 font-bold text-[10px]">
                        Pro
                      </div>
                      <div className="text-left">
                        <span className="block text-white group-hover:text-purple-300 transition">1-Click Demo: Priya Sharma</span>
                        <span className="text-[10px] text-white/40 block">Design Studio Pro Creator</span>
                      </div>
                    </div>
                    <Zap className="w-4 h-4 text-amber-400" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin('Guest Creator', 'guest@hmwpvtltd.com')}
                    className="w-full py-2.5 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-xs font-bold text-white flex items-center justify-between transition cursor-pointer group"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-lg bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300 font-bold text-[10px]">
                        Guest
                      </div>
                      <div className="text-left">
                        <span className="block text-white group-hover:text-emerald-300 transition">Continue as Guest</span>
                        <span className="text-[10px] text-white/40 block">Clean slate & private workspace</span>
                      </div>
                    </div>
                    <User className="w-4 h-4 text-emerald-400" />
                  </button>
                </div>

                {/* Terms notice */}
                <p className="text-[11px] text-white/40 text-center mt-6">
                  By continuing, you agree to HMW Studio Terms of Service & Privacy Policy.
                </p>
              </>
            )}
          </div>
        </div>
      </main>

      {/* Footer info */}
      <footer className="w-full py-4 px-6 border-t border-white/10 bg-slate-950/80 text-center text-xs text-white/40">
        © {new Date().getFullYear()} HMW PVT LTD. All rights reserved. Precision 3D Customizer Studio.
      </footer>
    </div>
  );
};
