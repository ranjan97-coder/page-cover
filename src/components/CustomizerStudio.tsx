import React, { useState } from 'react';
import { PhoneModel, CaseFinish, CaseDesign, CustomText, CustomSticker, PhoneBrand } from '../types';
import { PHONE_MODELS, BRAND_LIST } from '../data/phoneModels';
import { CASE_FINISHES } from '../data/caseFinishes';
import { ART_PRESETS, GRADIENT_PRESETS, SOLID_COLORS, STICKER_LIBRARY, FONT_OPTIONS, AI_INSPIRATIONS } from '../data/patternsAndArt';
import { PhoneCaseMockup } from './PhoneCaseMockup';
import { 
  Sparkles, 
  Upload, 
  Type, 
  Smile, 
  Layers, 
  Palette, 
  RotateCw, 
  RotateCcw,
  FlipHorizontal,
  FlipVertical,
  Move,
  Sun,
  Contrast,
  Maximize2,
  Trash2, 
  Plus, 
  Check, 
  ShoppingCart, 
  Bookmark, 
  ShieldCheck, 
  Zap, 
  Eye, 
  Sliders, 
  Smartphone, 
  ChevronRight,
  Shuffle,
  RefreshCw,
  Crop,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';

interface CustomizerStudioProps {
  initialModelId?: string;
  initialDesign?: CaseDesign;
  onAddToCart: (design: CaseDesign, model: PhoneModel, finish: CaseFinish) => void;
  onSaveDesign: (design: CaseDesign) => void;
}

export const CustomizerStudio: React.FC<CustomizerStudioProps> = ({
  initialModelId = 'iphone-16-pro-max',
  initialDesign,
  onAddToCart,
  onSaveDesign
}) => {
  // Active selected brand & model
  const [selectedBrand, setSelectedBrand] = useState<PhoneBrand>('Apple');
  const [selectedModelId, setSelectedModelId] = useState<string>(initialModelId);
  const [selectedFinishId, setSelectedFinishId] = useState<string>(initialDesign?.finishId || 'tough-magsafe');

  // Studio tabs: 'device' | 'finish' | 'art' | 'text' | 'stickers' | 'ai'
  const [activeTab, setActiveTab] = useState<'device' | 'finish' | 'art' | 'text' | 'stickers' | 'ai'>('art');

  // View angle
  const [viewAngle, setViewAngle] = useState<'flat' | 'tilt-left' | 'tilt-right' | 'perspective'>('flat');

  // Design state
  const [design, setDesign] = useState<CaseDesign>(
    initialDesign || {
      id: `custom-${Date.now()}`,
      title: 'My Custom Masterpiece',
      modelId: initialModelId,
      finishId: 'tough-magsafe',
      backgroundColor: '#111827',
      gradientSecondaryColor: '#4f46e5',
      gradientAngle: 135,
      artworkUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80',
      artworkScale: 1.0,
      artworkPosition: { x: 0, y: 0 },
      artworkFilter: 'none',
      customTexts: [
        {
          id: 'txt-1',
          text: 'STUDIO 2026',
          fontFamily: 'Inter, sans-serif',
          fontSize: 22,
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
          size: 36,
          rotation: -5
        }
      ],
      showMagsafeRing: true,
      magsafeRingColor: '#FFFFFF',
      createdAt: new Date().toISOString(),
      basePrice: 899
    }
  );

  // Active selected text/sticker for inspector
  const [selectedTextId, setSelectedTextId] = useState<string | null>(null);
  const [selectedStickerId, setSelectedStickerId] = useState<string | null>(null);

  // New text input draft
  const [newTextDraft, setNewTextDraft] = useState('');

  // AI Prompt Draft
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  // Toast / Status message
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Find active model and finish
  const currentModel = PHONE_MODELS.find((m) => m.id === selectedModelId) || PHONE_MODELS[0];
  const currentFinish = CASE_FINISHES.find((f) => f.id === selectedFinishId) || CASE_FINISHES[0];

  // Calculate dynamic price
  const totalPrice = (currentModel.basePrice + currentFinish.priceAddon).toFixed(0);

  // Handle Model switch
  const handleSelectModel = (model: PhoneModel) => {
    setSelectedModelId(model.id);
    setSelectedBrand(model.brand);
    setDesign((prev) => ({ ...prev, modelId: model.id }));
  };

  // Handle Photo upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setDesign((prev) => ({
            ...prev,
            artworkUrl: event.target!.result as string,
            artworkScale: 1.0,
            artworkPosition: { x: 0, y: 0 },
            artworkRotation: 0,
            artworkFit: 'cover',
            artworkFlipH: false,
            artworkFlipV: false,
            artworkBrightness: 100,
            artworkContrast: 100,
            artworkOpacity: 1,
            artworkBlur: 0
          }));
          showToast('Image uploaded! You can now drag to move, zoom & rotate.');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Add Custom Text
  const handleAddText = () => {
    if (!newTextDraft.trim()) return;
    const newText: CustomText = {
      id: `txt-${Date.now()}`,
      text: newTextDraft,
      fontFamily: 'Inter, sans-serif',
      fontSize: 24,
      color: '#FFFFFF',
      x: 50,
      y: 50,
      rotation: 0,
      letterSpacing: 2,
      style: 'normal'
    };
    setDesign((prev) => ({
      ...prev,
      customTexts: [...prev.customTexts, newText]
    }));
    setSelectedTextId(newText.id);
    setNewTextDraft('');
    showToast('Custom text added!');
  };

  // Add Sticker
  const handleAddSticker = (emoji: string) => {
    const newSticker: CustomSticker = {
      id: `st-${Date.now()}`,
      emoji,
      x: 50,
      y: 50,
      size: 38,
      rotation: 0
    };
    setDesign((prev) => ({
      ...prev,
      stickers: [...prev.stickers, newSticker]
    }));
    setSelectedStickerId(newSticker.id);
    showToast(`Added ${emoji} badge!`);
  };

  // AI Generator Simulator
  const handleGenerateAiArt = (promptText?: string) => {
    const textToUse = promptText || aiPrompt || 'Futuristic cyber aesthetic';
    setIsGeneratingAi(true);
    setTimeout(() => {
      // Pick dynamic aesthetic from curated presets based on prompt keywords
      const lower = textToUse.toLowerCase();
      let chosenArt = ART_PRESETS[0];
      let chosenGrad = GRADIENT_PRESETS[2];

      if (lower.includes('flower') || lower.includes('cherry') || lower.includes('nature') || lower.includes('botanical')) {
        chosenArt = ART_PRESETS[1];
        chosenGrad = GRADIENT_PRESETS[3];
      } else if (lower.includes('gold') || lower.includes('luxury') || lower.includes('marble')) {
        chosenArt = ART_PRESETS[3];
        chosenGrad = GRADIENT_PRESETS[5];
      } else if (lower.includes('retro') || lower.includes('synth') || lower.includes('sunset')) {
        chosenArt = ART_PRESETS[4];
        chosenGrad = GRADIENT_PRESETS[1];
      } else if (lower.includes('minimal') || lower.includes('line')) {
        chosenArt = ART_PRESETS[6];
        chosenGrad = GRADIENT_PRESETS[4];
      } else if (lower.includes('space') || lower.includes('galaxy') || lower.includes('nebula')) {
        chosenArt = ART_PRESETS[7];
        chosenGrad = GRADIENT_PRESETS[0];
      } else {
        const randIndex = Math.floor(Math.random() * ART_PRESETS.length);
        chosenArt = ART_PRESETS[randIndex];
      }

      setDesign((prev) => ({
        ...prev,
        title: `AI Art: ${textToUse.slice(0, 20)}...`,
        artworkUrl: chosenArt.url,
        backgroundColor: chosenGrad.from,
        gradientSecondaryColor: chosenGrad.to,
        isAiGenerated: true
      }));
      setIsGeneratingAi(false);
      showToast('AI Pattern Generated!');
    }, 1200);
  };

  // Randomize Design
  const handleRandomize = () => {
    const randArt = ART_PRESETS[Math.floor(Math.random() * ART_PRESETS.length)];
    const randGrad = GRADIENT_PRESETS[Math.floor(Math.random() * GRADIENT_PRESETS.length)];
    const randSticker = STICKER_LIBRARY[Math.floor(Math.random() * STICKER_LIBRARY.length)];

    setDesign((prev) => ({
      ...prev,
      title: `Remix ${randArt.name}`,
      artworkUrl: randArt.url,
      backgroundColor: randGrad.from,
      gradientSecondaryColor: randGrad.to,
      gradientAngle: randGrad.angle,
      stickers: [
        {
          id: `st-${Date.now()}`,
          emoji: randSticker.emoji,
          x: 50,
          y: 60,
          size: 34,
          rotation: (Math.random() - 0.5) * 30
        }
      ]
    }));
    showToast('Design randomized!');
  };

  // Active text in inspector
  const activeText = design.customTexts.find((t) => t.id === selectedTextId);
  const activeSticker = design.stickers.find((s) => s.id === selectedStickerId);

  return (
    <div id="customizer-studio" className="relative w-full max-w-7xl mx-auto px-4 sm:px-8 py-8">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-blue-500/15 text-blue-400 border border-blue-400/20 backdrop-blur-md">
              Interactive 3D Creator
            </span>
            <span className="text-xs text-white/50">All Phone Models Supported</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
            Design Your Custom Phone Cover
          </h2>
          <p className="text-sm text-white/60">
            Selected: <span className="font-semibold text-white">{currentModel.name}</span> • Finish:{' '}
            <span className="font-semibold text-blue-400">{currentFinish.name}</span>
          </p>
        </div>

        {/* Action Controls Top */}
        <div className="flex items-center gap-3">
          <button
            id="randomize-btn"
            onClick={handleRandomize}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white/80 bg-white/5 hover:bg-white/15 hover:text-white rounded-full border border-white/10 backdrop-blur-md transition cursor-pointer"
          >
            <Shuffle className="w-4 h-4 text-purple-400" />
            Remix
          </button>

          <button
            id="save-design-top-btn"
            onClick={() => {
              onSaveDesign({ ...design, modelId: selectedModelId, finishId: selectedFinishId as any });
              showToast('Saved to your Profile Designs!');
            }}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white/90 bg-white/10 hover:bg-white/20 rounded-full border border-white/15 backdrop-blur-md transition cursor-pointer"
          >
            <Bookmark className="w-4 h-4 text-blue-400" />
            Save Design
          </button>

          <button
            id="add-to-cart-top-btn"
            onClick={() => {
              onAddToCart({ ...design, modelId: selectedModelId, finishId: selectedFinishId as any }, currentModel, currentFinish);
              showToast('Added to Cart!');
            }}
            className="flex items-center gap-2 px-5 py-2 text-sm font-bold text-slate-950 bg-white hover:bg-white/90 rounded-full shadow-lg shadow-white/10 transition cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4 text-blue-600" />
            Add to Cart (${totalPrice})
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900/90 border border-blue-400/40 text-white px-4 py-3 rounded-2xl shadow-2xl backdrop-blur-xl flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-blue-400" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Studio Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
        {/* Left Column: Live Phone Mockup & 3D Lighting Stage */}
        <div className="lg:col-span-5 flex flex-col items-center justify-start bg-white/5 border border-white/10 rounded-[32px] p-6 relative backdrop-blur-2xl shadow-2xl overflow-hidden">
          {/* Ambient inner card glow */}
          <div className="absolute top-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

          {/* View Angle Pill Controls */}
          <div className="w-full flex items-center justify-between mb-4 relative z-10">
            <span className="text-xs font-medium text-white/50 flex items-center gap-1">
              <Eye className="w-3.5 h-3.5 text-blue-400" />
              Hover to tilt 3D
            </span>

            <div className="flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10 backdrop-blur-md">
              <button
                onClick={() => setViewAngle('flat')}
                className={`px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold transition cursor-pointer ${
                  viewAngle === 'flat' ? 'bg-white text-slate-950 shadow-md font-bold' : 'text-white/60 hover:text-white'
                }`}
              >
                Front
              </button>
              <button
                onClick={() => setViewAngle('tilt-left')}
                className={`px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold transition cursor-pointer ${
                  viewAngle === 'tilt-left' ? 'bg-white text-slate-950 shadow-md font-bold' : 'text-white/60 hover:text-white'
                }`}
              >
                Left 3D
              </button>
              <button
                onClick={() => setViewAngle('tilt-right')}
                className={`px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold transition cursor-pointer ${
                  viewAngle === 'tilt-right' ? 'bg-white text-slate-950 shadow-md font-bold' : 'text-white/60 hover:text-white'
                }`}
              >
                Right 3D
              </button>
              <button
                onClick={() => setViewAngle('perspective')}
                className={`px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold transition cursor-pointer ${
                  viewAngle === 'perspective' ? 'bg-white text-slate-950 shadow-md font-bold' : 'text-white/60 hover:text-white'
                }`}
              >
                Tilt 3D
              </button>
            </div>
          </div>

          {/* Realistic Phone Case Canvas */}
          <div className="py-6 flex items-center justify-center w-full min-h-[480px] relative z-10">
            <PhoneCaseMockup
              model={currentModel}
              finish={currentFinish}
              design={design}
              size="lg"
              interactive={true}
              viewAngle={viewAngle}
              isArtCustomizing={activeTab === 'art'}
              onUpdateArtworkPosition={(pos) => setDesign((prev) => ({ ...prev, artworkPosition: pos }))}
              onSelectArtwork={() => setActiveTab('art')}
              onSelectText={(id) => {
                setSelectedTextId(id);
                setActiveTab('text');
              }}
              onSelectSticker={(id) => {
                setSelectedStickerId(id);
                setActiveTab('stickers');
              }}
            />
          </div>

          {/* Phone Model & Protection Badges */}
          <div className="w-full mt-4 pt-4 border-t border-white/10 flex items-center justify-between relative z-10">
            <div>
              <span className="text-xs text-white/50">Target Device</span>
              <p className="text-sm font-bold text-white flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-blue-400" />
                {currentModel.name}
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-white/50">Impact Protection</span>
              <p className="text-xs font-semibold text-emerald-400 flex items-center gap-1 justify-end">
                <ShieldCheck className="w-3.5 h-3.5" />
                {currentFinish.protectionLevel}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Customization Toolkit & Controls */}
        <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-[32px] p-6 backdrop-blur-2xl shadow-2xl flex flex-col relative overflow-hidden">
          {/* Ambient inner glow */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto p-1.5 bg-white/5 border border-white/10 rounded-full backdrop-blur-xl mb-6 scrollbar-none relative z-10">
            <button
              onClick={() => setActiveTab('device')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                activeTab === 'device'
                  ? 'bg-white text-slate-950 font-bold shadow-md'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              1. Model
            </button>

            <button
              onClick={() => setActiveTab('finish')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                activeTab === 'finish'
                  ? 'bg-white text-slate-950 font-bold shadow-md'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              2. Material
            </button>

            <button
              onClick={() => setActiveTab('art')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                activeTab === 'art'
                  ? 'bg-white text-slate-950 font-bold shadow-md'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <Palette className="w-3.5 h-3.5" />
              3. Art & Colors
            </button>

            <button
              onClick={() => setActiveTab('text')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                activeTab === 'text'
                  ? 'bg-white text-slate-950 font-bold shadow-md'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <Type className="w-3.5 h-3.5" />
              4. Monogram
            </button>

            <button
              onClick={() => setActiveTab('stickers')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                activeTab === 'stickers'
                  ? 'bg-white text-slate-950 font-bold shadow-md'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <Smile className="w-3.5 h-3.5" />
              5. Badges
            </button>

            <button
              onClick={() => setActiveTab('ai')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                activeTab === 'ai'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold shadow-md'
                  : 'text-purple-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              AI Studio
            </button>
          </div>

          {/* TAB 1: DEVICE & PHONE MODEL SELECTOR */}
          {activeTab === 'device' && (
            <div className="py-2 space-y-4 relative z-10">
              {/* Brand Pills */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-white/50 block mb-2">
                  Select Phone Brand
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {BRAND_LIST.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => {
                        setSelectedBrand(brand);
                        const firstModel = PHONE_MODELS.find((m) => m.brand === brand);
                        if (firstModel) handleSelectModel(firstModel);
                      }}
                      className={`py-2 px-3 rounded-full text-xs font-semibold border transition cursor-pointer ${
                        selectedBrand === brand
                          ? 'bg-white text-slate-950 border-white shadow-md font-bold'
                          : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:border-white/20'
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              {/* Models List */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-white/50 block mb-2">
                  Select {selectedBrand} Model
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[340px] overflow-y-auto pr-1">
                  {PHONE_MODELS.filter((m) => m.brand === selectedBrand).map((model) => (
                    <div
                      key={model.id}
                      onClick={() => handleSelectModel(model)}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                        selectedModelId === model.id
                          ? 'bg-white/15 border-blue-400 ring-1 ring-blue-400 shadow-md backdrop-blur-md'
                          : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 backdrop-blur-sm'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-sm font-bold text-white">{model.name}</h4>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-white/70">
                            {model.releaseYear}
                          </span>
                        </div>
                        <p className="text-xs text-white/50 mt-0.5">{model.dimensions}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-blue-400">₹{model.basePrice}</span>
                        {selectedModelId === model.id && (
                          <Check className="w-4 h-4 text-blue-400 ml-auto mt-1" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CASE MATERIAL & FINISH SELECTOR */}
          {activeTab === 'finish' && (
            <div className="py-2 space-y-4 relative z-10">
              <label className="text-xs font-semibold uppercase tracking-wider text-white/50 block">
                Choose Case Material & Protection Level
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto pr-1">
                {CASE_FINISHES.map((finish) => {
                  // Render mini texture swatch
                  const renderFinishSwatch = () => {
                    switch (finish.id) {
                      case 'frosted-matte':
                        return (
                          <div className="w-6 h-6 rounded-lg bg-neutral-800 border border-white/20 relative overflow-hidden flex items-center justify-center">
                            <div className="w-full h-full bg-gradient-to-br from-neutral-700 to-neutral-900 opacity-90"></div>
                            <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]"></div>
                          </div>
                        );
                      case 'slim-snap':
                        return (
                          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-600 border border-white/20 relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -rotate-45 transform"></div>
                          </div>
                        );
                      case 'vegan-leather':
                        return (
                          <div className="w-6 h-6 rounded-lg bg-amber-950 border border-amber-800/60 relative overflow-hidden flex items-center justify-center">
                            <div className="w-full h-full opacity-40 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:3px_3px]"></div>
                            <div className="absolute inset-0.5 rounded border border-dashed border-amber-600/40"></div>
                          </div>
                        );
                      case 'carbon-fiber':
                        return (
                          <div className="w-6 h-6 rounded-lg bg-neutral-950 border border-white/20 relative overflow-hidden">
                            <div className="w-full h-full opacity-60 bg-[linear-gradient(45deg,#27272a_25%,transparent_25%),linear-gradient(-45deg,#27272a_25%,transparent_25%)] [background-size:4px_4px]"></div>
                          </div>
                        );
                      case 'holographic':
                        return (
                          <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-pink-500 via-cyan-400 to-yellow-300 border border-white/20 relative overflow-hidden shadow-inner">
                            <div className="absolute inset-0 bg-white/30 mix-blend-overlay"></div>
                          </div>
                        );
                      case 'biodegradable':
                        return (
                          <div className="w-6 h-6 rounded-lg bg-[#d7ccc8] border border-[#a1887f] relative overflow-hidden">
                            <div className="w-full h-full opacity-50 bg-[radial-gradient(circle,#5d4037_1px,transparent_1px)] [background-size:4px_4px]"></div>
                          </div>
                        );
                      case 'glitter-sparkle':
                        return (
                          <div className="w-6 h-6 rounded-lg bg-slate-900 border border-white/20 relative overflow-hidden flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-yellow-300 rounded-full animate-ping opacity-80"></div>
                            <div className="w-1 h-1 bg-cyan-300 rounded-full absolute top-1 right-1"></div>
                          </div>
                        );
                      default:
                        return (
                          <div className="w-6 h-6 rounded-lg bg-neutral-900 border border-neutral-700 relative overflow-hidden flex items-center justify-center">
                            <div className="w-3 h-3 rounded-full border border-blue-400"></div>
                          </div>
                        );
                    }
                  };

                  return (
                    <div
                      key={finish.id}
                      onClick={() => {
                        setSelectedFinishId(finish.id);
                        setDesign((prev) => ({ ...prev, finishId: finish.id }));
                      }}
                      className={`p-4 rounded-2xl border cursor-pointer transition relative flex flex-col justify-between ${
                        selectedFinishId === finish.id
                          ? 'bg-white/15 border-blue-400 ring-1 ring-blue-400 shadow-lg backdrop-blur-md'
                          : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 backdrop-blur-sm'
                      }`}
                    >
                      <div>
                        {finish.badge && (
                          <span className="absolute top-3 right-3 text-[9px] font-bold px-2 py-0.5 rounded-full bg-blue-500 text-white shadow">
                            {finish.badge}
                          </span>
                        )}
                        <div className="flex items-center gap-2.5 mb-1.5">
                          {renderFinishSwatch()}
                          <h4 className="text-sm font-bold text-white pr-12">{finish.name}</h4>
                        </div>
                        <p className="text-xs text-white/60 line-clamp-2">{finish.tagline}</p>
                      </div>

                      <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                        <span className="text-emerald-400 font-medium">{finish.protectionLevel}</span>
                        <span className="font-bold text-blue-400">
                          {finish.priceAddon === 0 ? 'Included' : `+₹${finish.priceAddon}`}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: ARTWORK, COLORS & GRADIENTS */}
          {activeTab === 'art' && (
            <div className="py-2 space-y-5 max-h-[420px] overflow-y-auto pr-1 relative z-10">
              {/* Upload Custom Image */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-white/50 block mb-2">
                  Upload Your Own Photo or Graphic
                </label>
                <div className="border border-dashed border-white/20 hover:border-blue-400/80 rounded-2xl p-5 text-center bg-white/5 hover:bg-white/10 transition flex flex-col items-center justify-center cursor-pointer relative backdrop-blur-md">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                  <Upload className="w-6 h-6 text-blue-400 mb-1" />
                  <p className="text-sm font-semibold text-white">Click or drag image here</p>
                  <p className="text-xs text-white/50 mt-0.5">Supports PNG, JPG, WEBP (High Res recommended)</p>
                </div>
              </div>

              {/* Curated Preset Artwork */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-white/50 block mb-2">
                  Or Pick Curated Designer Artwork
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {ART_PRESETS.map((art) => (
                    <button
                      key={art.id}
                      onClick={() => {
                        setDesign((prev) => ({
                          ...prev,
                          artworkUrl: art.url,
                          title: art.name
                        }));
                        showToast(`Applied ${art.name}!`);
                      }}
                      className={`relative aspect-square rounded-xl overflow-hidden border transition group ${
                        design.artworkUrl === art.url
                          ? 'border-blue-400 ring-2 ring-blue-400'
                          : 'border-white/10 hover:border-white/30'
                      }`}
                    >
                      <img
                        src={art.thumbnail}
                        alt={art.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                        referrerPolicy="no-referrer"
                      />
                      {design.artworkUrl === art.url && (
                        <div className="absolute inset-0 bg-blue-500/30 flex items-center justify-center">
                          <Check className="w-4 h-4 text-white bg-blue-500 rounded-full p-0.5" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Complete Photo Customization Suite */}
              {design.artworkUrl && (
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-4 backdrop-blur-md">
                  {/* Photo Header & Quick Actions */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/20 shrink-0">
                        <img
                          src={design.artworkUrl}
                          alt="Thumbnail"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white flex items-center gap-1.5">
                          <Sliders className="w-3.5 h-3.5 text-blue-400" />
                          Photo Customizer
                        </span>
                        <p className="text-[10px] text-white/50">Drag on phone case or tune below</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          setDesign((prev) => ({
                            ...prev,
                            artworkScale: 1.0,
                            artworkPosition: { x: 0, y: 0 },
                            artworkRotation: 0,
                            artworkFlipH: false,
                            artworkFlipV: false,
                            artworkBrightness: 100,
                            artworkContrast: 100,
                            artworkOpacity: 1,
                            artworkBlur: 0,
                            artworkFilter: 'none'
                          }));
                          showToast('Reset photo transformations!');
                        }}
                        className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-[11px] font-medium flex items-center gap-1 transition cursor-pointer"
                        title="Reset all transforms"
                      >
                        <RefreshCw className="w-3 h-3 text-blue-400" />
                        <span>Reset</span>
                      </button>

                      <button
                        onClick={() => {
                          setDesign((prev) => ({ ...prev, artworkUrl: undefined }));
                          showToast('Removed photo');
                        }}
                        className="p-1.5 rounded-full bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 hover:text-rose-300 border border-rose-500/30 text-xs transition cursor-pointer"
                        title="Remove Photo"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* 1. Quick Alignments & Safe Area Presets */}
                  <div>
                    <label className="text-[11px] font-semibold text-white/70 flex items-center justify-between mb-2">
                      <span className="flex items-center gap-1">
                        <Move className="w-3.5 h-3.5 text-blue-400" />
                        Quick Align & Safe Zone
                      </span>
                      <span className="text-[10px] text-blue-400 font-mono">
                        X: {design.artworkPosition?.x || 0}% | Y: {design.artworkPosition?.y || 0}%
                      </span>
                    </label>

                    {/* D-Pad & Presets Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {/* Safe Area One-Click Preset */}
                      <button
                        onClick={() => {
                          setDesign((prev) => ({
                            ...prev,
                            artworkPosition: { x: 0, y: 32 }
                          }));
                          showToast('Aligned below camera lenses!');
                        }}
                        className="p-2 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 border border-blue-400/40 text-blue-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer shadow-sm"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                        <span>Below Camera (Safe Area)</span>
                      </button>

                      <button
                        onClick={() => {
                          setDesign((prev) => ({
                            ...prev,
                            artworkPosition: { x: 0, y: 0 }
                          }));
                          showToast('Centered photo!');
                        }}
                        className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/90 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-white/60" />
                        <span>Exact Center</span>
                      </button>
                    </div>

                    {/* Alignment pills */}
                    <div className="grid grid-cols-4 gap-1.5 mt-2">
                      <button
                        onClick={() =>
                          setDesign((prev) => ({ ...prev, artworkPosition: { x: 0, y: -25 } }))
                        }
                        className="py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] text-white/80 transition cursor-pointer flex items-center justify-center gap-1"
                      >
                        <ArrowUp className="w-3 h-3 text-blue-400" />
                        Top
                      </button>
                      <button
                        onClick={() =>
                          setDesign((prev) => ({ ...prev, artworkPosition: { x: 0, y: 40 } }))
                        }
                        className="py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] text-white/80 transition cursor-pointer flex items-center justify-center gap-1"
                      >
                        <ArrowDown className="w-3 h-3 text-blue-400" />
                        Bottom
                      </button>
                      <button
                        onClick={() =>
                          setDesign((prev) => ({ ...prev, artworkPosition: { x: -25, y: 0 } }))
                        }
                        className="py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] text-white/80 transition cursor-pointer flex items-center justify-center gap-1"
                      >
                        <ArrowLeft className="w-3 h-3 text-blue-400" />
                        Left
                      </button>
                      <button
                        onClick={() =>
                          setDesign((prev) => ({ ...prev, artworkPosition: { x: 25, y: 0 } }))
                        }
                        className="py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] text-white/80 transition cursor-pointer flex items-center justify-center gap-1"
                      >
                        <ArrowRight className="w-3 h-3 text-blue-400" />
                        Right
                      </button>
                    </div>
                  </div>

                  {/* 2. Position X & Y Fine-Tuning Sliders */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div>
                      <div className="flex justify-between text-[11px] text-white/60 mb-1">
                        <span>Horizontal (X)</span>
                        <span className="font-mono">{design.artworkPosition?.x || 0}%</span>
                      </div>
                      <input
                        type="range"
                        min="-100"
                        max="100"
                        step="1"
                        value={design.artworkPosition?.x || 0}
                        onChange={(e) => {
                          const val = parseInt(e.target.value);
                          setDesign((prev) => ({
                            ...prev,
                            artworkPosition: { ...(prev.artworkPosition || { x: 0, y: 0 }), x: val }
                          }));
                        }}
                        className="w-full accent-blue-500"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] text-white/60 mb-1">
                        <span>Vertical (Y)</span>
                        <span className="font-mono">{design.artworkPosition?.y || 0}%</span>
                      </div>
                      <input
                        type="range"
                        min="-100"
                        max="100"
                        step="1"
                        value={design.artworkPosition?.y || 0}
                        onChange={(e) => {
                          const val = parseInt(e.target.value);
                          setDesign((prev) => ({
                            ...prev,
                            artworkPosition: { ...(prev.artworkPosition || { x: 0, y: 0 }), y: val }
                          }));
                        }}
                        className="w-full accent-blue-500"
                      />
                    </div>
                  </div>

                  {/* 3. Scale / Zoom & Framing Fit */}
                  <div className="space-y-2 pt-2 border-t border-white/10">
                    <div className="flex items-center justify-between text-[11px] text-white/70">
                      <span className="font-semibold flex items-center gap-1">
                        <Crop className="w-3.5 h-3.5 text-blue-400" />
                        Scale / Zoom
                      </span>
                      <span className="font-mono text-blue-400 font-bold">
                        {Math.round((design.artworkScale || 1) * 100)}%
                      </span>
                    </div>

                    <input
                      type="range"
                      min="0.5"
                      max="3.0"
                      step="0.05"
                      value={design.artworkScale || 1}
                      onChange={(e) =>
                        setDesign((prev) => ({ ...prev, artworkScale: parseFloat(e.target.value) }))
                      }
                      className="w-full accent-blue-500"
                    />

                    {/* Scale Quick Presets & Fit Modes */}
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <div className="flex items-center gap-1">
                        {[
                          { label: '50%', val: 0.5 },
                          { label: '100%', val: 1.0 },
                          { label: '150%', val: 1.5 },
                          { label: '200%', val: 2.0 }
                        ].map((btn) => (
                          <button
                            key={btn.label}
                            onClick={() => setDesign((prev) => ({ ...prev, artworkScale: btn.val }))}
                            className={`px-2 py-1 rounded-md text-[10px] font-medium transition cursor-pointer ${
                              Math.abs((design.artworkScale || 1) - btn.val) < 0.05
                                ? 'bg-blue-500 text-white font-bold'
                                : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            {btn.label}
                          </button>
                        ))}
                      </div>

                      {/* Fit Mode Toggle */}
                      <div className="flex items-center gap-1 bg-white/5 p-0.5 rounded-lg border border-white/10">
                        {(['cover', 'contain', 'fill'] as const).map((fitMode) => (
                          <button
                            key={fitMode}
                            onClick={() => setDesign((prev) => ({ ...prev, artworkFit: fitMode }))}
                            className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold transition cursor-pointer ${
                              (design.artworkFit || 'cover') === fitMode
                                ? 'bg-white text-slate-950 shadow'
                                : 'text-white/50 hover:text-white'
                            }`}
                          >
                            {fitMode}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 4. Rotation & Mirror / Flip */}
                  <div className="space-y-2 pt-2 border-t border-white/10">
                    <div className="flex items-center justify-between text-[11px] text-white/70">
                      <span className="font-semibold flex items-center gap-1">
                        <RotateCw className="w-3.5 h-3.5 text-blue-400" />
                        Rotation & Flip
                      </span>
                      <span className="font-mono text-blue-400 font-bold">
                        {design.artworkRotation || 0}°
                      </span>
                    </div>

                    <input
                      type="range"
                      min="0"
                      max="360"
                      step="5"
                      value={design.artworkRotation || 0}
                      onChange={(e) =>
                        setDesign((prev) => ({ ...prev, artworkRotation: parseInt(e.target.value) }))
                      }
                      className="w-full accent-blue-500"
                    />

                    <div className="grid grid-cols-4 gap-1.5">
                      <button
                        onClick={() =>
                          setDesign((prev) => ({
                            ...prev,
                            artworkRotation: ((prev.artworkRotation || 0) - 90 + 360) % 360
                          }))
                        }
                        className="py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] text-white/80 transition cursor-pointer flex items-center justify-center gap-1"
                      >
                        <RotateCcw className="w-3 h-3 text-blue-400" />
                        -90°
                      </button>

                      <button
                        onClick={() =>
                          setDesign((prev) => ({
                            ...prev,
                            artworkRotation: ((prev.artworkRotation || 0) + 90) % 360
                          }))
                        }
                        className="py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] text-white/80 transition cursor-pointer flex items-center justify-center gap-1"
                      >
                        <RotateCw className="w-3 h-3 text-blue-400" />
                        +90°
                      </button>

                      <button
                        onClick={() =>
                          setDesign((prev) => ({
                            ...prev,
                            artworkFlipH: !prev.artworkFlipH
                          }))
                        }
                        className={`py-1.5 rounded-lg border text-[11px] transition cursor-pointer flex items-center justify-center gap-1 ${
                          design.artworkFlipH
                            ? 'bg-blue-500/20 border-blue-400/40 text-blue-300 font-bold'
                            : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/80'
                        }`}
                      >
                        <FlipHorizontal className="w-3 h-3" />
                        Flip H
                      </button>

                      <button
                        onClick={() =>
                          setDesign((prev) => ({
                            ...prev,
                            artworkFlipV: !prev.artworkFlipV
                          }))
                        }
                        className={`py-1.5 rounded-lg border text-[11px] transition cursor-pointer flex items-center justify-center gap-1 ${
                          design.artworkFlipV
                            ? 'bg-blue-500/20 border-blue-400/40 text-blue-300 font-bold'
                            : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/80'
                        }`}
                      >
                        <FlipVertical className="w-3 h-3" />
                        Flip V
                      </button>
                    </div>
                  </div>

                  {/* 5. Lighting & Pro Adjustments (Brightness, Contrast, Opacity) */}
                  <div className="space-y-2.5 pt-2 border-t border-white/10">
                    <span className="text-[11px] font-semibold text-white/70 flex items-center gap-1">
                      <Sun className="w-3.5 h-3.5 text-amber-400" />
                      Pro Lighting & Adjustments
                    </span>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <div className="flex justify-between text-[10px] text-white/60 mb-0.5">
                          <span>Brightness</span>
                          <span className="font-mono">{design.artworkBrightness ?? 100}%</span>
                        </div>
                        <input
                          type="range"
                          min="50"
                          max="150"
                          step="5"
                          value={design.artworkBrightness ?? 100}
                          onChange={(e) =>
                            setDesign((prev) => ({
                              ...prev,
                              artworkBrightness: parseInt(e.target.value)
                            }))
                          }
                          className="w-full accent-amber-400"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-[10px] text-white/60 mb-0.5">
                          <span>Contrast</span>
                          <span className="font-mono">{design.artworkContrast ?? 100}%</span>
                        </div>
                        <input
                          type="range"
                          min="50"
                          max="150"
                          step="5"
                          value={design.artworkContrast ?? 100}
                          onChange={(e) =>
                            setDesign((prev) => ({
                              ...prev,
                              artworkContrast: parseInt(e.target.value)
                            }))
                          }
                          className="w-full accent-blue-400"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <div className="flex justify-between text-[10px] text-white/60 mb-0.5">
                          <span>Opacity</span>
                          <span className="font-mono">
                            {Math.round((design.artworkOpacity ?? 1) * 100)}%
                          </span>
                        </div>
                        <input
                          type="range"
                          min="0.1"
                          max="1.0"
                          step="0.05"
                          value={design.artworkOpacity ?? 1}
                          onChange={(e) =>
                            setDesign((prev) => ({
                              ...prev,
                              artworkOpacity: parseFloat(e.target.value)
                            }))
                          }
                          className="w-full accent-purple-400"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-[10px] text-white/60 mb-0.5">
                          <span>Soft Blur</span>
                          <span className="font-mono">{design.artworkBlur ?? 0}px</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="10"
                          step="1"
                          value={design.artworkBlur ?? 0}
                          onChange={(e) =>
                            setDesign((prev) => ({
                              ...prev,
                              artworkBlur: parseInt(e.target.value)
                            }))
                          }
                          className="w-full accent-pink-400"
                        />
                      </div>
                    </div>
                  </div>

                  {/* 6. Filter Tone Pills */}
                  <div className="space-y-1.5 pt-2 border-t border-white/10">
                    <span className="text-[11px] font-semibold text-white/70 block">
                      Color Tone Filters
                    </span>
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                      {[
                        { id: 'none', label: 'Natural' },
                        { id: 'vibrant', label: 'Vibrant' },
                        { id: 'warm', label: 'Warm Glow' },
                        { id: 'cyberpunk', label: 'Cyberpunk' },
                        { id: 'bw', label: 'Monochrome' },
                        { id: 'vintage', label: 'Vintage 70s' }
                      ].map((filter) => (
                        <button
                          key={filter.id}
                          onClick={() =>
                            setDesign((prev) => ({
                              ...prev,
                              artworkFilter: filter.id as any
                            }))
                          }
                          className={`px-3 py-1 rounded-full text-xs whitespace-nowrap transition cursor-pointer ${
                            (design.artworkFilter || 'none') === filter.id
                              ? 'bg-white text-slate-950 font-bold shadow-md'
                              : 'bg-white/5 text-white/70 hover:bg-white/10'
                          }`}
                        >
                          {filter.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Background Color & Gradients */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-white/50 block mb-2">
                  Case Background Color / Gradient
                </label>
                <div className="flex items-center gap-2 overflow-x-auto pb-2">
                  {GRADIENT_PRESETS.map((grad) => (
                    <button
                      key={grad.name}
                      onClick={() =>
                        setDesign((prev) => ({
                          ...prev,
                          backgroundColor: grad.from,
                          gradientSecondaryColor: grad.to,
                          gradientAngle: grad.angle
                        }))
                      }
                      title={grad.name}
                      style={{
                        background: `linear-gradient(135deg, ${grad.from}, ${grad.to})`
                      }}
                      className="w-8 h-8 rounded-full shrink-0 border-2 border-white/20 hover:scale-110 transition shadow-md"
                    ></button>
                  ))}
                </div>

                <div className="flex items-center gap-2 overflow-x-auto mt-2">
                  {SOLID_COLORS.map((col) => (
                    <button
                      key={col}
                      onClick={() =>
                        setDesign((prev) => ({
                          ...prev,
                          backgroundColor: col,
                          gradientSecondaryColor: undefined
                        }))
                      }
                      style={{ backgroundColor: col }}
                      className={`w-7 h-7 rounded-full shrink-0 border-2 transition ${
                        design.backgroundColor === col && !design.gradientSecondaryColor
                          ? 'border-blue-400 scale-110'
                          : 'border-white/20 hover:scale-105'
                      }`}
                    ></button>
                  ))}
                </div>
              </div>

              {/* MagSafe Ring Toggle */}
              <div className="flex items-center justify-between p-3.5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
                <div>
                  <h5 className="text-xs font-bold text-white">MagSafe Alignment Ring</h5>
                  <p className="text-[11px] text-white/50">Display visible magnetic coil graphic</p>
                </div>
                <button
                  onClick={() =>
                    setDesign((prev) => ({ ...prev, showMagsafeRing: !prev.showMagsafeRing }))
                  }
                  className={`w-11 h-6 flex items-center rounded-full p-1 transition cursor-pointer ${
                    design.showMagsafeRing ? 'bg-blue-500 justify-end' : 'bg-white/20 justify-start'
                  }`}
                >
                  <div className="w-4 h-4 rounded-full bg-white shadow-md"></div>
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: CUSTOM MONOGRAM & TYPOGRAPHY */}
          {activeTab === 'text' && (
            <div className="py-2 space-y-4 max-h-[420px] overflow-y-auto pr-1 relative z-10">
              {/* Add New Text Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter name, initial, quote..."
                  value={newTextDraft}
                  onChange={(e) => setNewTextDraft(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddText()}
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-blue-400 backdrop-blur-md"
                />
                <button
                  onClick={handleAddText}
                  className="px-5 py-2 bg-white hover:bg-white/90 text-slate-950 font-bold text-xs rounded-full flex items-center gap-1 cursor-pointer transition shadow-md"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>

              {/* Active Text Inspector */}
              {activeText ? (
                <div className="p-4 bg-white/5 border border-blue-400/40 rounded-2xl space-y-3 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-400">Editing: "{activeText.text}"</span>
                    <button
                      onClick={() => {
                        setDesign((prev) => ({
                          ...prev,
                          customTexts: prev.customTexts.filter((t) => t.id !== activeText.id)
                        }));
                        setSelectedTextId(null);
                      }}
                      className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>

                  {/* Font Family Selection */}
                  <div>
                    <label className="text-[11px] text-white/50 block mb-1">Font Style</label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {FONT_OPTIONS.map((f) => (
                        <button
                          key={f.name}
                          onClick={() => {
                            setDesign((prev) => ({
                              ...prev,
                              customTexts: prev.customTexts.map((t) =>
                                t.id === activeText.id ? { ...t, fontFamily: f.value } : t
                              )
                            }));
                          }}
                          style={{ fontFamily: f.value }}
                          className={`px-3 py-1.5 text-xs rounded-xl border text-left truncate transition cursor-pointer ${
                            activeText.fontFamily === f.value
                              ? 'bg-white text-slate-950 border-white font-bold shadow'
                              : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10'
                          }`}
                        >
                          {f.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Text Style Effects */}
                  <div>
                    <label className="text-[11px] text-white/50 block mb-1">Effect Preset</label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {(['normal', 'glow', 'gold-foil', 'outline'] as const).map((styleOpt) => (
                        <button
                          key={styleOpt}
                          onClick={() => {
                            setDesign((prev) => ({
                              ...prev,
                              customTexts: prev.customTexts.map((t) =>
                                t.id === activeText.id ? { ...t, style: styleOpt } : t
                              )
                            }));
                          }}
                          className={`py-1 rounded-full text-xs capitalize transition cursor-pointer ${
                            activeText.style === styleOpt
                              ? 'bg-white text-slate-950 font-bold shadow'
                              : 'bg-white/5 text-white/70 border border-white/10 hover:bg-white/10'
                          }`}
                        >
                          {styleOpt.replace('-', ' ')}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Text Size & Position Sliders */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="flex justify-between text-[11px] text-white/50 mb-0.5">
                        <span>Font Size</span>
                        <span>{activeText.fontSize}px</span>
                      </div>
                      <input
                        type="range"
                        min="12"
                        max="48"
                        value={activeText.fontSize}
                        onChange={(e) => {
                          const val = parseInt(e.target.value);
                          setDesign((prev) => ({
                            ...prev,
                            customTexts: prev.customTexts.map((t) =>
                              t.id === activeText.id ? { ...t, fontSize: val } : t
                            )
                          }));
                        }}
                        className="w-full accent-blue-500"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] text-white/50 mb-0.5">
                        <span>Vertical Y</span>
                        <span>{activeText.y}%</span>
                      </div>
                      <input
                        type="range"
                        min="20"
                        max="90"
                        value={activeText.y}
                        onChange={(e) => {
                          const val = parseInt(e.target.value);
                          setDesign((prev) => ({
                            ...prev,
                            customTexts: prev.customTexts.map((t) =>
                              t.id === activeText.id ? { ...t, y: val } : t
                            )
                          }));
                        }}
                        className="w-full accent-blue-500"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-white/40 text-xs">
                  Click any text on the phone case preview or type above to add a custom monogram!
                </div>
              )}
            </div>
          )}

          {/* TAB 5: BADGES & STICKERS */}
          {activeTab === 'stickers' && (
            <div className="py-2 space-y-4 max-h-[420px] overflow-y-auto pr-1 relative z-10">
              <label className="text-xs font-semibold uppercase tracking-wider text-white/50 block">
                Add Fun Emojis, Badges & Emblems
              </label>

              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {STICKER_LIBRARY.map((st) => (
                  <button
                    key={st.id}
                    onClick={() => handleAddSticker(st.emoji)}
                    className="p-3 text-2xl bg-white/5 hover:bg-white/15 hover:scale-110 transition rounded-2xl border border-white/10 flex items-center justify-center cursor-pointer backdrop-blur-md"
                    title={st.label}
                  >
                    {st.emoji}
                  </button>
                ))}
              </div>

              {/* Active Sticker Inspector */}
              {activeSticker && (
                <div className="p-4 bg-white/5 border border-blue-400/40 rounded-2xl space-y-3 mt-4 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-400 flex items-center gap-1.5">
                      <span className="text-lg">{activeSticker.emoji}</span>
                      Sticker Controls
                    </span>
                    <button
                      onClick={() => {
                        setDesign((prev) => ({
                          ...prev,
                          stickers: prev.stickers.filter((s) => s.id !== activeSticker.id)
                        }));
                        setSelectedStickerId(null);
                      }}
                      className="text-xs text-rose-400 hover:text-rose-300 cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="flex justify-between text-[11px] text-white/50 mb-0.5">
                        <span>Size</span>
                        <span>{activeSticker.size}px</span>
                      </div>
                      <input
                        type="range"
                        min="20"
                        max="70"
                        value={activeSticker.size}
                        onChange={(e) => {
                          const val = parseInt(e.target.value);
                          setDesign((prev) => ({
                            ...prev,
                            stickers: prev.stickers.map((s) =>
                              s.id === activeSticker.id ? { ...s, size: val } : s
                            )
                          }));
                        }}
                        className="w-full accent-blue-500"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] text-white/50 mb-0.5">
                        <span>Rotation</span>
                        <span>{activeSticker.rotation}°</span>
                      </div>
                      <input
                        type="range"
                        min="-180"
                        max="180"
                        value={activeSticker.rotation}
                        onChange={(e) => {
                          const val = parseInt(e.target.value);
                          setDesign((prev) => ({
                            ...prev,
                            stickers: prev.stickers.map((s) =>
                              s.id === activeSticker.id ? { ...s, rotation: val } : s
                            )
                          }));
                        }}
                        className="w-full accent-blue-500"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 6: AI ART STUDIO GENERATOR */}
          {activeTab === 'ai' && (
            <div className="py-2 space-y-4 max-h-[420px] overflow-y-auto pr-1 relative z-10">
              <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-900/30 via-indigo-950/40 to-purple-900/30 border border-white/15 space-y-3 backdrop-blur-xl">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                  <h4 className="text-sm font-bold text-white">AI Phone Cover Prompt Engine</h4>
                </div>
                <p className="text-xs text-white/70 leading-relaxed">
                  Type any aesthetic vision, mood, or artistic vibe. Our studio will construct a tailored high-definition phone case pattern.
                </p>

                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="e.g., Cyberpunk neon dragon in rainy Tokyo..."
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleGenerateAiArt()}
                    className="flex-1 bg-white/5 border border-white/15 rounded-full px-4 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400 backdrop-blur-md"
                  />
                  <button
                    onClick={() => handleGenerateAiArt()}
                    disabled={isGeneratingAi}
                    className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white font-bold text-xs rounded-full flex items-center gap-1.5 cursor-pointer shadow-lg shadow-purple-500/20 transition disabled:opacity-50"
                  >
                    {isGeneratingAi ? (
                      <RotateCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                    {isGeneratingAi ? 'Synthesizing...' : 'Generate'}
                  </button>
                </div>
              </div>

              {/* Instant Prompt Starters */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-white/50 block mb-2">
                  Or Try Instant Creative Vibe Starters
                </label>
                <div className="space-y-2">
                  {AI_INSPIRATIONS.map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() => handleGenerateAiArt(item.prompt)}
                      className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-400/40 cursor-pointer transition flex items-center justify-between text-xs group backdrop-blur-md"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                        <span className="text-white/80 group-hover:text-white font-medium">
                          {item.prompt}
                        </span>
                      </div>
                      <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-semibold border border-purple-400/20">
                        {item.theme}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Bottom Summary & Order CTA Bar */}
          <div className="mt-auto pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
            <div className="flex items-center gap-3">
              <div>
                <span className="text-xs text-white/50">Total Customized Price</span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-black text-white">₹{totalPrice}</span>
                  <span className="text-xs text-white/40 line-through">
                    ₹{Math.round(parseFloat(totalPrice) * 1.25)}
                  </span>
                </div>
              </div>

              <div className="h-8 w-px bg-white/10 hidden sm:block"></div>

              <div className="text-xs text-white/60 hidden sm:block">
                <p className="text-white font-semibold flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-blue-400" /> Free UV Print Tech
                </p>
                <p>30-Day Anti-Fade Guarantee</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <button
                id="save-design-bottom-btn"
                onClick={() => {
                  onSaveDesign({ ...design, modelId: selectedModelId, finishId: selectedFinishId as any });
                  showToast('Design saved to your Profile!');
                }}
                className="flex-1 sm:flex-none px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-full border border-white/15 backdrop-blur-md transition cursor-pointer"
              >
                Save
              </button>
              <button
                id="add-to-cart-bottom-btn"
                onClick={() => {
                  onAddToCart({ ...design, modelId: selectedModelId, finishId: selectedFinishId as any }, currentModel, currentFinish);
                  showToast('Added to Cart!');
                }}
                className="flex-1 sm:flex-none px-6 py-2.5 bg-white hover:bg-white/90 text-slate-950 text-xs sm:text-sm font-bold rounded-full shadow-lg shadow-white/10 transition cursor-pointer flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-4 h-4 text-blue-600" />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
