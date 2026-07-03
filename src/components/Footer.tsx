import React from 'react';
import { Mail, Phone, Instagram, MapPin, ShieldCheck, Clock, Award } from 'lucide-react';
import { TIGER_STORE_CONFIG } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 text-zinc-400 py-12 sm:py-16 text-xs" id="tiger-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Column 1: Store Intro */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="relative w-20 h-20 bg-zinc-950 rounded-2xl overflow-hidden flex items-center justify-center border-2 border-amber-500/40 shadow-xl shadow-amber-500/10">
                <img 
                  src={TIGER_STORE_CONFIG.logoUrl} 
                  alt="Tiger iPhones Logo" 
                  className="w-full h-full object-cover scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-sans font-black text-xl text-white tracking-tight">
                TIGER <span className="text-amber-500">IPHONES</span>
              </span>
            </div>
            <p className="text-zinc-500 leading-relaxed text-[11px]">
              Especialistas em Apple novos e seminovos em Bacabal - MA. Levamos aparelhos de altíssima qualidade até você com segurança, garantia e procedência auditada.
            </p>
            <div className="flex items-center gap-3 text-zinc-300">
              <a
                href={`https://instagram.com/${TIGER_STORE_CONFIG.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-zinc-900 hover:bg-zinc-800 rounded-lg text-amber-500 hover:text-amber-400 transition-all"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${TIGER_STORE_CONFIG.email}`}
                className="p-2 bg-zinc-900 hover:bg-zinc-800 rounded-lg text-amber-500 hover:text-amber-400 transition-all"
                title="E-mail"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Store Policies & Hours */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[10px]">Funcionamento & Suporte</h4>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2 text-zinc-400">
                <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{TIGER_STORE_CONFIG.hours}</span>
              </li>
              <li className="flex items-center gap-2 text-zinc-400">
                <Award className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Garantia Contratual Tiger de 90 a 180 dias</span>
              </li>
              <li className="flex items-center gap-2 text-zinc-400">
                <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Aparelhos Desbloqueados e Homologados</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Location */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[10px]">Endereço Escritório</h4>
            <div className="flex items-start gap-2 text-zinc-400">
              <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span className="leading-relaxed">
                {TIGER_STORE_CONFIG.address}<br />
                <span className="text-[10px] text-zinc-500">(Atendimento presencial mediante agendamento prévio)</span>
              </span>
            </div>
          </div>

          {/* Column 4: Quality Commitment */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[10px]">Compromisso Tiger</h4>
            <p className="text-zinc-500 leading-relaxed text-[11px]">
              Cada iPhone seminovo da nossa vitrine é submetido a testes rigorosos de tela, FaceID/TouchID, câmeras, sensores e bateria. Garantimos saúde de bateria real e aparelhos 100% originais, sem peças paralelas.
            </p>
          </div>
        </div>

        {/* Legal disclosures & copyright */}
        <div className="border-t border-zinc-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-zinc-600">
          <p>© {currentYear} Tiger iPhones. Todos os direitos reservados.</p>
          <p className="max-w-md text-center sm:text-right leading-normal">
            Apple, iPhone, Super Retina, Dynamic Island e Face ID são marcas registradas da Apple Inc. Tiger iPhones é uma revendedora multimarcas independente e não possui vínculo direto de representação oficial da Apple Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
