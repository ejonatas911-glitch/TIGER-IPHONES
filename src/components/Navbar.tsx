import React, { useState } from 'react';
import { ShoppingCart, Heart, Search, Menu, X, Smartphone, ShieldCheck, DollarSign } from 'lucide-react';
import { TIGER_STORE_CONFIG } from '../data';

interface NavbarProps {
  cartCount: number;
  favoritesCount: number;
  onCartClick: () => void;
  onFavoritesClick: () => void;
  onTradeInClick: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedConditionFilter: string;
  setSelectedConditionFilter: (filter: string) => void;
}

export default function Navbar({
  cartCount,
  favoritesCount,
  onCartClick,
  onFavoritesClick,
  onTradeInClick,
  searchQuery,
  setSearchQuery,
  selectedConditionFilter,
  setSelectedConditionFilter,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-zinc-950 border-b border-zinc-900 text-white" id="tiger-navbar">
      {/* Top micro-bar: highlights and contact info */}
      <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-black text-center text-[10px] sm:text-xs py-2 px-4 font-extrabold tracking-wider flex justify-between items-center sm:px-8 shadow-md">
        <span className="hidden lg:inline-flex items-center gap-1.5 uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4 text-black animate-pulse" /> Aparelhos com Garantia Tiger e Bateria Auditada
        </span>
        <span className="mx-auto lg:mx-0 flex items-center gap-2 bg-black text-amber-400 px-3 py-0.5 rounded-full text-[10px] sm:text-[11px] font-black uppercase tracking-widest border border-amber-500/20 shadow-sm">
          ✨ Aplicativo Oficial e Exclusivo Tiger iPhones ✨
        </span>
        <span className="hidden sm:inline-flex items-center gap-1 font-bold">
          📞 WhatsApp: (98) 98170-8894
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2 sm:py-4">
          {/* Logo Brand */}
          <div className="flex items-center gap-2 sm:gap-3 cursor-pointer min-w-0 flex-shrink" onClick={() => { setSearchQuery(''); setSelectedConditionFilter('all'); }}>
            <div className="relative w-12 h-12 sm:w-20 sm:h-20 flex-shrink-0 bg-zinc-950 rounded-xl sm:rounded-2xl overflow-hidden flex items-center justify-center border-2 border-amber-500/50 shadow-lg shadow-amber-500/20 transition-all hover:border-amber-500 hover:shadow-2xl hover:shadow-amber-500/30">
              <img 
                src={TIGER_STORE_CONFIG.logoUrl} 
                alt="Tiger iPhones Logo" 
                className="w-full h-full object-cover scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-sans font-black text-lg sm:text-2xl tracking-tight text-white flex items-center gap-1 leading-none mb-0.5 truncate">
                TIGER <span className="text-amber-500">IPHONES</span>
              </span>
              <span className="font-mono text-[8px] sm:text-[10px] tracking-[0.1em] sm:tracking-[0.25em] text-zinc-400 uppercase font-semibold truncate">
                Novos e Seminovos Premium
              </span>
            </div>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar modelo (ex: iPhone 16, Pro Max...)"
              className="w-full bg-zinc-900 text-white rounded-xl py-2 pl-4 pr-10 border border-zinc-800 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm transition-all placeholder:text-zinc-500"
            />
            <Search className="w-4 h-4 text-zinc-400 absolute right-3 pointer-events-none" />
          </div>

          {/* Desktop Navigation Options */}
          <nav className="hidden lg:flex items-center gap-6">
            <button
              onClick={() => { setSelectedConditionFilter('all'); setSearchQuery(''); }}
              className={`text-sm font-medium transition-colors ${selectedConditionFilter === 'all' && !searchQuery ? 'text-amber-500' : 'text-zinc-300 hover:text-white'}`}
            >
              Todos os Aparelhos
            </button>
            <button
              onClick={() => { setSelectedConditionFilter('novo'); }}
              className={`text-sm font-medium transition-colors ${selectedConditionFilter === 'novo' ? 'text-amber-500' : 'text-zinc-300 hover:text-white'}`}
            >
              Novos (Lacrados)
            </button>
            <button
              onClick={() => { setSelectedConditionFilter('seminovo'); }}
              className={`text-sm font-medium transition-colors ${selectedConditionFilter === 'seminovo' ? 'text-amber-500' : 'text-zinc-300 hover:text-white'}`}
            >
              Seminovos Premium
            </button>
            <button
              onClick={onTradeInClick}
              className="text-sm font-semibold text-amber-500 hover:text-amber-400 flex items-center gap-1 bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20 transition-all hover:bg-amber-500/20"
            >
              <DollarSign className="w-4 h-4" /> Avaliar meu Usado
            </button>
          </nav>

          {/* Icons: Favorites, Cart, and Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-4 ml-2 sm:ml-4 flex-shrink-0">
            {/* Trade In (Hidden on mobile navbar inside menu, but shown as icon/badge on tablet) */}
            <button
              onClick={onTradeInClick}
              className="hidden sm:flex lg:hidden items-center gap-1 text-xs font-semibold text-amber-500 bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20"
            >
              Avaliar Usado
            </button>

            {/* Favorites Button */}
            <button
              onClick={onFavoritesClick}
              className="relative p-2.5 hover:bg-zinc-900 rounded-xl transition-all text-zinc-300 hover:text-white"
              title="Favoritos"
            >
              <Heart className="w-5 h-5" />
              {favoritesCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-bounce">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onCartClick}
              className="relative p-2.5 bg-amber-500 hover:bg-amber-400 text-black rounded-xl transition-all font-bold shadow-lg shadow-amber-500/15"
              title="Sacola de Compras"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-black text-amber-500 text-[10px] font-black rounded-full flex items-center justify-center border border-amber-500">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 hover:bg-zinc-900 rounded-xl text-zinc-300"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-zinc-950 border-t border-zinc-900 py-4 px-4 space-y-4">
          {/* Mobile Search */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar modelo..."
              className="w-full bg-zinc-900 text-white rounded-xl py-2.5 pl-4 pr-10 border border-zinc-800 focus:outline-none"
            />
            <Search className="w-4 h-4 text-zinc-400 absolute right-3 top-3.5" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => { setSelectedConditionFilter('all'); setMobileMenuOpen(false); }}
              className={`p-2.5 text-center rounded-xl font-medium text-xs border ${selectedConditionFilter === 'all' ? 'bg-amber-500/10 text-amber-500 border-amber-500/30' : 'bg-zinc-900 text-zinc-300 border-zinc-800'}`}
            >
              Ver Todos
            </button>
            <button
              onClick={() => { setSelectedConditionFilter('novo'); setMobileMenuOpen(false); }}
              className={`p-2.5 text-center rounded-xl font-medium text-xs border ${selectedConditionFilter === 'novo' ? 'bg-amber-500/10 text-amber-500 border-amber-500/30' : 'bg-zinc-900 text-zinc-300 border-zinc-800'}`}
            >
              Novos
            </button>
            <button
              onClick={() => { setSelectedConditionFilter('seminovo'); setMobileMenuOpen(false); }}
              className={`col-span-2 p-2.5 text-center rounded-xl font-medium text-xs border ${selectedConditionFilter === 'seminovo' ? 'bg-amber-500/10 text-amber-500 border-amber-500/30' : 'bg-zinc-900 text-zinc-300 border-zinc-800'}`}
            >
              Seminovos Premium
            </button>
            <button
              onClick={() => { onTradeInClick(); setMobileMenuOpen(false); }}
              className="col-span-2 p-3 text-center rounded-xl font-bold text-xs bg-amber-500 text-black border border-amber-500 shadow-md"
            >
              Avaliar Usado
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
