import React from 'react';
import { Shield, Truck, Zap, Smartphone, ArrowDown } from 'lucide-react';
import { TIGER_STORE_CONFIG } from '../data';

interface HeroProps {
  onScrollToCatalog: () => void;
  onTradeInClick: () => void;
}

export default function Hero({ onScrollToCatalog, onTradeInClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-zinc-950 text-white py-16 sm:py-24 border-b border-zinc-900" id="tiger-hero">
      {/* Background radial soft orange glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Branding copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-500">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              CONFIANÇA E QUALIDADE PREMIUM EM CADA MODELO
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-black tracking-tight text-white leading-tight">
              Os Melhores <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500">iPhones</span> Novos e Seminovos de Bacabal
            </h1>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Na <strong className="text-zinc-200">Tiger iPhones</strong>, oferecemos um catálogo rigorosamente inspecionado. Aparelhos seminovos com saúde de bateria de alta performance, garantia completa da loja, além de aparelhos novos lacrados com 1 ano de garantia Apple.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <button
                onClick={onScrollToCatalog}
                className="px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-500 text-black font-black text-sm tracking-wide rounded-2xl shadow-xl shadow-amber-500/15 transition-all hover:from-amber-500 hover:to-amber-400 active:scale-98 flex items-center justify-center gap-2"
              >
                <span>Explorar Catálogo</span>
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </button>

              <button
                onClick={onTradeInClick}
                className="px-8 py-4 bg-zinc-900 border border-zinc-800 hover:border-zinc-750 hover:bg-zinc-850 text-zinc-200 font-bold text-sm tracking-wide rounded-2xl transition-all flex items-center justify-center gap-2"
              >
                <span>Trocar de iPhone</span>
                <span className="text-[10px] bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-md border border-amber-500/10">Avaliar</span>
              </button>
            </div>
          </div>

          {/* Right: Premium visual showcase card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-72 sm:w-80 bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-[2.5rem] flex flex-col justify-between hover:border-amber-500/15 transition-all duration-500 shadow-2xl shadow-amber-500/5">
              {/* Device representation inside hero */}
              <div className="flex flex-col items-center">
                <div className="relative w-36 h-36 sm:w-40 sm:h-40 bg-zinc-950 rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden border-2 border-amber-500/50 shadow-2xl shadow-amber-500/35 mb-5 transition-transform hover:scale-105 duration-300">
                  <img 
                    src={TIGER_STORE_CONFIG.logoUrl} 
                    alt="Tiger iPhones Logo" 
                    className="w-full h-full object-cover scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="font-sans font-black text-xl text-white">Tiger Premium Selection</h3>
                <p className="text-xs text-zinc-400 text-center mt-1 leading-normal">
                  Todos os aparelhos seminovos passam por 24 testes minuciosos antes de irem para a vitrine.
                </p>
              </div>

              {/* Fast feature highlights inside micro cards */}
              <div className="mt-6 space-y-2.5">
                <div className="bg-zinc-950/60 p-3 rounded-2xl border border-zinc-900/80 flex items-center gap-3">
                  <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-400 border border-emerald-500/10">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold block text-white">Bateria & Peças Originais</span>
                    <span className="text-[10px] text-zinc-500">Nunca abertos ou recondicionados</span>
                  </div>
                </div>

                <div className="bg-zinc-950/60 p-3 rounded-2xl border border-zinc-900/80 flex items-center gap-3">
                  <div className="p-2 bg-amber-500/10 rounded-xl text-amber-400 border border-amber-500/10">
                    <Truck className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold block text-white">Entrega via Motoboy</span>
                    <span className="text-[10px] text-zinc-500">Para Bacabal e região no mesmo dia</span>
                  </div>
                </div>

                <div className="bg-zinc-950/60 p-3 rounded-2xl border border-zinc-900/80 flex items-center gap-3">
                  <div className="p-2 bg-sky-500/10 rounded-xl text-sky-400 border border-sky-500/10">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold block text-white">Garantia Total Conclusiva</span>
                    <span className="text-[10px] text-zinc-500">Suporte pós-venda completo por WhatsApp</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
