import React, { useState, useRef } from 'react';
import { PhoneModel, CaseFinish, CaseDesign } from '../types';
import { CASE_FINISHES } from '../data/caseFinishes';
import { PHONE_MODELS } from '../data/phoneModels';
import { Move, Eye } from 'lucide-react';

interface PhoneCaseMockupProps {
  model?: PhoneModel;
  finish?: CaseFinish;
  design: CaseDesign;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  interactive?: boolean;
  onSelectSticker?: (id: string) => void;
  onSelectText?: (id: string) => void;
  onSelectArtwork?: () => void;
  onUpdateArtworkPosition?: (pos: { x: number; y: number }) => void;
  showShadow?: boolean;
  viewAngle?: 'flat' | 'tilt-left' | 'tilt-right' | 'perspective';
  isArtCustomizing?: boolean;
}

export const PhoneCaseMockup: React.FC<PhoneCaseMockupProps> = ({
  model = PHONE_MODELS[0],
  finish = CASE_FINISHES[0],
  design,
  size = 'lg',
  interactive = false,
  onSelectSticker,
  onSelectText,
  onSelectArtwork,
  onUpdateArtworkPosition,
  showShadow = true,
  viewAngle = 'flat',
  isArtCustomizing = false
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const [isDraggingArtwork, setIsDraggingArtwork] = useState(false);
  const dragStartRef = useRef<{ clientX: number; clientY: number; initX: number; initY: number }>({
    clientX: 0,
    clientY: 0,
    initX: 0,
    initY: 0
  });

  // Dimension scaling
  const sizeClasses = {
    sm: 'w-[140px] h-[280px]',
    md: 'w-[200px] h-[400px]',
    lg: 'w-[280px] h-[560px]',
    xl: 'w-[340px] h-[680px]',
    full: 'w-full max-w-[360px] aspect-[1/2]'
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || isDraggingArtwork || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const handleArtworkPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !onUpdateArtworkPosition || !design.artworkUrl) return;
    e.stopPropagation();
    try {
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    } catch {}
    setIsDraggingArtwork(true);
    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      initX: design.artworkPosition?.x || 0,
      initY: design.artworkPosition?.y || 0
    };
    onSelectArtwork?.();
  };

  const handleArtworkPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingArtwork || !onUpdateArtworkPosition || !containerRef.current) return;
    e.stopPropagation();
    const rect = containerRef.current.getBoundingClientRect();
    const dx = ((e.clientX - dragStartRef.current.clientX) / rect.width) * 100;
    const dy = ((e.clientY - dragStartRef.current.clientY) / rect.height) * 100;

    const newX = Math.round(dragStartRef.current.initX + dx);
    const newY = Math.round(dragStartRef.current.initY + dy);

    onUpdateArtworkPosition({
      x: Math.max(-100, Math.min(100, newX)),
      y: Math.max(-100, Math.min(100, newY))
    });
  };

  const handleArtworkPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingArtwork) {
      e.stopPropagation();
      try {
        (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
      } catch {}
      setIsDraggingArtwork(false);
    }
  };

  // Corner radius calculation based on phone model
  const isUltra = model?.id?.includes('ultra') || false;
  const caseBorderRadius = isUltra ? 'rounded-[20px]' : 'rounded-[46px]';
  const innerBorderRadius = isUltra ? 'rounded-[16px]' : 'rounded-[40px]';

  // Dynamic 3D tilt calculation
  let transformStyle = '';
  if (interactive && isHovered && !isDraggingArtwork) {
    const tiltX = (mousePos.y - 50) * -0.25;
    const tiltY = (mousePos.x - 50) * 0.25;
    transformStyle = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.02)`;
  } else if (viewAngle === 'tilt-left') {
    transformStyle = 'perspective(1000px) rotateY(18deg) rotateX(4deg)';
  } else if (viewAngle === 'tilt-right') {
    transformStyle = 'perspective(1000px) rotateY(-18deg) rotateX(4deg)';
  } else if (viewAngle === 'perspective') {
    transformStyle = 'perspective(1000px) rotateX(8deg) rotateY(-10deg)';
  }

  // Filter effect mapping
  const filterStyles: Record<string, string> = {
    none: '',
    vintage: 'sepia(0.45) contrast(1.15) brightness(0.95) saturate(1.2)',
    vibrant: 'saturate(1.7) contrast(1.2)',
    bw: 'grayscale(1) contrast(1.3) brightness(1.05)',
    cyberpunk: 'hue-rotate(290deg) saturate(1.8) contrast(1.25)',
    warm: 'sepia(0.2) saturate(1.4) brightness(1.05)'
  };

  const getArtworkCombinedFilter = () => {
    const base = filterStyles[design.artworkFilter || 'none'] || '';
    const extras: string[] = [];
    if (design.artworkBrightness !== undefined && design.artworkBrightness !== 100) {
      extras.push(`brightness(${design.artworkBrightness}%)`);
    }
    if (design.artworkContrast !== undefined && design.artworkContrast !== 100) {
      extras.push(`contrast(${design.artworkContrast}%)`);
    }
    if (design.artworkBlur !== undefined && design.artworkBlur > 0) {
      extras.push(`blur(${design.artworkBlur}px)`);
    }
    const combined = [base, ...extras].filter(Boolean).join(' ');
    return combined || 'none';
  };

  const flipX = design.artworkFlipH ? -1 : 1;
  const flipY = design.artworkFlipV ? -1 : 1;
  const scale = design.artworkScale || 1;
  const rotation = design.artworkRotation || 0;
  const posX = design.artworkPosition?.x || 0;
  const posY = design.artworkPosition?.y || 0;
  const fit = design.artworkFit || 'cover';

  // Camera Bump Renderer
  const renderCameraCutout = () => {
    switch (model.cameraType) {
      case 'iphone-pro':
        return (
          <div className="absolute top-4 left-4 w-[42%] aspect-square rounded-[26px] bg-neutral-900/90 backdrop-blur-md p-2 shadow-2xl border border-neutral-700/60 z-30 pointer-events-none">
            {/* Triangular triple lenses */}
            <div className="relative w-full h-full">
              {/* Top Lens */}
              <div className="absolute top-[8%] left-[10%] w-[38%] aspect-square rounded-full bg-black border-[2.5px] border-neutral-600 shadow-[inset_0_2px_4px_rgba(0,0,0,0.8),0_2px_4px_rgba(0,0,0,0.6)] flex items-center justify-center">
                <div className="w-[60%] aspect-square rounded-full bg-blue-950/80 border border-blue-400/40 flex items-center justify-center">
                  <div className="w-[30%] aspect-square rounded-full bg-cyan-400/80 blur-[0.5px]"></div>
                </div>
              </div>
              {/* Bottom Left Lens */}
              <div className="absolute bottom-[8%] left-[10%] w-[38%] aspect-square rounded-full bg-black border-[2.5px] border-neutral-600 shadow-[inset_0_2px_4px_rgba(0,0,0,0.8),0_2px_4px_rgba(0,0,0,0.6)] flex items-center justify-center">
                <div className="w-[60%] aspect-square rounded-full bg-blue-950/80 border border-blue-400/40 flex items-center justify-center">
                  <div className="w-[30%] aspect-square rounded-full bg-cyan-400/80 blur-[0.5px]"></div>
                </div>
              </div>
              {/* Center Right Lens */}
              <div className="absolute top-[28%] right-[10%] w-[38%] aspect-square rounded-full bg-black border-[2.5px] border-neutral-600 shadow-[inset_0_2px_4px_rgba(0,0,0,0.8),0_2px_4px_rgba(0,0,0,0.6)] flex items-center justify-center">
                <div className="w-[60%] aspect-square rounded-full bg-blue-950/80 border border-blue-400/40 flex items-center justify-center">
                  <div className="w-[30%] aspect-square rounded-full bg-cyan-400/80 blur-[0.5px]"></div>
                </div>
              </div>
              {/* Flash & LiDAR */}
              <div className="absolute top-[8%] right-[18%] w-[18%] aspect-square rounded-full bg-amber-100 border border-amber-300/60 shadow-inner flex items-center justify-center">
                <div className="w-[45%] h-[45%] bg-amber-400 rounded-full blur-[0.5px]"></div>
              </div>
              <div className="absolute bottom-[14%] right-[20%] w-[16%] aspect-square rounded-full bg-neutral-950 border border-neutral-700"></div>
            </div>
          </div>
        );

      case 'iphone-base':
        return (
          <div className="absolute top-4 left-4 w-[28%] h-[26%] rounded-[24px] bg-neutral-900/90 backdrop-blur-md p-1.5 shadow-2xl border border-neutral-700/60 z-30 pointer-events-none flex flex-col justify-around items-center">
            {/* Top Lens */}
            <div className="w-[78%] aspect-square rounded-full bg-black border-[2px] border-neutral-600 flex items-center justify-center shadow-md">
              <div className="w-[55%] aspect-square rounded-full bg-blue-950 border border-blue-400/30"></div>
            </div>
            {/* Bottom Lens */}
            <div className="w-[78%] aspect-square rounded-full bg-black border-[2px] border-neutral-600 flex items-center justify-center shadow-md">
              <div className="w-[55%] aspect-square rounded-full bg-blue-950 border border-blue-400/30"></div>
            </div>
          </div>
        );

      case 'samsung-ultra':
        return (
          <div className="absolute top-4 left-4 w-[34%] h-[34%] z-30 pointer-events-none grid grid-cols-2 gap-2 p-1">
            {/* Left column (3 lenses) */}
            <div className="flex flex-col justify-between h-full space-y-1.5">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-full aspect-square rounded-full bg-black border-[2.5px] border-neutral-500 shadow-xl flex items-center justify-center">
                  <div className="w-[60%] aspect-square rounded-full bg-blue-950/90 border border-blue-400/30"></div>
                </div>
              ))}
            </div>
            {/* Right column (Flash, Laser, Periscope) */}
            <div className="flex flex-col justify-around h-[85%] space-y-1.5 pt-1">
              <div className="w-[55%] aspect-square rounded-full bg-amber-100 border border-amber-300 mx-auto shadow"></div>
              <div className="w-[50%] aspect-square rounded-full bg-neutral-900 border border-neutral-600 mx-auto"></div>
              <div className="w-[75%] aspect-square rounded-full bg-black border-[2px] border-neutral-500 mx-auto flex items-center justify-center">
                <div className="w-[50%] aspect-square rounded-full bg-blue-950"></div>
              </div>
            </div>
          </div>
        );

      case 'samsung-base':
        return (
          <div className="absolute top-4 left-4 w-[18%] h-[30%] z-30 pointer-events-none flex flex-col justify-between py-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-full aspect-square rounded-full bg-black border-[2px] border-neutral-500 shadow-xl flex items-center justify-center">
                <div className="w-[55%] aspect-square rounded-full bg-blue-950 border border-blue-400/30"></div>
              </div>
            ))}
          </div>
        );

      case 'pixel-bar':
        return (
          <div className="absolute top-6 left-0 right-0 w-full h-[14%] bg-neutral-900/95 backdrop-blur-md z-30 pointer-events-none border-y border-neutral-700/60 shadow-xl flex items-center justify-between px-5">
            <div className="w-[55%] h-[68%] rounded-full bg-black border border-neutral-700 flex items-center justify-around px-2">
              <div className="w-4 h-4 rounded-full bg-blue-950 border border-blue-400/40"></div>
              <div className="w-4 h-4 rounded-full bg-blue-950 border border-blue-400/40"></div>
            </div>
            <div className="w-3.5 h-3.5 rounded-full bg-amber-100 border border-amber-300 shadow"></div>
          </div>
        );

      case 'oneplus-circle':
        return (
          <div className="absolute top-5 left-4 w-[46%] aspect-square rounded-full bg-neutral-900/95 backdrop-blur-md border-[3px] border-neutral-700 shadow-2xl z-30 pointer-events-none p-2 grid grid-cols-2 gap-1 items-center">
            <div className="w-[80%] aspect-square rounded-full bg-black border border-neutral-500 m-auto"></div>
            <div className="w-[80%] aspect-square rounded-full bg-black border border-neutral-500 m-auto"></div>
            <div className="w-[80%] aspect-square rounded-full bg-black border border-neutral-500 m-auto"></div>
            <div className="w-[60%] aspect-square rounded-full bg-amber-200 border border-amber-400 m-auto"></div>
          </div>
        );

      case 'nothing-glyph':
        return (
          <div className="absolute top-4 left-4 w-[24%] h-[24%] rounded-[20px] bg-neutral-900/90 border border-neutral-700 z-30 pointer-events-none flex flex-col justify-around items-center p-1">
            <div className="w-[75%] aspect-square rounded-full bg-black border border-neutral-500"></div>
            <div className="w-[75%] aspect-square rounded-full bg-black border border-neutral-500"></div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: transformStyle,
        transition: isHovered ? 'transform 0.08s ease-out' : 'transform 0.4s ease-out'
      }}
      className={`relative select-none ${sizeClasses[size]} mx-auto transition-shadow duration-300 flex items-center justify-center`}
    >
      {/* Outer Case Chassis & Drop Shadow */}
      <div
        className={`relative w-full h-full ${caseBorderRadius} p-[6px] transition-all duration-300 ${
          showShadow ? 'shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6),0_10px_20px_rgba(0,0,0,0.4)]' : ''
        } ${
          finish?.id === 'tough-magsafe'
            ? 'bg-gradient-to-b from-neutral-800 via-neutral-900 to-black border-2 border-neutral-700/80 ring-1 ring-white/10'
            : finish?.id === 'clear-armor'
            ? 'bg-neutral-800/40 backdrop-blur-xl border border-white/30'
            : finish?.id === 'vegan-leather'
            ? 'bg-stone-900 border-2 border-amber-950/40 ring-1 ring-amber-900/20'
            : 'bg-neutral-900 border border-neutral-800'
        }`}
      >
        {/* Physical Side Buttons & Silence Switch Accents */}
        <div className="absolute -left-[3px] top-24 w-[3px] h-9 bg-neutral-600 rounded-l-sm shadow-sm"></div>
        <div className="absolute -left-[3px] top-36 w-[3px] h-12 bg-neutral-600 rounded-l-sm shadow-sm"></div>
        <div className="absolute -left-[3px] top-52 w-[3px] h-12 bg-neutral-600 rounded-l-sm shadow-sm"></div>
        <div className="absolute -right-[3px] top-28 w-[3px] h-16 bg-neutral-600 rounded-r-sm shadow-sm"></div>

        {/* Inner Case Bed / Art Canvas */}
        <div
          className={`relative w-full h-full ${innerBorderRadius} overflow-hidden flex items-center justify-center`}
          style={{
            backgroundColor: design.backgroundColor,
            backgroundImage: design.gradientSecondaryColor
              ? `linear-gradient(${design.gradientAngle || 135}deg, ${design.backgroundColor}, ${design.gradientSecondaryColor})`
              : undefined
          }}
        >
          {/* Background Vector Pattern if enabled */}
          {design.backgroundPattern && (
            <div
              className="absolute inset-0 opacity-25 mix-blend-overlay pointer-events-none"
              style={{
                backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
                backgroundSize: '16px 16px'
              }}
            ></div>
          )}

          {/* User / Preset Artwork Layer */}
          {design.artworkUrl && (
            <div
              onPointerDown={handleArtworkPointerDown}
              onPointerMove={handleArtworkPointerMove}
              onPointerUp={handleArtworkPointerUp}
              onPointerCancel={handleArtworkPointerUp}
              className={`absolute inset-0 flex items-center justify-center transition-all ${
                interactive && onUpdateArtworkPosition
                  ? 'pointer-events-auto cursor-grab active:cursor-grabbing touch-none'
                  : 'pointer-events-none'
              }`}
              style={{
                transform: `translate(${posX}%, ${posY}%) rotate(${rotation}deg) scale(${scale * flipX}, ${scale * flipY})`,
                opacity: design.artworkOpacity ?? 1,
                transition: isDraggingArtwork ? 'none' : 'transform 0.15s ease-out, opacity 0.2s ease-out'
              }}
            >
              <img
                src={design.artworkUrl}
                alt="Case artwork"
                referrerPolicy="no-referrer"
                className={`w-full h-full ${
                  fit === 'contain' ? 'object-contain' : fit === 'fill' ? 'object-fill' : 'object-cover'
                }`}
                style={{
                  filter: getArtworkCombinedFilter()
                }}
                draggable={false}
              />

              {/* On-Mockup Drag Indicator & Crosshairs when customizing or dragging */}
              {(isDraggingArtwork || isArtCustomizing) && (
                <div className="absolute inset-0 border border-blue-400/40 rounded-[inherit] pointer-events-none flex items-center justify-center">
                  <div className="p-1.5 rounded-full bg-slate-950/80 text-blue-400 border border-blue-400/60 shadow-lg backdrop-blur-md flex items-center gap-1 text-[10px] font-bold">
                    <Move className="w-3.5 h-3.5" />
                    <span>{isDraggingArtwork ? `${posX}%, ${posY}%` : 'Drag to Move'}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Safe Area & Alignment Guides when customizing photo */}
          {isArtCustomizing && design.artworkUrl && (
            <div className="absolute inset-2 border border-dashed border-blue-400/30 rounded-[32px] pointer-events-none z-20 flex flex-col justify-between p-2">
              <span className="text-[9px] text-blue-400/80 font-mono text-center bg-slate-950/60 rounded px-1.5 py-0.5 self-center">
                Photo Safe Zone (Below Camera)
              </span>
            </div>
          )}

          {/* MagSafe Magnetic Ring Overlay */}
          {(design.showMagsafeRing || finish.hasMagsafe) && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
              <div
                className="w-28 h-28 rounded-full border-[3.5px] opacity-80 shadow-md flex items-center justify-center relative"
                style={{ borderColor: design.magsafeRingColor || '#FFFFFF' }}
              >
                <div
                  className="w-1.5 h-6 rounded-full -mb-28"
                  style={{ backgroundColor: design.magsafeRingColor || '#FFFFFF' }}
                ></div>
                {/* Brushed metallic ring texture */}
                <div className="absolute inset-1 rounded-full border border-white/20 opacity-50"></div>
              </div>
            </div>
          )}

          {/* Custom Text Elements */}
          {design.customTexts?.map((textItem) => {
            const getTextStyle = () => {
              switch (textItem.style) {
                case 'glow':
                  return {
                    textShadow: `0 0 12px ${textItem.color}, 0 0 24px ${textItem.color}`
                  };
                case 'gold-foil':
                  return {
                    background: 'linear-gradient(135deg, #FFE082, #FFB300, #FFE082, #FF8F00)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.6))'
                  };
                case 'outline':
                  return {
                    WebkitTextStroke: `1.5px ${textItem.color}`,
                    color: 'transparent'
                  };
                default:
                  return {
                    textShadow: '0 2px 8px rgba(0,0,0,0.7)'
                  };
              }
            };

            return (
              <div
                key={textItem.id}
                onClick={() => interactive && onSelectText?.(textItem.id)}
                className={`absolute z-25 font-bold cursor-pointer transition-all duration-150 ${
                  interactive ? 'hover:ring-2 hover:ring-blue-400 hover:ring-offset-1 rounded' : ''
                }`}
                style={{
                  left: `${textItem.x}%`,
                  top: `${textItem.y}%`,
                  transform: `translate(-50%, -50%) rotate(${textItem.rotation || 0}deg)`,
                  fontFamily: textItem.fontFamily,
                  fontSize: `${textItem.fontSize}px`,
                  color: textItem.color,
                  letterSpacing: `${textItem.letterSpacing || 1}px`,
                  whiteSpace: 'nowrap',
                  ...getTextStyle()
                }}
              >
                {textItem.text}
              </div>
            );
          })}

          {/* Custom Stickers / Badges */}
          {design.stickers?.map((st) => (
            <div
              key={st.id}
              onClick={() => interactive && onSelectSticker?.(st.id)}
              className={`absolute z-25 flex items-center justify-center cursor-pointer select-none transition-all ${
                interactive ? 'hover:scale-110' : ''
              }`}
              style={{
                left: `${st.x}%`,
                top: `${st.y}%`,
                transform: `translate(-50%, -50%) rotate(${st.rotation || 0}deg)`,
                fontSize: `${st.size}px`,
                filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.4))'
              }}
            >
              {st.url ? (
                <img
                  src={st.url}
                  alt="Sticker"
                  style={{ width: `${st.size}px`, height: `${st.size}px` }}
                  className="object-contain"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span>{st.emoji}</span>
              )}
            </div>
          ))}

          {/* Finish-Specific Textures & Physical Shaders */}
          {/* 1. Holographic Rainbow Dichroic Prism Shift */}
          {finish.id === 'holographic' && (
            <div className="absolute inset-0 pointer-events-none z-15 overflow-hidden">
              <div
                className="w-full h-full mix-blend-color-dodge opacity-75"
                style={{
                  background: `linear-gradient(${mousePos.x * 3.6}deg, rgba(255,0,128,0.45) 0%, rgba(0,255,255,0.45) 25%, rgba(255,255,0,0.35) 50%, rgba(128,0,255,0.45) 75%, rgba(255,0,128,0.45) 100%)`
                }}
              ></div>
              <div
                className="absolute inset-0 mix-blend-overlay opacity-50"
                style={{
                  background: `radial-gradient(ellipse at ${mousePos.x}% ${mousePos.y}%, rgba(255,255,255,0.8), transparent 70%)`
                }}
              ></div>
            </div>
          )}

          {/* 2. Vegan Leather Pebble Stitching & Grain */}
          {finish.id === 'vegan-leather' && (
            <div className="absolute inset-0 pointer-events-none z-15">
              <div
                className="w-full h-full opacity-25 mix-blend-multiply"
                style={{
                  backgroundImage: `radial-gradient(#000 15%, transparent 16%)`,
                  backgroundSize: '4px 4px'
                }}
              ></div>
              {/* Outer perimeter embossed faux stitching */}
              <div className="absolute inset-2.5 rounded-[34px] border border-dashed border-amber-900/40 opacity-70"></div>
              {/* Leather subtle edge burnishing */}
              <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0_0_20px_rgba(40,20,10,0.4)]"></div>
            </div>
          )}

          {/* 3. Carbon Fiber 3K Twill Weave Texture */}
          {finish.id === 'carbon-fiber' && (
            <div className="absolute inset-0 pointer-events-none z-15 overflow-hidden">
              {/* 3K Twill Woven Diagonal Grid */}
              <div
                className="w-full h-full opacity-40 mix-blend-multiply"
                style={{
                  backgroundImage: `
                    linear-gradient(45deg, #18181b 25%, transparent 25%), 
                    linear-gradient(-45deg, #18181b 25%, transparent 25%), 
                    linear-gradient(45deg, transparent 75%, #18181b 75%), 
                    linear-gradient(-45deg, transparent 75%, #18181b 75%)
                  `,
                  backgroundSize: '8px 8px',
                  backgroundPosition: '0 0, 0 4px, 4px -4px, -4px 0px'
                }}
              ></div>
              {/* Anisotropic Fiber Sheen Glint (moves with mouse) */}
              <div
                className="absolute inset-0 mix-blend-color-dodge opacity-30"
                style={{
                  background: `linear-gradient(${mousePos.x * 1.8 + 45}deg, transparent 20%, rgba(255,255,255,0.4) 50%, transparent 80%)`
                }}
              ></div>
            </div>
          )}

          {/* 4. Biodegradable Wheat Straw Grain */}
          {finish.id === 'biodegradable' && (
            <div
              className="absolute inset-0 pointer-events-none opacity-35 mix-blend-multiply z-15"
              style={{
                backgroundImage: `radial-gradient(circle, #5c4033 1px, transparent 1.5px), radial-gradient(circle, #3e2723 0.8px, transparent 1.2px), radial-gradient(circle, #8d6e63 1.2px, transparent 1.8px)`,
                backgroundSize: '8px 8px, 14px 14px, 20px 20px'
              }}
            ></div>
          )}

          {/* 5. Glitter Sparkle Particles */}
          {finish.id === 'glitter-sparkle' && (
            <div className="absolute inset-0 pointer-events-none z-15 overflow-hidden">
              <div className="w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-200/20 via-transparent to-transparent"></div>
              {/* Floating glitter specks */}
              <div className="absolute top-[20%] left-[30%] w-1.5 h-1.5 bg-white rounded-full animate-ping opacity-75"></div>
              <div className="absolute top-[60%] right-[25%] w-2 h-2 bg-yellow-200 rounded-full animate-pulse opacity-80"></div>
              <div className="absolute bottom-[20%] left-[45%] w-1 h-1 bg-cyan-200 rounded-full animate-ping opacity-90"></div>
              <div className="absolute top-[40%] left-[65%] w-1.5 h-1.5 bg-purple-200 rounded-full animate-pulse opacity-85"></div>
            </div>
          )}

          {/* 6. Frosted Matte Velvety Texture */}
          {finish.id === 'frosted-matte' && (
            <div className="absolute inset-0 pointer-events-none backdrop-blur-[0.8px] bg-white/[0.06] mix-blend-soft-light z-15">
              <div
                className="w-full h-full opacity-10"
                style={{
                  backgroundImage: `radial-gradient(#fff 1px, transparent 1px)`,
                  backgroundSize: '3px 3px'
                }}
              ></div>
            </div>
          )}

          {/* 7. Slim Snap High-Gloss Reflection */}
          {finish.id === 'slim-snap' && (
            <div className="absolute inset-0 pointer-events-none z-16 overflow-hidden">
              <div
                className="absolute -inset-full opacity-25 mix-blend-overlay rotate-45 transform pointer-events-none"
                style={{
                  background: `linear-gradient(90deg, transparent 40%, rgba(255,255,255,0.8) 50%, transparent 60%)`,
                  transform: `translateX(${mousePos.x * 2 - 100}%) rotate(35deg)`
                }}
              ></div>
            </div>
          )}

          {/* 8. Tough Armor Corner Bumpers */}
          {finish.id === 'tough-magsafe' && (
            <div className="absolute inset-0 pointer-events-none z-20">
              <div className="absolute top-1 left-1 w-6 h-6 border-t-2 border-l-2 border-neutral-400/40 rounded-tl-xl"></div>
              <div className="absolute top-1 right-1 w-6 h-6 border-t-2 border-r-2 border-neutral-400/40 rounded-tr-xl"></div>
              <div className="absolute bottom-1 left-1 w-6 h-6 border-b-2 border-l-2 border-neutral-400/40 rounded-bl-xl"></div>
              <div className="absolute bottom-1 right-1 w-6 h-6 border-b-2 border-r-2 border-neutral-400/40 rounded-br-xl"></div>
            </div>
          )}

          {/* Dynamic Specular Light Glare Reflection (Tracks mouse / gyroscopic perspective) */}
          <div
            className="absolute inset-0 pointer-events-none z-22 transition-opacity duration-200"
            style={{
              background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(255,255,255,${
                finish.id === 'slim-snap' ? '0.40' : finish.id === 'frosted-matte' ? '0.12' : finish.id === 'carbon-fiber' ? '0.30' : '0.22'
              }) 0%, transparent 60%)`
            }}
          ></div>

          {/* Realistic Edge Bevel & Ambient Occlusion */}
          <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0_0_16px_rgba(0,0,0,0.65),inset_0_1px_2px_rgba(255,255,255,0.3)] pointer-events-none z-25"></div>

          {/* Camera Cutout Module */}
          {renderCameraCutout()}

          {/* Subtle Brand Logo Watermark on Bottom */}
          <div className="absolute bottom-3 inset-x-0 flex items-center justify-center pointer-events-none z-20 opacity-30">
            <span className="text-[9px] uppercase tracking-[0.25em] font-semibold text-white/80">CoverCraft</span>
          </div>
        </div>
      </div>
    </div>
  );
};
