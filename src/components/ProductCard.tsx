import React, { useState } from 'react';
import { Heart, ShoppingBag, Eye, Percent, ShieldCheck, Battery, MessageCircle } from 'lucide-react';
import { IPhoneProduct, StorageOption, ColorOption } from '../types';
import IPhoneMockup from './IPhoneMockup';
import { TIGER_STORE_CONFIG } from '../data';

interface ProductCardProps {
  key?: string;
  product: IPhoneProduct;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (product: IPhoneProduct, storage: StorageOption, color: ColorOption) => void;
  onViewDetails: (product: IPhoneProduct) => void;
}

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onViewDetails,
}: ProductCardProps) {
  // Local state for interactive choices within the card
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0]);
  const [selectedStorage, setSelectedStorage] = useState<StorageOption>(product.storages[0]);
  const [addedToCartFeedback, setAddedToCartFeedback] = useState(false);

  // Calculate prices based on selection
  const currentPrice = product.basePrice + selectedStorage.priceOffset;
  const pixPrice = currentPrice * (1 - TIGER_STORE_CONFIG.pixDiscount / 100);
  const installmentPrice = currentPrice / 12;

  const handleAddToCart = () => {
    onAddToCart(product, selectedStorage, selectedColor);
    setAddedToCartFeedback(true);
    setTimeout(() => {
      setAddedToCartFeedback(false);
    }, 2000);
  };

  const handleWhatsAppBuy = () => {
    const itemPrice = product.basePrice + selectedStorage.priceOffset;
    const conditionLabel = product.condition === 'novo' ? 'Novo Lacrado (Na Caixa)' : 'Seminovo Premium';
    
    let message = `🐅 *SOLICITAÇÃO PELO APP EXCLUSIVO* 🐅\n`;
    message += `==================================\n\n`;
    message += `Olá! Estou usando o aplicativo oficial e tenho interesse em comprar o seguinte aparelho:\n\n`;
    message += `📱 *Aparelho:* ${product.name}\n`;
    message += `▫️ *Capacidade:* ${selectedStorage.size}\n`;
    message += `▫️ *Cor Selecionada:* ${selectedColor.name}\n`;
    message += `▫️ *Estado:* ${conditionLabel}\n`;
    message += `▫️ *Garantia:* ${product.warranty}\n`;
    message += `▫️ *Valor:* R$ ${itemPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n\n`;
    message += `==================================\n`;
    message += `💬 *Poderiam confirmar se têm a cor e capacidade disponíveis em estoque para retirada/entrega? Obrigado!*`;

    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${TIGER_STORE_CONFIG.phone}&text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div
      className="bg-zinc-900/50 backdrop-blur-md rounded-3xl border border-zinc-800/80 p-5 flex flex-col justify-between hover:border-amber-500/30 transition-all duration-300 group hover:shadow-2xl hover:shadow-amber-500/5 hover:-translate-y-1"
      id={`card-${product.id}`}
    >
      {/* Card Header: Rating, Favorite Button */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-1.5 bg-zinc-950/60 px-2.5 py-1 rounded-lg text-xs font-semibold text-amber-500 border border-zinc-800">
          <span className="text-amber-400">★</span> {product.rating}
          <span className="text-[10px] text-zinc-500">({product.reviewCount})</span>
        </div>

        <button
          onClick={() => onToggleFavorite(product.id)}
          className={`p-2 rounded-xl transition-all ${
            isFavorite
              ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
              : 'bg-zinc-950/60 text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-700'
          }`}
          title={isFavorite ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Interactive Mockup Preview */}
      <div className="my-3 flex items-center justify-center cursor-pointer" onClick={() => onViewDetails(product)}>
        <IPhoneMockup
          model={product.model}
          colorHex={selectedColor.hex}
          condition={product.condition}
          imageUrl={product.imageUrl}
          className="transform scale-95 group-hover:scale-100 transition-transform duration-500"
        />
      </div>

      {/* Interactive Color Selection Circles */}
      <div className="flex justify-center gap-2 mb-4">
        {product.colors.map((color) => (
          <button
            key={color.name}
            onClick={() => setSelectedColor(color)}
            className={`w-5 h-5 rounded-full border-2 transition-all relative ${
              selectedColor.name === color.name
                ? 'border-amber-500 scale-110 shadow-lg'
                : 'border-transparent hover:scale-105'
            }`}
            style={{ backgroundColor: color.hex }}
            title={color.name}
          >
            {selectedColor.name === color.name && (
              <span className="absolute inset-0 rounded-full border border-zinc-950" />
            )}
          </button>
        ))}
      </div>

      {/* Product Metadata */}
      <div className="text-center mb-4">
        <h3 className="font-sans font-bold text-lg text-white group-hover:text-amber-400 transition-colors">
          {product.name}
        </h3>
        <p className="text-[11px] font-mono tracking-wider text-zinc-400 mt-1 uppercase">
          Cor: <span className="text-zinc-200">{selectedColor.name}</span>
        </p>
      </div>

      {/* Storage Capacity Selector chips */}
      <div className="flex justify-center gap-1.5 mb-5">
        {product.storages.map((storage) => (
          <button
            key={storage.size}
            onClick={() => setSelectedStorage(storage)}
            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold transition-all border ${
              selectedStorage.size === storage.size
                ? 'bg-amber-500 text-black border-amber-500 font-extrabold shadow-md'
                : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700'
            }`}
          >
            {storage.size}
          </button>
        ))}
      </div>

      {/* Health & Warranty Quick Info */}
      <div className="bg-zinc-950/80 rounded-2xl p-3 border border-zinc-900 space-y-1.5 mb-5 text-xs">
        <div className="flex justify-between items-center text-zinc-400">
          <span className="flex items-center gap-1">
            <Battery className="w-3.5 h-3.5 text-emerald-500" /> Saúde Bateria:
          </span>
          <span className="font-semibold text-zinc-200 font-mono">{product.batteryHealthRange}</span>
        </div>
        <div className="flex justify-between items-center text-zinc-400">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-400" /> Garantia:
          </span>
          <span className="font-semibold text-zinc-200 text-[10px] text-right truncate max-w-[140px]" title={product.warranty}>
            {product.warranty}
          </span>
        </div>
      </div>

      {/* Price presentation block */}
      <div className="mb-5 text-center sm:text-left bg-gradient-to-b from-transparent to-zinc-950/30 p-3 rounded-2xl border border-zinc-900/50">
        <div className="flex items-baseline justify-center sm:justify-start gap-1">
          <span className="text-xs text-zinc-400">PIX/Dinheiro:</span>
          <span className="text-2xl font-black text-amber-500 tracking-tight">
            R$ {pixPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>
        <div className="flex items-center justify-center sm:justify-start gap-1 mt-1 text-xs text-zinc-400">
          <Percent className="w-3 h-3 text-emerald-500" />
          <span>ou <strong className="text-zinc-200">R$ {currentPrice.toLocaleString('pt-BR')}</strong> em até 12x de <strong className="text-zinc-200">R$ {installmentPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong> sem juros</span>
        </div>
      </div>

      {/* Action CTA Buttons */}
      <div className="space-y-2">
        <div className="grid grid-cols-5 gap-2">
          {/* View details button (20% size) */}
          <button
            onClick={() => onViewDetails(product)}
            className="col-span-1 p-3 rounded-2xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white transition-all flex items-center justify-center group/btn"
            title="Especificações Completas"
          >
            <Eye className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
          </button>

          {/* Add to cart (80% size) */}
          <button
            onClick={handleAddToCart}
            disabled={addedToCartFeedback}
            className={`col-span-4 py-3 px-4 rounded-2xl font-sans font-extrabold text-sm tracking-wide transition-all flex items-center justify-center gap-2 shadow-lg ${
              addedToCartFeedback
                ? 'bg-emerald-600 text-white shadow-emerald-500/10 scale-95'
                : 'bg-gradient-to-r from-amber-600 to-amber-500 text-black hover:from-amber-500 hover:to-amber-400 hover:shadow-amber-500/20 active:scale-98'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{addedToCartFeedback ? 'Adicionado!' : 'Comprar Agora'}</span>
          </button>
        </div>

        {/* Direct WhatsApp Purchase Button */}
        <button
          onClick={handleWhatsAppBuy}
          className="w-full py-2.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 active:scale-98 text-white font-sans font-extrabold text-xs sm:text-sm tracking-wide transition-all flex items-center justify-center gap-2 shadow-md shadow-emerald-600/15"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Comprar via WhatsApp</span>
        </button>
      </div>
    </div>
  );
}
