import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import {
  BUSINESS_NAME,
  CLIENT_REVIEWS,
  DEPOT_IMAGE,
  FLEET_GROUPS,
  buildWhatsAppUrl,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';

const SOURCING_STANDARDS = [
  {
    title: '01. Verified OEM Cross-Referencing',
    body: 'Every inquiry is matched against Caterpillar SIS part diagrams using your machine serial prefix so hydraulic splines, bolt patterns, and seal kits fit on the first installation.',
  },
  {
    title: '02. Pre-Dispatch Dimensional & Pressure Checks',
    body: 'Before crating, hydraulic pumps, planetary gears, and undercarriage rollers undergo micrometer tolerance and seal integrity verification at our inspection bench.',
  },
  {
    title: '03. Direct WhatsApp Parts Desk, Zero Checkout Friction',
    body: 'We do not process blind automated orders online. Speak directly with a heavy-equipment parts specialist on WhatsApp to confirm real-time stock, grade options, and waybill dispatch.',
  },
];

export function CraftsmanshipSection() {
  const [selectedGroupId, setSelectedGroupId] = useState<string>(FLEET_GROUPS[0].id);
  const [selectedModel, setSelectedModel] = useState<string>(FLEET_GROUPS[0].models[0]);

  const activeGroup =
    FLEET_GROUPS.find((group) => group.id === selectedGroupId) ?? FLEET_GROUPS[0];

  const handleGroupSelect = (groupId: string) => {
    const found = FLEET_GROUPS.find((g) => g.id === groupId);
    if (found) {
      setSelectedGroupId(found.id);
      setSelectedModel(found.models[0]);
    }
  };

  const fitmentWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_NAME}, I am inquiring about spare parts availability for CAT ${activeGroup.name} (${selectedModel}).`
  );

  return (
    <section
      id="quality"
      className="bg-[#0E1012] text-[#F6F6F4] py-16 lg:py-24 border-b border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-16 lg:space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div className="space-y-4">
              <p className="text-xs font-mono tracking-wide text-[#FFCD11]">
                Sourcing &amp; Inspection · {BUSINESS_NAME}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance leading-tight">
                Verified CAT part fitment before anything leaves the rack.
              </h2>
              <p className="text-base text-[#C2C7D0] leading-relaxed max-w-[54ch] tracking-[0.01em]">
                Wrong seals or mismatched spline shafts keep a machine parked for days.
                Our parts desk verifies every OEM reference against your machine serial
                number before quoting.
              </p>
            </div>

            <div className="divide-y divide-white/12 border-t border-b border-white/12">
              {SOURCING_STANDARDS.map((item) => (
                <div key={item.title} className="py-6 space-y-2">
                  <h3 className="font-display text-lg font-semibold text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#B8BEC9] leading-relaxed tracking-[0.01em]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] rounded-lg overflow-hidden border border-white/12 bg-[#171A1E]">
              <ResilientImage
                src={DEPOT_IMAGE.src}
                alt={DEPOT_IMAGE.alt}
                fallbackTitle="Heavy Equipment Parts Inspection Bench"
                className="w-full h-full object-cover object-center lg:h-full"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E1012]/90 via-[#0E1012]/40 to-transparent px-6 pt-12 pb-5">
                <p className="text-xs font-mono text-[#FFCD11]">
                  Final Drive &amp; Hydraulic Inspection Bench · Precision Fitment Checks
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {CLIENT_REVIEWS.map((review) => (
                <figure
                  key={review.id}
                  className="bg-[#171A1E] border border-white/12 rounded-lg p-5 flex flex-col justify-between gap-4"
                >
                  <blockquote className="text-sm text-[#D6DAE2] leading-relaxed tracking-[0.01em]">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <figcaption className="pt-3 border-t border-white/10 space-y-1">
                    <div className="text-xs font-semibold text-white">
                      {review.author}
                    </div>
                    <div className="text-xs text-[#A1A7B3]">
                      {review.role} · {review.organization}
                    </div>
                    <div className="text-xs font-mono text-[#FFCD11] pt-1 tabular-nums">
                      {review.metric}
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>

        <div
          id="fitment"
          className="pt-12 lg:pt-16 border-t border-white/12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-mono tracking-wide text-[#FFCD11]">
              Supported CAT Fleet · Model Lookup
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white text-balance">
              Check stocked assemblies for your Caterpillar machine class.
            </h3>
            <p className="text-sm text-[#B8BEC9] leading-relaxed tracking-[0.01em]">
              Select your machine class and model below to review fast-moving depot
              assemblies and launch a pre-addressed WhatsApp inquiry to our desk.
            </p>

            <div className="pt-2 space-y-4">
              <div className="space-y-2">
                <span className="block text-xs font-mono text-[#A1A7B3]">
                  1. Equipment Class
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {FLEET_GROUPS.map((group) => {
                    const isSelected = group.id === activeGroup.id;
                    return (
                      <button
                        key={group.id}
                        type="button"
                        onClick={() => handleGroupSelect(group.id)}
                        aria-pressed={isSelected}
                        className={`min-h-[42px] px-3 py-2 text-xs font-semibold rounded-md border text-left transition-colors duration-150 cursor-pointer truncate ${
                          isSelected
                            ? 'bg-[#FFCD11] border-[#FFCD11] text-[#0E1012]'
                            : 'bg-[#171A1E] border-white/12 text-[#C2C7D0] hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {group.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-mono text-[#A1A7B3]">
                  2. Select Machine Series
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeGroup.models.map((model) => {
                    const isSelected = selectedModel === model;
                    return (
                      <button
                        key={model}
                        type="button"
                        onClick={() => setSelectedModel(model)}
                        aria-pressed={isSelected}
                        className={`min-h-[36px] px-3 py-1.5 text-xs font-mono rounded border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-white text-[#0E1012] border-white font-medium'
                            : 'bg-[#171A1E] text-[#C2C7D0] border-white/12 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {model}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#171A1E] border border-white/12 rounded-lg p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-white/10">
              <div>
                <div className="font-display text-lg font-semibold text-white">
                  CAT {selectedModel} — {activeGroup.name}
                </div>
                <div className="text-xs font-mono text-[#A1A7B3]">
                  {activeGroup.typicalLeadTime}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-mono text-[#FFCD11]">
                Fast-Moving Assemblies Stocked for {selectedModel}
              </div>
              <ul className="divide-y divide-white/10 border-t border-b border-white/10 text-sm text-[#E4E7EC]">
                {activeGroup.stockedAssemblies.map((assembly) => (
                  <li
                    key={assembly}
                    className="py-3 flex items-center justify-between gap-4"
                  >
                    <span>{assembly}</span>
                    <span className="text-xs font-mono text-[#A1A7B3] shrink-0">
                      Available
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#A1A7B3] max-w-[42ch]">
                Need another part for your {selectedModel}? Message our desk directly with
                your serial prefix.
              </p>

              <a
                href={fitmentWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-semibold text-[#0E1012] bg-[#FFCD11] hover:bg-[#EAB800] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ask on WhatsApp ({selectedModel})</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
