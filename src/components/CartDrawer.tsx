import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Send, MessageSquare, ShieldCheck, Truck, CreditCard } from 'lucide-react';
import { CartItem, TradeInDevice } from '../types';
import { TIGER_STORE_CONFIG } from '../data';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, change: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  appliedTradeIn?: TradeInDevice | null;
  onRemoveTradeIn?: () => void;
}

type DeliveryMethod = 'motoboy' | 'pickup' | 'sedex';
type PaymentMethod = 'pix' | 'credit' | 'hybrid';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  appliedTradeIn = null,
  onRemoveTradeIn,
}: CartDrawerProps) {
  // Checkout form details
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('motoboy');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix');
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'form' | 'success'>('cart');

  if (!isOpen) return null;

  // Calculate prices
  const subtotal = cartItems.reduce((acc, item) => {
    const itemPrice = item.product.basePrice + item.selectedStorage.priceOffset;
    return acc + (itemPrice * item.quantity);
  }, 0);

  const tradeInDiscount = appliedTradeIn ? appliedTradeIn.estimatedValue : 0;
  const subtotalAfterTradeIn = Math.max(0, subtotal - tradeInDiscount);

  const pixDiscountAmount = subtotalAfterTradeIn * (TIGER_STORE_CONFIG.pixDiscount / 100);
  const totalPix = subtotalAfterTradeIn - pixDiscountAmount;
  const totalCard = subtotalAfterTradeIn;

  const currentTotal = paymentMethod === 'pix' ? totalPix : totalCard;

  const handleNextStep = () => {
    if (cartItems.length === 0) return;
    setCheckoutStep('form');
  };

  const handleBackStep = () => {
    setCheckoutStep('cart');
  };

  const handleSendOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      alert('Por favor, preencha seu nome e telefone.');
      return;
    }
    if (deliveryMethod !== 'pickup' && !address) {
      alert('Por favor, preencha o endereço de entrega.');
      return;
    }

    // Build perfect WhatsApp Message
    let message = `🐅 *SOLICITAÇÃO DE PEDIDO - TIGER IPHONES* 🐅\n`;
    message += `==================================\n\n`;
    message += `Olá, equipe Tiger iPhones! Acabei de fazer uma simulação de pedido no site e gostaria de concluir minha compra com vocês. Seguem os detalhes:\n\n`;
    
    message += `👤 *DADOS DO CLIENTE*\n`;
    message += `• *Nome:* ${customerName}\n`;
    message += `• *Telefone/WhatsApp:* ${customerPhone}\n\n`;
    
    message += `📦 *ITENS DO PEDIDO*\n`;

    cartItems.forEach((item, index) => {
      const itemPrice = item.product.basePrice + item.selectedStorage.priceOffset;
      const conditionLabel = item.product.condition === 'novo' ? 'Novo Lacrado (Na Caixa)' : 'Seminovo Premium';
      message += `${index + 1}️⃣ *${item.product.name}*\n`;
      message += `   ▫️ *Capacidade:* ${item.selectedStorage.size}\n`;
      message += `   ▫️ *Cor Selecionada:* ${item.selectedColor.name}\n`;
      message += `   ▫️ *Estado:* ${conditionLabel}\n`;
      if (item.product.condition !== 'acessorio') {
        message += `   ▫️ *Bateria:* ${item.product.batteryHealthRange}\n`;
      }
      message += `   ▫️ *Garantia:* ${item.product.warranty}\n`;
      message += `   ▫️ *Quantidade:* ${item.quantity}x\n`;
      message += `   ▫️ *Valor:* R$ ${(itemPrice * item.quantity).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n\n`;
    });

    if (appliedTradeIn) {
      message += `🔄 *APARELHO PARA TROCA (DESCONTO)*\n`;
      message += `• *Modelo:* ${appliedTradeIn.model} (${appliedTradeIn.storage})\n`;
      const tradeInConditionLabel = appliedTradeIn.condition === 'perfect' ? 'Impecável' : appliedTradeIn.condition === 'good' ? 'Bom / Sinais Leves' : 'Com Marcas / Detalhes';
      message += `• *Conservação:* ${tradeInConditionLabel}\n`;
      message += `• *Bateria:* ${appliedTradeIn.batteryAbove85 ? 'Acima de 85% (Saudável)' : 'Abaixo de 85%'}\n`;
      message += `• *Crédito de Troca:* - R$ ${appliedTradeIn.estimatedValue.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n\n`;
    }

    message += `🚚 *ENTREGA / RETIRADA*\n`;
    let deliveryLabel = '';
    if (deliveryMethod === 'motoboy') deliveryLabel = 'Motoboy (Bacabal e Região)';
    else if (deliveryMethod === 'pickup') deliveryLabel = 'Retirada em Mãos (Escritório Bacabal - MA)';
    else deliveryLabel = 'Sedex Correios (Outras Cidades / Estados)';
    
    message += `• *Modalidade:* ${deliveryLabel}\n`;
    if (deliveryMethod !== 'pickup') {
      message += `• *Endereço de Entrega:* ${address}\n`;
    }
    message += `\n`;

    message += `💳 *OPÇÃO DE PAGAMENTO*\n`;
    if (paymentMethod === 'pix') {
      message += `• *Forma:* PIX (Com ${TIGER_STORE_CONFIG.pixDiscount}% de Desconto Especial)\n`;
      message += `• *VALOR FINAL:* *R$ ${totalPix.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}*\n`;
    } else if (paymentMethod === 'credit') {
      message += `• *Forma:* Cartão de Crédito (Sem Juros no cartão)\n`;
      message += `• *VALOR FINAL:* *R$ ${totalCard.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}* (Em até 12x de R$ ${(totalCard / 12).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })})\n`;
    } else {
      message += `• *Forma:* Pagamento Híbrido (Parte PIX / Parte Cartão)\n`;
      message += `• *VALOR FINAL:* *R$ ${totalCard.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}* (A combinar valor do PIX e quantidade de parcelas no cartão)\n`;
    }

    message += `\n==================================\n`;
    message += `💬 *Por favor, confirmem se têm esses itens em estoque para que eu possa finalizar! Obrigado!*`;

    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${TIGER_STORE_CONFIG.phone}&text=${encodedText}`;

    // Open WhatsApp link in new tab safely
    window.open(whatsappUrl, '_blank');
    setCheckoutStep('success');
  };

  const handleFinishAndClear = () => {
    onClearCart();
    setCheckoutStep('cart');
    setCustomerName('');
    setCustomerPhone('');
    setAddress('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      {/* Slide Container */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10 sm:pl-16">
        <div className="w-screen max-w-md bg-zinc-950 border-l border-zinc-900 text-white flex flex-col justify-between shadow-2xl">
          {/* Header */}
          <div className="p-6 border-b border-zinc-900 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="p-2 bg-amber-500 rounded-xl text-black font-black text-xs">TIGER</span>
              <h2 className="text-xl font-sans font-black tracking-tight">Sua Sacola</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-850 hover:border-zinc-800 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Checkout Steps Body */}
          {checkoutStep === 'cart' && (
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-96 text-center text-zinc-500 space-y-4">
                  <div className="p-4 bg-zinc-900 rounded-full text-zinc-600">
                    <Trash2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-white font-bold text-lg">Sua sacola está vazia</h3>
                  <p className="text-xs max-w-[250px]">
                    Navegue pelo nosso catálogo e escolha seu iPhone ideal novo ou seminovo premium.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-2 px-6 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-sm font-semibold rounded-xl transition-all"
                  >
                    Ver iPhones
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between text-xs text-zinc-400 border-b border-zinc-900 pb-3">
                    <span>{cartItems.length} {cartItems.length === 1 ? 'item adicionado' : 'itens adicionados'}</span>
                    <button
                      onClick={onClearCart}
                      className="text-rose-500 hover:text-rose-400 font-semibold"
                    >
                      Esvaziar Sacola
                    </button>
                  </div>

                  {/* Cart List */}
                  <div className="space-y-3.5">
                    {cartItems.map((item, index) => {
                      const itemPrice = item.product.basePrice + item.selectedStorage.priceOffset;
                      return (
                        <div
                          key={`${item.product.id}-${index}`}
                          className="bg-zinc-900/40 p-4 rounded-2xl border border-zinc-900 flex gap-4"
                        >
                          {/* Mini device preview dot */}
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border border-zinc-800"
                            style={{
                              background: `linear-gradient(135deg, ${item.selectedColor.hex}, #18181b)`,
                            }}
                          >
                            <span className="text-[9px] font-bold text-white uppercase bg-black/60 px-1 py-0.5 rounded">
                              {item.product.model.split(' ')[0]}
                            </span>
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="font-bold text-white text-sm truncate">{item.product.name}</h4>
                                <p className="text-[10px] text-zinc-400 font-mono mt-0.5">
                                  {item.selectedStorage.size} | {item.selectedColor.name}
                                </p>
                              </div>
                              <button
                                onClick={() => onRemoveItem(index)}
                                className="text-zinc-600 hover:text-rose-500 p-1 rounded transition-all"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="flex justify-between items-center mt-3">
                              {/* Quantity adjustment buttons */}
                              <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-lg p-1">
                                <button
                                  onClick={() => onUpdateQuantity(index, -1)}
                                  className="p-1 text-zinc-400 hover:text-white rounded"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="px-2.5 text-xs font-bold font-mono text-white">{item.quantity}</span>
                                <button
                                  onClick={() => onUpdateQuantity(index, 1)}
                                  className="p-1 text-zinc-400 hover:text-white rounded"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>

                              {/* Price */}
                              <div className="text-right">
                                <p className="text-xs font-black text-amber-500 font-mono">
                                  R$ {(itemPrice * item.quantity).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Summary math */}
                  <div className="bg-zinc-900 p-4 rounded-2xl border border-zinc-850 mt-6 space-y-3 text-xs">
                    <h4 className="font-bold text-zinc-200">Resumo do Pedido:</h4>
                    <div className="flex justify-between text-zinc-400">
                      <span>Valor de Tabela:</span>
                      <span className="font-mono">R$ {subtotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                    </div>
                    {appliedTradeIn && (
                      <div className="flex justify-between text-amber-500">
                        <span className="flex items-center gap-1.5">
                          🔄 Troca Usado ({appliedTradeIn.model}):
                          {onRemoveTradeIn && (
                            <button
                              type="button"
                              onClick={onRemoveTradeIn}
                              className="text-[9px] text-rose-500 hover:text-rose-400 font-bold underline"
                              title="Remover desconto de troca"
                            >
                              (remover)
                            </button>
                          )}
                        </span>
                        <span className="font-mono">- R$ {tradeInDiscount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-emerald-500">
                      <span>Desconto PIX ({TIGER_STORE_CONFIG.pixDiscount}%):</span>
                      <span className="font-mono">- R$ {pixDiscountAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="border-t border-zinc-800 pt-2.5 flex justify-between items-baseline">
                      <span className="font-bold text-white">À vista no PIX:</span>
                      <span className="text-xl font-black text-amber-500 font-mono">
                        R$ {totalPix.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="text-[10px] text-zinc-500 text-right">
                      Ou R$ {totalCard.toLocaleString('pt-BR')} em até 12x sem juros de R$ {(totalCard / 12).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {checkoutStep === 'form' && (
            <form onSubmit={handleSendOrder} className="flex-1 overflow-y-auto p-6 space-y-5">
              <h3 className="font-bold text-base text-zinc-200 border-b border-zinc-900 pb-2">
                Dados de Envio e Pagamento
              </h3>

              {/* Name and Phone */}
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-zinc-400 uppercase tracking-wider font-semibold block mb-1">
                    Seu Nome Completo:
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ex: João da Silva"
                    className="w-full bg-zinc-900 border border-zinc-850 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-400 uppercase tracking-wider font-semibold block mb-1">
                    WhatsApp para Contato:
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Ex: (11) 99999-9999"
                    className="w-full bg-zinc-900 border border-zinc-850 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Delivery method */}
              <div className="space-y-2">
                <label className="text-xs text-zinc-400 uppercase tracking-wider font-semibold block">
                  Como quer receber seu iPhone?
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('motoboy')}
                    className={`p-3 rounded-xl border text-center flex flex-col items-center justify-center gap-1 transition-all ${
                      deliveryMethod === 'motoboy'
                        ? 'bg-amber-500/10 border-amber-500 text-amber-500'
                        : 'bg-zinc-900 border-zinc-850 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Truck className="w-4 h-4" />
                    <span className="text-[10px] font-bold">Motoboy</span>
                    <span className="text-[8px] text-zinc-500">Bacabal e Região</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('pickup')}
                    className={`p-3 rounded-xl border text-center flex flex-col items-center justify-center gap-1 transition-all ${
                      deliveryMethod === 'pickup'
                        ? 'bg-amber-500/10 border-amber-500 text-amber-500'
                        : 'bg-zinc-900 border-zinc-850 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span className="text-[10px] font-bold">Retirada</span>
                    <span className="text-[8px] text-zinc-500">Escritório Centro</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('sedex')}
                    className={`p-3 rounded-xl border text-center flex flex-col items-center justify-center gap-1 transition-all ${
                      deliveryMethod === 'sedex'
                        ? 'bg-amber-500/10 border-amber-500 text-amber-500'
                        : 'bg-zinc-900 border-zinc-850 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Truck className="w-4 h-4" />
                    <span className="text-[10px] font-bold">SEDEX</span>
                    <span className="text-[8px] text-zinc-500">Todo Brasil</span>
                  </button>
                </div>
              </div>

              {/* Address */}
              {deliveryMethod !== 'pickup' && (
                <div>
                  <label className="text-xs text-zinc-400 uppercase tracking-wider font-semibold block mb-1">
                    Endereço de Entrega:
                  </label>
                  <textarea
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Rua, Número, Complemento, Bairro, CEP"
                    rows={3}
                    className="w-full bg-zinc-900 border border-zinc-850 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              )}

              {/* Payment Method */}
              <div className="space-y-2">
                <label className="text-xs text-zinc-400 uppercase tracking-wider font-semibold block">
                  Forma de Pagamento Preferida:
                </label>
                <div className="space-y-2">
                  <label
                    className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'pix'
                        ? 'bg-amber-500/10 border-amber-500 text-amber-500'
                        : 'bg-zinc-900 border-zinc-850 text-zinc-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'pix'}
                        onChange={() => setPaymentMethod('pix')}
                        className="accent-amber-500"
                      />
                      <div>
                        <span className="text-xs font-bold block text-white">PIX / Dinheiro (À Vista)</span>
                        <span className="text-[10px] text-zinc-400">Desconto de {TIGER_STORE_CONFIG.pixDiscount}% no valor final</span>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-black">
                      R$ {totalPix.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </label>

                  <label
                    className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'credit'
                        ? 'bg-amber-500/10 border-amber-500 text-amber-500'
                        : 'bg-zinc-900 border-zinc-850 text-zinc-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'credit'}
                        onChange={() => setPaymentMethod('credit')}
                        className="accent-amber-500"
                      />
                      <div>
                        <span className="text-xs font-bold block text-white">Até 12x Sem Juros no Cartão</span>
                        <span className="text-[10px] text-zinc-400">Parcelas de R$ {(totalCard / 12).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                      </div>
                    </div>
                    <CreditCard className="w-4 h-4 text-zinc-400" />
                  </label>

                  <label
                    className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'hybrid'
                        ? 'bg-amber-500/10 border-amber-500 text-amber-500'
                        : 'bg-zinc-900 border-zinc-850 text-zinc-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'hybrid'}
                        onChange={() => setPaymentMethod('hybrid')}
                        className="accent-amber-500"
                      />
                      <div>
                        <span className="text-xs font-bold block text-white">Metade PIX / Metade Cartão</span>
                        <span className="text-[10px] text-zinc-400">Flexibilidade para o seu limite</span>
                      </div>
                    </div>
                    <span className="text-[10px] bg-zinc-950 px-2 py-1 rounded text-zinc-400">Misto</span>
                  </label>
                </div>
              </div>

              {/* Warranty Notice */}
              <div className="bg-zinc-900 p-3 rounded-xl text-[10px] text-zinc-500 leading-relaxed text-center">
                🔒 Seus dados estão seguros. Nós verificamos o estoque de cada iPhone pessoalmente antes de processar o pagamento no balcão ou motoboy.
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleBackStep}
                  className="px-4 py-3 rounded-xl border border-zinc-800 text-zinc-400 hover:text-white"
                >
                  Voltar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-extrabold text-xs tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10 uppercase"
                >
                  <MessageSquare className="w-4 h-4" /> Enviar para WhatsApp
                </button>
              </div>
            </form>
          )}

          {checkoutStep === 'success' && (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-5">
              <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/5">
                <Send className="w-8 h-8 animate-pulse" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">Pedido Enviado com Sucesso!</h3>
                <p className="text-xs text-zinc-400 leading-relaxed max-w-[280px] mx-auto">
                  Você foi redirecionado para o WhatsApp da Tiger iPhones. Nossa equipe irá conferir os aparelhos no estoque e passar as instruções de pagamento.
                </p>
              </div>

              <div className="bg-zinc-900 p-4 rounded-2xl text-[11px] text-zinc-400 border border-zinc-850 max-w-[320px] text-left space-y-2">
                <p className="font-bold text-zinc-200">Próximos passos:</p>
                <p>1. Caso o WhatsApp não abra automaticamente, verifique suas permissões do navegador.</p>
                <p>2. Envie a mensagem pré-formatada para o nosso atendente.</p>
                <p>3. Confirmando os modelos, você recebe o link de faturamento ou agenda o motoboy.</p>
              </div>

              <button
                onClick={handleFinishAndClear}
                className="w-full py-3 rounded-xl bg-amber-500 text-black font-extrabold text-xs tracking-wider transition-all hover:bg-amber-400"
              >
                Concluir e Voltar às Compras
              </button>
            </div>
          )}

          {/* Bottom simple footer bar */}
          {checkoutStep === 'cart' && cartItems.length > 0 && (
            <div className="p-6 border-t border-zinc-900 bg-zinc-950">
              <button
                onClick={handleNextStep}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-500 text-black font-black text-sm tracking-wide flex items-center justify-center gap-2 shadow-xl shadow-amber-500/10 transition-all hover:from-amber-500 hover:to-amber-400 hover:shadow-amber-500/20 active:scale-98"
              >
                <span>Finalizar Pedido (WhatsApp)</span>
                <Send className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
