import React, { useState, useEffect } from 'react';
import { IPHONES_CATALOG, TIGER_STORE_CONFIG } from './data';
import { IPhoneProduct, CartItem, StorageOption, ColorOption, TradeInDevice } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductDetailsModal from './components/ProductDetailsModal';
import CartDrawer from './components/CartDrawer';
import TradeInSimulator from './components/TradeInSimulator';
import Footer from './components/Footer';
import { Heart, Smartphone, SlidersHorizontal, ArrowUpDown, HelpCircle, ArrowRight, ShieldAlert, Sparkles, Check } from 'lucide-react';

export default function App() {
  // --- Persistent States (stored in localStorage) ---
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('tiger_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('tiger_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [appliedTradeIn, setAppliedTradeIn] = useState<TradeInDevice | null>(() => {
    const saved = localStorage.getItem('tiger_trade_in');
    return saved ? JSON.parse(saved) : null;
  });

  // --- UI States ---
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCondition, setSelectedCondition] = useState<string>('all'); // 'all' | 'novo' | 'seminovo'
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [activeProductDetail, setActiveProductDetail] = useState<IPhoneProduct | null>(null);
  
  const [cartOpen, setCartOpen] = useState(false);
  const [tradeInOpen, setTradeInOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);

  // Sync state to localStorage on modification
  useEffect(() => {
    localStorage.setItem('tiger_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('tiger_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('tiger_trade_in', JSON.stringify(appliedTradeIn));
  }, [appliedTradeIn]);

  // --- Actions & Handlers ---
  const handleAddToCart = (product: IPhoneProduct, storage: StorageOption, color: ColorOption) => {
    setCartItems((prev) => {
      // Check if exact same model, storage, and color is already in cart
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedStorage.size === storage.size &&
          item.selectedColor.name === color.name
      );

      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + 1,
        };
        return next;
      } else {
        return [...prev, { product, selectedStorage: storage, selectedColor: color, quantity: 1 }];
      }
    });
  };

  const handleUpdateQuantity = (index: number, change: number) => {
    setCartItems((prev) => {
      const next = [...prev];
      const newQty = next[index].quantity + change;
      if (newQty <= 0) {
        next.splice(index, 1);
      } else {
        next[index] = { ...next[index], quantity: newQty };
      }
      return next;
    });
  };

  const handleRemoveItem = (index: number) => {
    setCartItems((prev) => {
      const next = [...prev];
      next.splice(index, 1);
      return next;
    });
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      if (prev.includes(id)) {
        return prev.filter((favId) => favId !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handleApplyTradeIn = (device: TradeInDevice) => {
    setAppliedTradeIn(device);
  };

  const handleRemoveTradeIn = () => {
    setAppliedTradeIn(null);
  };

  // --- Filtering Logic ---
  const filteredProducts = IPHONES_CATALOG.filter((product) => {
    // 1. Search Query filter
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.chipset.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.cameraSpecs.toLowerCase().includes(searchQuery.toLowerCase());

    // 2. Condition filter ('all', 'novo', 'seminovo', 'acessorio')
    const matchesCondition =
      selectedCondition === 'all' ||
      (selectedCondition === 'novo' && product.condition === 'novo') ||
      (selectedCondition === 'seminovo' && (product.condition === 'seminovo_premium' || product.condition === 'seminovo_excelente')) ||
      (selectedCondition === 'acessorio' && product.condition === 'acessorio');

    // 3. Favorites only toggle
    const matchesFavorites = !showFavoritesOnly || favorites.includes(product.id);

    return matchesSearch && matchesCondition && matchesFavorites;
  });

  const scrollToCatalog = () => {
    const section = document.getElementById('catalog-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col justify-between" id="tiger-root">
      
      {/* 1. Header & Navigation */}
      <Navbar
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        favoritesCount={favorites.length}
        onCartClick={() => setCartOpen(true)}
        onFavoritesClick={() => setFavoritesOpen(true)}
        onTradeInClick={() => setTradeInOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedConditionFilter={selectedCondition}
        setSelectedConditionFilter={(filter) => {
          setSelectedCondition(filter);
          setShowFavoritesOnly(false);
          scrollToCatalog();
        }}
      />

      {/* Category Quick Navigation Bar (Logo no topo) */}
      <div className="bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900/80 py-4 px-4 sticky top-[76px] sm:top-[88px] z-30 shadow-lg shadow-black/15" id="topo-categorias">
        <div className="max-w-md mx-auto grid grid-cols-2 gap-3">
          <button
            onClick={() => {
              if (selectedCondition === 'novo' && !showFavoritesOnly) {
                setSelectedCondition('all');
              } else {
                setSelectedCondition('novo');
                setShowFavoritesOnly(false);
              }
            }}
            className={`py-3 px-4 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 text-xs sm:text-sm font-black uppercase tracking-wider border ${
              selectedCondition === 'novo' && !showFavoritesOnly
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/25 border-amber-400'
                : 'bg-zinc-900/80 text-zinc-400 hover:text-white border-zinc-800 hover:border-zinc-700'
            }`}
          >
            🌟 Novos Lacrados
          </button>
          <button
            onClick={() => {
              if (selectedCondition === 'seminovo' && !showFavoritesOnly) {
                setSelectedCondition('all');
              } else {
                setSelectedCondition('seminovo');
                setShowFavoritesOnly(false);
              }
            }}
            className={`py-3 px-4 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 text-xs sm:text-sm font-black uppercase tracking-wider border ${
              selectedCondition === 'seminovo' && !showFavoritesOnly
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/25 border-amber-400'
                : 'bg-zinc-900/80 text-zinc-400 hover:text-white border-zinc-800 hover:border-zinc-700'
            }`}
          >
            📱 Seminovos Premium
          </button>
        </div>
      </div>

      {/* 2. Hero banner */}
      <Hero
        onScrollToCatalog={scrollToCatalog}
        onTradeInClick={() => setTradeInOpen(true)}
      />

      {/* 3. Main Catalog Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1" id="catalog-section">
        
        {/* Active Trade-In Discount Reminder Alert */}
        {appliedTradeIn && (
          <div className="mb-8 bg-gradient-to-r from-amber-500/10 to-amber-600/5 rounded-3xl p-5 border border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg animate-pulse">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <span className="text-2xl">🐯</span>
              <div>
                <h4 className="text-sm font-bold text-amber-500 flex items-center gap-1.5 justify-center sm:justify-start">
                  Crédito de Troca Ativado! <Sparkles className="w-4 h-4 text-amber-400" />
                </h4>
                <p className="text-xs text-zinc-300 mt-0.5">
                  Seu <strong className="text-white">{appliedTradeIn.model} ({appliedTradeIn.storage})</strong> vale até <strong className="text-amber-500 font-mono text-sm">R$ {appliedTradeIn.estimatedValue.toLocaleString('pt-BR')}</strong> de desconto nesta compra!
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setTradeInOpen(true)}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-[11px] uppercase tracking-wider rounded-xl transition-all"
              >
                Ajustar Usado
              </button>
              <button
                onClick={handleRemoveTradeIn}
                className="text-[11px] text-rose-500 hover:text-rose-400 font-semibold underline"
              >
                Cancelar Troca
              </button>
            </div>
          </div>
        )}

        {/* Section Heading & Sleek Active Filters overview */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 border-b border-zinc-900 pb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-white tracking-tight flex items-center gap-2">
              <Smartphone className="w-6 h-6 text-amber-500" /> Nossos Modelos
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              {filteredProducts.length === 0
                ? 'Nenhum item encontrado'
                : `Exibindo ${filteredProducts.length} ${filteredProducts.length === 1 ? 'item exclusivo' : 'itens exclusivos'}`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-bold rounded-xl uppercase tracking-wider flex items-center gap-1.5">
              <span>Filtro Ativo:</span>
              <strong className="text-amber-500">
                {showFavoritesOnly 
                  ? 'Apenas Favoritos' 
                  : selectedCondition === 'all' 
                    ? 'Todos' 
                    : selectedCondition === 'novo' 
                      ? 'Novos' 
                      : selectedCondition === 'seminovo' 
                        ? 'Seminovos' 
                        : 'Acessórios'}
              </strong>
            </span>
            {searchQuery && (
              <span className="px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold rounded-xl flex items-center gap-1.5">
                Busca: "{searchQuery}"
                <button 
                  onClick={() => setSearchQuery('')}
                  className="hover:text-white font-black text-xs ml-1"
                  title="Limpar busca"
                >
                  ×
                </button>
              </span>
            )}
          </div>
        </div>

        {/* Catalog Grid */}
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center text-zinc-500 space-y-4 bg-zinc-900/10 border border-zinc-900 rounded-[2rem]">
            <div className="p-4 bg-zinc-900 rounded-full text-zinc-600">
              <Smartphone className="w-12 h-12" />
            </div>
            <h3 className="text-white font-bold text-xl">Nenhum aparelho corresponde à busca</h3>
            <p className="text-xs max-w-sm">
              Tente redefinir seus filtros de busca ou limpe as palavras digitadas no campo de busca.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCondition('all');
                setShowFavoritesOnly(false);
              }}
              className="mt-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-black text-xs font-black rounded-xl transition-all"
            >
              Limpar Filtros e Ver Todos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={handleToggleFavorite}
                onAddToCart={handleAddToCart}
                onViewDetails={(prod) => setActiveProductDetail(prod)}
              />
            ))}
          </div>
        )}

        {/* 4. Mini FAQ/Trust Informational Section */}
        <section className="mt-24 bg-zinc-900/20 border border-zinc-900 p-8 sm:p-12 rounded-[2.5rem] grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/15 rounded-xl text-amber-500 flex items-center justify-center font-bold">
              1
            </div>
            <h4 className="font-bold text-white text-sm">Como funciona a entrega?</h4>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Moradores de Bacabal e região podem receber no mesmo dia por motoboy homologado, efetuando o pagamento no ato da entrega para total segurança. Para outras cidades e estados, enviamos via SEDEX segurado com código de rastreamento.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/15 rounded-xl text-amber-500 flex items-center justify-center font-bold">
              2
            </div>
            <h4 className="font-bold text-white text-sm">Qual a garantia dos seminovos?</h4>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Nossos seminovos premium contam com garantia contratual de 90 a 180 dias fornecida pela Tiger Store. Cobrimos qualquer defeito técnico ou de hardware de forma rápida direto pelo suporte de WhatsApp.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/15 rounded-xl text-amber-500 flex items-center justify-center font-bold">
              3
            </div>
            <h4 className="font-bold text-white text-sm">Posso dar meu usado como parte?</h4>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Sim! Utilize nosso <strong>Simulador de Troca</strong> online para estimar o valor do seu iPhone usado (a partir do iPhone 11). Levamos o valor calculado em consideração no balcão e descontamos do preço do seu modelo novo.
            </p>
          </div>
        </section>

      </main>

      {/* 5. Footer details */}
      <Footer />

      {/* --- Overlay Modals & Dialog Drawers --- */}

      {/* Product Specification details modal */}
      {activeProductDetail && (
        <ProductDetailsModal
          product={activeProductDetail}
          onClose={() => setActiveProductDetail(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Shopping Bag Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        appliedTradeIn={appliedTradeIn}
        onRemoveTradeIn={handleRemoveTradeIn}
      />

      {/* Trade-in Estimator Modal */}
      <TradeInSimulator
        isOpen={tradeInOpen}
        onClose={() => setTradeInOpen(false)}
        onApplyCredit={handleApplyTradeIn}
        appliedDevice={appliedTradeIn}
        onRemoveAppliedCredit={handleRemoveTradeIn}
      />

      {/* Favorites Modal list overview */}
      {favoritesOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md" onClick={() => setFavoritesOpen(false)} />

          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative transform overflow-hidden rounded-[2.5rem] bg-zinc-950 text-left shadow-2xl border border-zinc-900 transition-all w-full max-w-md p-6 sm:p-8">
              {/* Close Button */}
              <button
                onClick={() => setFavoritesOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 mb-6">
                <Heart className="w-5 h-5 text-rose-500 fill-current" />
                <h3 className="text-xl font-sans font-black text-white">Seus Favoritos</h3>
              </div>

              {favorites.length === 0 ? (
                <div className="text-center py-10 text-zinc-500 space-y-3">
                  <p className="text-sm font-semibold text-zinc-400">Nenhum iPhone favoritado ainda</p>
                  <p className="text-xs max-w-[250px] mx-auto">
                    Toque no coração nos cartões dos produtos para salvá-los nesta lista para fácil acesso.
                  </p>
                  <button
                    onClick={() => setFavoritesOpen(false)}
                    className="px-4 py-2 bg-zinc-900 border border-zinc-850 rounded-xl text-xs text-zinc-300"
                  >
                    Voltar Catalog
                  </button>
                </div>
              ) : (
                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
                  {IPHONES_CATALOG.filter(p => favorites.includes(p.id)).map((product) => {
                    const pixPrice = product.basePrice * (1 - TIGER_STORE_CONFIG.pixDiscount / 100);
                    return (
                      <div
                        key={product.id}
                        className="bg-zinc-900/40 p-4 rounded-2xl border border-zinc-900 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-8 h-8 rounded-lg shrink-0"
                            style={{ backgroundColor: product.colors[0].hex }}
                          />
                          <div>
                            <h4 className="font-bold text-white text-xs">{product.name}</h4>
                            <p className="text-[10px] text-amber-500 font-mono font-bold mt-0.5">
                              A partir de R$ {pixPrice.toLocaleString('pt-BR', { maximumFractionDigits: 0 })} no PIX
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => {
                              setActiveProductDetail(product);
                              setFavoritesOpen(false);
                            }}
                            className="p-1.5 rounded-lg bg-zinc-950 text-zinc-400 hover:text-white border border-zinc-850 hover:border-zinc-800 text-[10px] font-bold"
                          >
                            Ver
                          </button>
                          <button
                            onClick={() => handleToggleFavorite(product.id)}
                            className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 text-[10px]"
                            title="Remover"
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// Simple dynamic inline helper icon for closing modals
function X(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
