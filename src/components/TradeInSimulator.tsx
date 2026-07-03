import React, { useState } from 'react';
import { X, Calculator, ShieldAlert, BadgeCheck, Smartphone, Check, Sparkles, MessageCircle } from 'lucide-react';
import { TRADE_IN_MODELS, STORAGE_OPTIONS_LIST } from '../data';
import { TradeInDevice } from '../types';

interface TradeInSimulatorProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyCredit: (device: TradeInDevice) => void;
  appliedDevice: TradeInDevice | null;
  onRemoveAppliedCredit: () => void;
}

export default function TradeInSimulator({
  isOpen,
  onClose,
  onApplyCredit,
  appliedDevice,
  onRemoveAppliedCredit,
}: TradeInSimulatorProps) {
  const [selectedModel, setSelectedModel] = useState(TRADE_IN_MODELS[10].name); // Default to iPhone 13
  const [selectedStorage, setSelectedStorage] = useState('128GB');
  const [condition, setCondition] = useState<'perfect' | 'good' | 'scratched'>('good');
  const [batteryAbove85, setBatteryAbove85] = useState(true);
  const [evaluationResult, setEvaluationResult] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleCalculate = () => {
    const baseModel = TRADE_IN_MODELS.find((m) => m.name === selectedModel);
    if (!baseModel) return;

    let finalValue = baseModel.baseValue;

    // Adjust for storage
    if (selectedStorage === '64GB') finalValue -= 150;
    else if (selectedStorage === '256GB') finalValue += 200;
    else if (selectedStorage === '512GB') finalValue += 500;
    else if (selectedStorage === '1TB') finalValue += 900;

    // Adjust for condition
    if (condition === 'perfect') {
      finalValue += 150; // Premium bonus
    } else if (condition === 'scratched') {
      finalValue -= 400; // Deduct for scratches
    }

    // Adjust for battery
    if (!batteryAbove85) {
      finalValue -= 250; // Battery replacement cost
    }

    // Ensure it doesn't drop below a minimum valuation floor
    const absoluteFloor = 300;
    setEvaluationResult(Math.max(finalValue, absoluteFloor));
  };

  const handleApply = () => {
    if (!evaluationResult) return;
    onApplyCredit({
      model: selectedModel,
      storage: selectedStorage,
      condition,
      batteryAbove85,
      estimatedValue: evaluationResult,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity" onClick={onClose} />

      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-6">
        <div
          className="relative transform overflow-hidden rounded-[2.5rem] bg-zinc-950 text-left shadow-2xl border border-zinc-900 transition-all w-full max-w-xl p-6 sm:p-8"
          id="trade-in-modal"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-700 transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Heading */}
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2.5 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-500">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-sans font-black text-white tracking-tight">
                Simulador de Troca
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Use seu iPhone atual como parte do pagamento!
              </p>
            </div>
          </div>

          {appliedDevice ? (
            /* Already Applied Voucher state */
            <div className="space-y-6 text-center py-6">
              <div className="bg-amber-500/5 rounded-3xl p-6 border border-amber-500/15 max-w-md mx-auto space-y-4">
                <div className="w-12 h-12 bg-amber-500 text-black rounded-full flex items-center justify-center mx-auto shadow-lg font-black">
                  ✓
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-300">Crédito Ativo Aplicado!</h4>
                  <p className="text-2xl font-black text-amber-500 font-mono mt-1">
                    - R$ {appliedDevice.estimatedValue.toLocaleString('pt-BR')}
                  </p>
                  <p className="text-[11px] text-zinc-400 mt-2">
                    Referente ao seu <strong className="text-zinc-200">{appliedDevice.model} ({appliedDevice.storage})</strong>
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    onClick={onRemoveAppliedCredit}
                    className="text-xs text-rose-500 hover:text-rose-400 font-semibold underline"
                  >
                    Remover desconto de troca
                  </button>
                </div>
              </div>

              <div className="flex justify-center gap-3">
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-zinc-900 text-zinc-200 hover:text-white font-bold rounded-xl border border-zinc-800 hover:border-zinc-750 transition-all text-xs"
                >
                  Continuar Comprando
                </button>
              </div>
            </div>
          ) : (
            /* Simulator Form */
            <div className="space-y-5">
              {/* Step 1: Model Choice */}
              <div>
                <label className="text-xs text-zinc-400 uppercase tracking-wider font-bold block mb-2">
                  1. Qual é o seu modelo atual?
                </label>
                <div className="relative">
                  <select
                    value={selectedModel}
                    onChange={(e) => { setSelectedModel(e.target.value); setEvaluationResult(null); }}
                    className="w-full bg-zinc-900 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 appearance-none cursor-pointer"
                  >
                    {TRADE_IN_MODELS.map((m) => (
                      <option key={m.name} value={m.name}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-zinc-500">
                    ▼
                  </div>
                </div>
              </div>

              {/* Step 2: Storage and Battery */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-zinc-400 uppercase tracking-wider font-bold block mb-2">
                    2. Capacidade de Armazenamento:
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {STORAGE_OPTIONS_LIST.slice(0, 4).map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => { setSelectedStorage(size); setEvaluationResult(null); }}
                        className={`flex-1 py-2 rounded-xl text-xs font-mono font-bold transition-all border ${
                          selectedStorage === size
                            ? 'bg-amber-500 text-black border-amber-500'
                            : 'bg-zinc-900 text-zinc-400 border-zinc-850 hover:text-white'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs text-zinc-400 uppercase tracking-wider font-bold block mb-2">
                    3. Saúde da Bateria:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => { setBatteryAbove85(true); setEvaluationResult(null); }}
                      className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                        batteryAbove85
                          ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500'
                          : 'bg-zinc-900 border-zinc-850 text-zinc-400'
                      }`}
                    >
                      Acima de 85%
                    </button>
                    <button
                      type="button"
                      onClick={() => { setBatteryAbove85(false); setEvaluationResult(null); }}
                      className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                        !batteryAbove85
                          ? 'bg-amber-500/10 border-amber-500 text-amber-500'
                          : 'bg-zinc-900 border-zinc-850 text-zinc-400'
                      }`}
                    >
                      Abaixo de 85%
                    </button>
                  </div>
                </div>
              </div>

              {/* Step 3: Device Visual Condition */}
              <div>
                <label className="text-xs text-zinc-400 uppercase tracking-wider font-bold block mb-2">
                  4. Conservação Estética:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => { setCondition('perfect'); setEvaluationResult(null); }}
                    className={`p-3 rounded-xl border text-center flex flex-col items-center gap-1 transition-all ${
                      condition === 'perfect'
                        ? 'bg-amber-500/10 border-amber-500 text-amber-500 font-bold'
                        : 'bg-zinc-900 border-zinc-850 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span className="text-[10px] uppercase tracking-wider">Impecável</span>
                    <span className="text-[8px] text-zinc-500">Sem riscos ou marcas</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => { setCondition('good'); setEvaluationResult(null); }}
                    className={`p-3 rounded-xl border text-center flex flex-col items-center gap-1 transition-all ${
                      condition === 'good'
                        ? 'bg-amber-500/10 border-amber-500 text-amber-500 font-bold'
                        : 'bg-zinc-900 border-zinc-850 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span className="text-[10px] uppercase tracking-wider">Bom</span>
                    <span className="text-[8px] text-zinc-500">Pouquíssimos riscos</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => { setCondition('scratched'); setEvaluationResult(null); }}
                    className={`p-3 rounded-xl border text-center flex flex-col items-center gap-1 transition-all ${
                      condition === 'scratched'
                        ? 'bg-amber-500/10 border-amber-500 text-amber-500 font-bold'
                        : 'bg-zinc-900 border-zinc-850 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span className="text-[10px] uppercase tracking-wider">Com Marcas</span>
                    <span className="text-[8px] text-zinc-500">Riscos visíveis</span>
                  </button>
                </div>
              </div>

              {/* Action buttons and Result panel */}
              <div className="pt-4 border-t border-zinc-900">
                {evaluationResult !== null ? (
                  <div className="bg-gradient-to-r from-amber-500/5 to-amber-500/10 border border-amber-500/20 rounded-3xl p-5 text-center space-y-4 mb-4">
                    <div>
                      <span className="text-xs text-zinc-400 font-medium">Avaliação Estimada do seu Usado:</span>
                      <p className="text-3xl font-black text-amber-500 font-mono tracking-tight mt-1">
                        R$ {evaluationResult.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </p>
                      <p className="text-[10px] text-zinc-500 mt-1 max-w-[280px] mx-auto leading-normal">
                        *Valor estimado sujeito a testes presenciais no balcão de atendimento (tela, câmeras, biometria e peças originais).
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setEvaluationResult(null)}
                        className="px-4 py-3 rounded-xl border border-zinc-800 text-zinc-400 hover:text-white text-xs"
                      >
                        Recalcular
                      </button>
                      <button
                        onClick={handleApply}
                        className="flex-1 py-3 bg-gradient-to-r from-amber-600 to-amber-500 text-black font-extrabold text-xs tracking-wider rounded-xl hover:shadow-lg hover:shadow-amber-500/10 transition-all flex items-center justify-center gap-1"
                      >
                        <Check className="w-4 h-4" /> Aplicar como Crédito no Carrinho
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={handleCalculate}
                    className="w-full py-4 rounded-xl bg-amber-500 text-black font-black text-sm tracking-wide flex items-center justify-center gap-2 shadow-xl shadow-amber-500/10 transition-all hover:bg-amber-400"
                  >
                    <Sparkles className="w-4 h-4" /> Calcular Crédito do Usado
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
