import React, { useState } from 'react';
import { X, Check, Shield, ShieldCheck, Cpu, Camera, Smartphone, Box, HelpCircle } from 'lucide-react';
import { IPhoneProduct, StorageOption, ColorOption } from '../types';
import IPhoneMockup from './IPhoneMockup';
import { TIGER_STORE_CONFIG } from '../data';

interface ProductDetailsModalProps {
  product: IPhoneProduct;
  onClose: () => void;
  onAddToCart: (product: IPhoneProduct, storage: StorageOption, color: ColorOption) => void;
}

export default function ProductDetailsModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailsModalProps) {
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0]);
  const [selectedStorage, setSelectedStorage] = useState<StorageOption>(product.storages[0]);
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Calculate pricing
  const currentPrice = product.basePrice + selectedStorage.priceOffset;
  const pixPrice = currentPrice * (1 - TIGER_STORE_CONFIG.pixDiscount / 100);
  const installmentPrice = currentPrice / 12;

  const handleAdd = () => {
    onAddToCart(product, selectedStorage, selectedColor);
    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
      onClose();
    }, 1500);
  };

  // Condition grading description helper
  const getConditionDescription = () => {
    switch (product.condition) {
      case 'novo':
        return 'Aparelho 100% novo, lacrado na caixa de fábrica com 1 ano de garantia total da Apple.';
      case 'seminovo_premium':
        return 'Aparelho em estado de novo, sem riscos ou marcas de uso visíveis. Bateria testada e certificada acima de 90%. Totalmente inspecionado.';
      case 'seminovo_excelente':
        return 'Excelente relação custo-benefício. Pode apresentar mínimas marcas de uso quase imperceptíveis na carcaça. Bateria testada entre 85% e 89%.';
      default:
        return '';
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity" onClick={onClose} />

      {/* Modal Alignment container */}
      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-6">
        <div
          className="relative transform overflow-hidden rounded-[2.5rem] bg-zinc-950 text-left shadow-2xl border border-zinc-800 transition-all w-full max-w-4xl p-6 sm:p-8"
          id="product-details-modal"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-700 transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mt-4">
            {/* Left Column: Color Switching Device Preview */}
            <div className="flex flex-col items-center bg-zinc-900/40 p-6 rounded-[2rem] border border-zinc-900">
              <div className="h-96 flex items-center justify-center">
                <IPhoneMockup
                  model={product.model}
                  colorHex={selectedColor.hex}
                  condition={product.condition}
                  imageUrl={product.imageUrl}
                  className="scale-105"
                />
              </div>

              {/* Color switcher label and bullets */}
              <div className="mt-6 text-center">
                <p className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-2">
                  Cor Selecionada: <span className="text-white font-sans font-bold">{selectedColor.name}</span>
                </p>
                <div className="flex justify-center gap-2.5">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      className={`w-7 h-7 rounded-full border-2 transition-all relative ${
                        selectedColor.name === color.name
                          ? 'border-amber-500 scale-110 shadow-lg shadow-amber-500/20'
                          : 'border-transparent hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    >
                      {selectedColor.name === color.name && (
                        <span className="absolute inset-0 rounded-full border border-zinc-950" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Full description and customization */}
            <div className="flex flex-col h-full justify-between">
              <div>
                {/* Condition and rating badge */}
                <div className="flex items-center gap-2 mb-3">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-wider uppercase ${
                    product.condition === 'novo'
                      ? 'bg-amber-500 text-black'
                      : 'bg-zinc-900 text-amber-500 border border-amber-500/20'
                  }`}>
                    {product.condition === 'novo' ? 'Lacrado' : 'Seminovo Premium'}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-zinc-400">
                    <span className="text-amber-500 font-bold">★</span> {product.rating} ({product.reviewCount} avaliações)
                  </div>
                </div>

                <h2 className="text-2xl sm:text-3xl font-sans font-black text-white tracking-tight">
                  {product.name}
                </h2>

                {/* Condition Explainer card */}
                <div className="mt-4 bg-amber-500/5 rounded-2xl p-4 border border-amber-500/10 text-xs">
                  <h4 className="font-bold text-amber-500 flex items-center gap-1.5 mb-1.5">
                    <HelpCircle className="w-3.5 h-3.5" /> Estado do Aparelho
                  </h4>
                  <p className="text-zinc-300 leading-relaxed">
                    {getConditionDescription()}
                  </p>
                </div>

                {/* Storage chip custom selector */}
                <div className="mt-5">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                    Escolha a Capacidade:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.storages.map((storage) => (
                      <button
                        key={storage.size}
                        onClick={() => setSelectedStorage(storage)}
                        className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all border ${
                          selectedStorage.size === storage.size
                            ? 'bg-amber-500 text-black border-amber-500 font-extrabold shadow-md'
                            : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                        }`}
                      >
                        {storage.size}
                        {storage.priceOffset > 0 && ` (+R$ ${storage.priceOffset})`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Detailed Specifications */}
                <div className="mt-6 space-y-3 border-t border-zinc-900 pt-5">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                    Ficha Técnica:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-zinc-300">
                    <div className="flex items-start gap-2">
                      <Cpu className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-zinc-500 block">Processador</span>
                        <strong>{product.chipset}</strong>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Camera className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-zinc-500 block">Câmeras</span>
                        <strong className="line-clamp-2">{product.cameraSpecs}</strong>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Smartphone className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-zinc-500 block">Tela</span>
                        <strong>{product.screenSize}</strong>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-zinc-500 block">Garantia</span>
                        <strong>{product.warranty}</strong>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Included Items list */}
                <div className="mt-5">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                    Na Caixa / Itens Inclusos:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.includedItems.map((item) => (
                      <span
                        key={item}
                        className="bg-zinc-900 border border-zinc-850 px-3 py-1.5 rounded-lg text-[11px] font-medium text-zinc-300 flex items-center gap-1.5"
                      >
                        <Box className="w-3.5 h-3.5 text-zinc-500" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Pricing breakdown and Action Buttons */}
              <div className="mt-8 border-t border-zinc-900 pt-5">
                <div className="flex flex-col sm:flex-row justify-between items-center bg-zinc-900/50 p-4 rounded-2xl border border-zinc-900 mb-4 gap-3">
                  <div>
                    <span className="text-xs text-zinc-400">À vista no PIX com {TIGER_STORE_CONFIG.pixDiscount}% off:</span>
                    <p className="text-3xl font-black text-amber-500 tracking-tight">
                      R$ {pixPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div className="text-center sm:text-right">
                    <span className="text-xs text-zinc-400">ou parcelado no cartão:</span>
                    <p className="text-sm font-semibold text-white">
                      12x de R$ {installmentPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} sem juros
                    </p>
                    <p className="text-[10px] text-zinc-500">Valor total: R$ {currentPrice.toLocaleString('pt-BR')}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={onClose}
                    className="px-5 py-4 rounded-2xl border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-900 font-semibold transition-all text-sm"
                  >
                    Voltar Catalog
                  </button>
                  <button
                    onClick={handleAdd}
                    disabled={addedFeedback}
                    className={`flex-1 py-4 rounded-2xl font-black tracking-wide text-sm flex items-center justify-center gap-2 shadow-lg transition-all ${
                      addedFeedback
                        ? 'bg-emerald-600 text-white shadow-emerald-500/20'
                        : 'bg-amber-500 hover:bg-amber-400 text-black shadow-amber-500/20 active:scale-98'
                    }`}
                  >
                    <Check className="w-4 h-4" />
                    <span>{addedFeedback ? 'Adicionado com Sucesso!' : 'Adicionar ao Carrinho'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
