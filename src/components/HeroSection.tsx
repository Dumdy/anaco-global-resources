import { ArrowDownRight, MessageCircle } from 'lucide-react';
import {
  BUSINESS_NAME,
  HERO_IMAGE,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExploreCatalog: () => void;
}

const PROOF_METRICS = [
  {
    value: '4,800+',
    label: 'CAT OEM & aftermarket part numbers stocked and cross-referenced',
  },
  {
    value: '12+ Series',
    label: 'Excavators, dozers, wheel loaders, graders, and ACERT diesel engines',
  },
  {
    value: '15–30 min',
    label: 'Live stock check and part quotation via our WhatsApp desk',
  },
  {
    value: 'Same-Day',
    label: 'Depot dispatch for stocked hydraulic pumps, filters, and GET',
  },
];

export function HeroSection({ onExploreCatalog }: HeroSectionProps) {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_NAME}, I need help sourcing spare parts for a CAT machine.`
  );

  return (
    <section id="top" className="bg-[#F6F6F4] border-b border-[#DEDED8]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-4">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <img
                  src="/assets/aistudio/CAT-logo_a03dae07.png"
                  alt="CAT"
                  className="h-5 w-auto object-contain shrink-0 mix-blend-multiply"
                />
                <p className="text-xs font-mono tracking-normal text-[#4E535C] flex flex-wrap items-center gap-2">
                  <span className="font-medium text-[#0E1012]">{BUSINESS_NAME}</span>
                  <span aria-hidden="true">·</span>
                  <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                </p>
              </div>

              <h1
                className="font-display font-semibold tracking-tight text-[#0E1012] text-balance leading-[1.06]"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.55rem)' }}
              >
                Genuine and OEM-spec spare parts for CAT machinery.
              </h1>

              <p className="text-base leading-relaxed text-[#4E535C] max-w-[46ch]">
                Browse our core catalog of Caterpillar hydraulic pumps, undercarriage
                chains, ground engaging tools, and diesel engine components. Click any
                part to verify OEM fitment and message our sales desk directly on WhatsApp.
              </p>
            </div>

            <div className="pt-8 lg:pt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-medium text-white bg-[#0E1012] hover:bg-[#23272D] rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Browse CAT Parts</span>
                <ArrowDownRight className="w-4 h-4 shrink-0 text-[#FFCD11]" aria-hidden="true" />
              </button>

              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 text-sm font-semibold text-[#0E1012] bg-[#FFCD11] hover:bg-[#EAB800] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Inquire on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 relative overflow-hidden rounded-lg border border-[#DEDED8] bg-[#ECECE8] min-h-[300px] sm:min-h-[420px] lg:min-h-[490px]">
            <ResilientImage
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              fallbackTitle="Anaco Global CAT Spare Parts Depot"
              className="w-full h-full object-cover object-center lg:h-full"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E1012]/90 via-[#0E1012]/45 to-transparent px-6 pt-14 pb-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/95">
                <span className="font-semibold text-[#FFCD11]">{BUSINESS_NAME}</span>
                <span className="font-mono text-white/85">
                  Hydraulics · Undercarriage · Engine Overhaul · Bucket GET
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 lg:mt-12 pt-8 border-t border-[#DEDED8] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {PROOF_METRICS.map((item) => (
            <div key={item.value} className="space-y-1.5">
              <div className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[#0E1012] tabular-nums">
                {item.value}
              </div>
              <p className="text-sm text-[#4E535C] leading-snug max-w-[28ch]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
