import { useState } from 'react';
import { Check, Copy, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_NAME,
  DISPATCH_DESKS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/catalog';

export function ShowroomInquirySection() {
  const [activeDeskId, setActiveDeskId] = useState<string>(DISPATCH_DESKS[0].id);
  const [machineModel, setMachineModel] = useState('');
  const [partNumbers, setPartNumbers] = useState('');
  const [buyerName, setBuyerName] = useState('');
  const [copied, setCopied] = useState(false);

  const activeDesk =
    DISPATCH_DESKS.find((d) => d.id === activeDeskId) ?? DISPATCH_DESKS[0];

  const customMessage = [
    `Hello ${BUSINESS_NAME},`,
    buyerName.trim() ? `My name is ${buyerName.trim()}.` : null,
    `I would like to check availability and pricing for CAT spare parts:`,
    `- Machine Model / Serial: ${machineModel.trim() || 'To be confirmed'}`,
    `- Part Numbers / Items: ${partNumbers.trim() || 'Requesting parts catalog quote'}`,
    `- Inquiry Desk: ${activeDesk.label}`,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = buildWhatsAppUrl(customMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(customMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard restriction
    }
  };

  return (
    <section id="contact" className="bg-[#F7F7F5] py-16 lg:py-24">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-mono text-[#525760]">
                Direct Sales &amp; Parts Counter · WhatsApp Only Ordering
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141619] text-balance">
                Contact {BUSINESS_NAME} directly on WhatsApp.
              </h2>
              <p className="text-base text-[#525760] leading-relaxed max-w-[52ch]">
                Items are not sold via online checkout on this site. Every order is
                confirmed person-to-person with our parts team on WhatsApp to guarantee
                exact CAT fitment, live stock status, and freight coordination.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Anaco Global parts desks"
              className="inline-flex items-center gap-1 p-1 bg-[#ECECE8] rounded-md border border-[#E0E0DA]"
            >
              {DISPATCH_DESKS.map((desk) => {
                const isActive = desk.id === activeDesk.id;
                return (
                  <button
                    key={desk.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveDeskId(desk.id)}
                    className={`min-h-[40px] px-4 py-2 text-xs font-medium rounded transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-[#141619] shadow-xs'
                        : 'text-[#525760] hover:text-[#141619]'
                    }`}
                  >
                    {desk.label}
                  </button>
                );
              })}
            </div>

            <div className="bg-white border border-[#E0E0DA] rounded-lg p-6 sm:p-7 space-y-5">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E0E0DA]">
                <div className="space-y-1">
                  <h3 className="font-display text-xl font-semibold text-[#141619]">
                    {activeDesk.name}
                  </h3>
                  <p className="text-sm text-[#525760] flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-[#15653A] shrink-0" aria-hidden="true" />
                    <span className="font-mono tabular-nums">
                      WhatsApp Hotline: {WHATSAPP_DISPLAY}
                    </span>
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-[#E0E0DA] text-sm">
                <div className="py-3 grid grid-cols-12 gap-3">
                  <dt className="col-span-4 text-xs font-mono text-[#525760]">Coverage</dt>
                  <dd className="col-span-8 text-[#141619]">{activeDesk.coverage}</dd>
                </div>
                <div className="py-3 grid grid-cols-12 gap-3">
                  <dt className="col-span-4 text-xs font-mono text-[#525760]">Desk Hours</dt>
                  <dd className="col-span-8 text-[#141619]">{activeDesk.hours}</dd>
                </div>
                <div className="py-3 grid grid-cols-12 gap-3">
                  <dt className="col-span-4 text-xs font-mono text-[#525760]">Turnaround</dt>
                  <dd className="col-span-8 text-[#141619]">{activeDesk.dispatchWindow}</dd>
                </div>
                <div className="py-3 grid grid-cols-12 gap-3">
                  <dt className="col-span-4 text-xs font-mono text-[#525760]">Process</dt>
                  <dd className="col-span-8 text-[#141619]">{activeDesk.services}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#E0E0DA] rounded-lg p-6 sm:p-8 space-y-5">
            <div className="space-y-1.5 pb-4 border-b border-[#E0E0DA]">
              <h3 className="font-display text-2xl font-semibold text-[#141619]">
                Build a Custom WhatsApp Part Inquiry
              </h3>
              <p className="text-sm text-[#525760]">
                Need multiple CAT part numbers or a part not pictured above? Enter your
                details below to launch WhatsApp with a formatted inquiry.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="wa-buyer-name"
                  className="block text-xs font-medium text-[#141619]"
                >
                  Your Name / Company
                </label>
                <input
                  id="wa-buyer-name"
                  type="text"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="Engr. Tunde Adeyemi"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#F7F7F5] border border-[#E0E0DA] rounded-md text-[#141619] placeholder:text-[#7A808A] focus:bg-white focus:border-[#15653A]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="wa-machine-model"
                  className="block text-xs font-medium text-[#141619]"
                >
                  CAT Model or Serial Prefix
                </label>
                <input
                  id="wa-machine-model"
                  type="text"
                  value={machineModel}
                  onChange={(e) => setMachineModel(e.target.value)}
                  placeholder="e.g. CAT 336D / D6R"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#F7F7F5] border border-[#E0E0DA] rounded-md text-[#141619] placeholder:text-[#7A808A] focus:bg-white focus:border-[#15653A]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="wa-part-numbers"
                className="block text-xs font-medium text-[#141619]"
              >
                CAT Part Numbers or Component Descriptions
              </label>
              <textarea
                id="wa-part-numbers"
                rows={3}
                value={partNumbers}
                onChange={(e) => setPartNumbers(e.target.value)}
                placeholder="e.g. 259-0815 Main Hydraulic Pump (1x), 1U-3352 Bucket Teeth (10x), 1R-1808 Oil Filters (6x)"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F5] border border-[#E0E0DA] rounded-md text-[#141619] placeholder:text-[#7A808A] focus:bg-white focus:border-[#15653A] resize-y"
              />
            </div>

            <div className="bg-[#F7F7F5] border border-[#E0E0DA] rounded-md p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono text-[#525760]">
                  Formatted WhatsApp Message
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#141619] hover:text-[#15653A] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#15653A]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Text</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="text-xs font-mono text-[#141619] whitespace-pre-wrap leading-relaxed">
                {customMessage}
              </pre>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] px-6 py-3 text-sm font-medium text-white bg-[#15653A] hover:bg-[#104E2C] rounded-md transition-colors duration-150 inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Send Inquiry on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
