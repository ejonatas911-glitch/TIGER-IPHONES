import React from 'react';

interface IPhoneMockupProps {
  model: string;
  colorHex: string;
  condition: string;
  className?: string;
  imageUrl?: string;
}

export default function IPhoneMockup({
  model,
  colorHex,
  condition,
  className = '',
  imageUrl,
}: IPhoneMockupProps) {
  if (imageUrl) {
    return (
      <div
        className={`relative flex items-center justify-center transition-all duration-500 ${className}`}
        style={{ perspective: '1000px' }}
        id={`mockup-${model.replace(/\s+/g, '-').toLowerCase()}`}
      >
        <div className="relative w-44 h-88 sm:w-48 sm:h-96 rounded-[40px] p-4 transition-transform duration-500 hover:rotate-y-12 select-none flex items-center justify-center bg-zinc-950 border border-zinc-800 shadow-2xl shadow-black/50">
          {/* Glass reflection shine overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none rounded-[40px]" />
          
          <img
            src={imageUrl}
            alt={model}
            referrerPolicy="no-referrer"
            className="max-w-full max-h-full object-contain drop-shadow-[0_15px_15px_rgba(0,0,0,0.6)]"
          />
        </div>

        {/* Condition Ribbon Badges */}
        <div className="absolute top-4 right-2 sm:right-4 z-10">
          {condition === 'novo' ? (
            <span className="px-2.5 py-1 rounded-full text-[9px] font-bold tracking-wider uppercase bg-amber-500 text-black shadow-md border border-amber-400/20">
              Novo Lacrado
            </span>
          ) : condition === 'seminovo_premium' ? (
            <span className="px-2.5 py-1 rounded-full text-[9px] font-bold tracking-wider uppercase bg-zinc-950 text-amber-500 shadow-md border border-amber-500/30">
              Seminovo Premium
            </span>
          ) : (
            <span className="px-2.5 py-1 rounded-full text-[9px] font-bold tracking-wider uppercase bg-neutral-800 text-white shadow-md border border-neutral-700">
              Excelente Estado
            </span>
          )}
        </div>
      </div>
    );
  }

  if (condition === 'acessorio') {
    return (
      <div
        className={`relative flex items-center justify-center transition-all duration-500 ${className}`}
        style={{ perspective: '1000px' }}
        id={`mockup-${model.replace(/\s+/g, '-').toLowerCase()}`}
      >
        <div className="relative w-44 h-88 sm:w-48 sm:h-96 rounded-[40px] p-1.5 transition-transform duration-500 hover:rotate-y-12 select-none flex flex-col justify-between"
             style={{
               backgroundColor: '#111112',
               boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4), inset 0 1px 2px rgba(255,255,255,0.15)',
               border: '1px solid #1f1f22'
             }}>
          {/* Glass reflection shine overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none rounded-[40px]" />

          <div className="flex-1 flex flex-col items-center justify-center p-4">
            {model === 'Carregador' ? (
              <div className="w-24 h-24 bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-3xl border border-zinc-700/50 flex flex-col items-center justify-center relative shadow-lg">
                {/* Charging plug pins */}
                <div className="absolute -top-2 flex gap-4">
                  <div className="w-2 h-3 bg-zinc-600 rounded-t-sm shadow-md" />
                  <div className="w-2 h-3 bg-zinc-600 rounded-t-sm shadow-md" />
                </div>
                {/* USB-C port */}
                <div className="w-8 h-2.5 bg-zinc-950 rounded-full border border-zinc-700 flex items-center justify-center shadow-inner">
                  <div className="w-5 h-0.5 bg-amber-500 rounded-full" />
                </div>
                <span className="text-[8px] font-mono mt-3 text-zinc-500 uppercase tracking-widest">Anker 20W</span>
              </div>
            ) : model === 'Capa' ? (
              <div className="w-26 h-44 rounded-[2rem] border border-zinc-700/40 relative flex items-center justify-center p-1 bg-white/5">
                {/* Camera cutout */}
                <div className="absolute top-2 left-2 w-8 h-8 border border-zinc-700/40 rounded-lg" />
                {/* MagSafe ring */}
                <div className="w-12 h-12 rounded-full border border-zinc-400/20 flex items-center justify-center relative">
                  <div className="w-1.5 h-6 bg-zinc-400/10 absolute -bottom-4" />
                </div>
              </div>
            ) : model === 'Cabo' ? (
              <div className="w-20 h-20 rounded-full border-2 border-zinc-700 border-dashed flex items-center justify-center p-4 relative animate-pulse">
                <svg className="w-8 h-8 text-zinc-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-zinc-800 rounded-full border border-zinc-700 flex items-center justify-center text-[10px]">
                  ⚡
                </div>
              </div>
            ) : (
              <div className="w-20 h-36 border border-dashed border-sky-500/40 rounded-2xl flex items-center justify-center relative bg-sky-500/5">
                <div className="w-14 h-28 border border-sky-400/20 rounded-lg flex flex-col justify-between p-2">
                  <span className="text-[7px] text-sky-400 font-mono tracking-widest text-center block">TIGER SHIELD</span>
                  <div className="w-full h-0.5 bg-sky-500/20" />
                </div>
              </div>
            )}
          </div>

          <div className="p-3 text-center border-t border-zinc-900 bg-zinc-950/40 rounded-b-[40px]">
            <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase block">Acessório Original</span>
          </div>
        </div>

        {/* Ribbon Badge */}
        <div className="absolute top-4 right-2 sm:right-4 z-10">
          <span className="px-2 py-0.5 rounded-full text-[8px] font-bold tracking-wider uppercase bg-amber-500 text-black shadow-md">
            Garantia Tiger
          </span>
        </div>
      </div>
    );
  }

  // Determine if it is a Pro model (triple camera) or standard (dual camera)
  const isPro = model.toLowerCase().includes('pro');
  const isLarge = model.toLowerCase().includes('max');

  return (
    <div
      className={`relative flex items-center justify-center transition-all duration-500 ${className}`}
      style={{ perspective: '1000px' }}
      id={`mockup-${model.replace(/\s+/g, '-').toLowerCase()}`}
    >
      {/* 3D shadow container */}
      <div className="relative w-44 h-88 sm:w-48 sm:h-96 rounded-[40px] p-1.5 transition-transform duration-500 hover:rotate-y-12 select-none"
           style={{
             backgroundColor: '#1a1a1a',
             boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4), inset 0 1px 2px rgba(255,255,255,0.15)',
           }}>
        {/* Outer Metal band/bezel edge */}
        <div 
          className="absolute inset-0 rounded-[40px] opacity-90 pointer-events-none"
          style={{
            border: `2px solid ${colorHex}`,
            boxShadow: `0 0 10px ${colorHex}40`,
          }}
        />

        {/* Device Back Surface */}
        <div
          className="relative w-full h-full rounded-[35px] overflow-hidden flex flex-col items-center justify-between py-6 transition-colors duration-500"
          style={{
            background: `linear-gradient(135deg, ${colorHex}dd, ${colorHex}88, ${colorHex}ff)`,
          }}
        >
          {/* Glass reflection shine overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none transform -skew-x-12 translate-x-1/2" />

          {/* Top: Camera Island */}
          <div className="w-full px-4 flex justify-start">
            {isPro ? (
              /* PRO TRIPLE CAMERA SYSTEM */
              <div 
                className="w-22 h-22 sm:w-24 sm:h-24 rounded-[22px] p-2 flex flex-wrap gap-1.5 items-center justify-center relative shadow-lg"
                style={{
                  background: 'rgba(0, 0, 0, 0.15)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                {/* Lenses */}
                {/* Lens 1: Top Left */}
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center relative shadow-inner">
                  <div className="w-4 h-4 rounded-full bg-neutral-950 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50 absolute top-1 right-1" />
                    <div className="w-1 h-1 rounded-full bg-emerald-400/40" />
                  </div>
                </div>

                {/* Lens 2: Bottom Left */}
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center relative shadow-inner">
                  <div className="w-4 h-4 rounded-full bg-neutral-950 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50 absolute top-1 right-1" />
                    <div className="w-1 h-1 rounded-full bg-emerald-400/40" />
                  </div>
                </div>

                {/* Lens 3: Right Center */}
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center relative shadow-inner">
                  <div className="w-4 h-4 rounded-full bg-neutral-950 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50 absolute top-1 right-1" />
                    <div className="w-1 h-1 rounded-full bg-emerald-400/40" />
                  </div>
                </div>

                {/* Flash (Top Right) */}
                <div className="absolute top-2 right-4 w-3.5 h-3.5 rounded-full bg-amber-100/90 flex items-center justify-center border border-amber-200/50 shadow-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                </div>

                {/* LiDAR Sensor (Bottom Right) */}
                <div className="absolute bottom-2 right-4 w-3.5 h-3.5 rounded-full bg-neutral-950/80 border border-neutral-800 shadow-inner" />
              </div>
            ) : (
              /* STANDARD DUAL CAMERA SYSTEM (Diagonals for 13, 15) */
              <div 
                className="w-18 h-18 sm:w-20 sm:h-20 rounded-[18px] p-2 flex flex-col justify-between relative shadow-lg"
                style={{
                  background: 'rgba(0, 0, 0, 0.12)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                {/* Diagonal Lens 1 (Top Left) */}
                <div className="w-6.5 h-6.5 sm:w-7 sm:h-7 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center relative self-start">
                  <div className="w-3.5 h-3.5 rounded-full bg-neutral-950 flex items-center justify-center">
                    <div className="w-1 h-1 rounded-full bg-blue-500/50 absolute top-1 right-1" />
                  </div>
                </div>

                {/* Diagonal Lens 2 (Bottom Right) */}
                <div className="w-6.5 h-6.5 sm:w-7 sm:h-7 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center relative self-end -mt-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-neutral-950 flex items-center justify-center">
                    <div className="w-1 h-1 rounded-full bg-blue-500/50 absolute top-1 right-1" />
                  </div>
                </div>

                {/* Flash (Top Right) */}
                <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-amber-100/90 flex items-center justify-center border border-amber-200/30">
                  <div className="w-1 h-1 bg-amber-400 rounded-full" />
                </div>

                {/* Mic hole (Bottom Left) */}
                <div className="absolute bottom-2 left-2 w-1.5 h-1.5 rounded-full bg-black/80" />
              </div>
            )}
          </div>

          {/* Middle: Tiger iPhones Custom Logo branding */}
          <div className="flex flex-col items-center justify-center space-y-1 select-none pointer-events-none opacity-60">
            {/* Elegant Tiger Icon / Crown Shape */}
            <svg
              className="w-8 h-8 text-neutral-950/80"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
              />
            </svg>
            <span className="font-mono text-[7px] tracking-[0.2em] font-semibold text-neutral-900">
              TIGER PREMIUM
            </span>
          </div>

          {/* Bottom: Antenna line indicators or CE mark / Sleek look */}
          <div className="flex flex-col items-center space-y-1">
            <div className="w-12 h-1 rounded-full bg-black/10" />
            <div className="text-[7px] font-mono tracking-widest text-neutral-900/40 uppercase">
              {condition === 'novo' ? 'Lacrado' : 'Seminovo'}
            </div>
          </div>
        </div>
      </div>

      {/* Condition Ribbon Badges */}
      <div className="absolute top-4 right-2 sm:right-4 z-10">
        {condition === 'novo' ? (
          <span className="px-2.5 py-1 rounded-full text-[9px] font-bold tracking-wider uppercase bg-amber-500 text-black shadow-md border border-amber-400/20">
            Novo Lacrado
          </span>
        ) : condition === 'seminovo_premium' ? (
          <span className="px-2.5 py-1 rounded-full text-[9px] font-bold tracking-wider uppercase bg-zinc-950 text-amber-500 shadow-md border border-amber-500/30">
            Seminovo Premium
          </span>
        ) : (
          <span className="px-2.5 py-1 rounded-full text-[9px] font-bold tracking-wider uppercase bg-neutral-800 text-white shadow-md border border-neutral-700">
            Excelente Estado
          </span>
        )}
      </div>
    </div>
  );
}
