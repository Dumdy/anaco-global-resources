import { useState } from 'react';
import { Check, Copy, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_NAME,
  DISPATCH_DESKS,
  OFFICE_ADDRESS,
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
    <section id="contact" className="bg-[#F6F6F4] py-16 lg:py-24">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-mono text-[#4E535C]">
                Direct Sales &amp; Parts Counter · WhatsApp Only Ordering
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0E1012] text-balance">
                Contact {BUSINESS_NAME} directly on WhatsApp.
              </h2>
              <p className="text-base text-[#4E535C] leading-relaxed max-w-[52ch]">
                Items are not sold via online checkout on this site. Every order is
                confirmed person-to-person with our parts team on WhatsApp to guarantee
                exact CAT fitment, live stock status, and freight coordination.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Anaco Global parts desks"
              className="inline-flex items-center gap-1 p-1 bg-[#ECECE8] rounded-md border border-[#DEDED8]"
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
                        ? 'bg-[#0E1012] text-[#FFCD11]'
                        : 'text-[#4E535C] hover:text-[#0E1012]'
                    }`}
                  >
                    {desk.label}
                  </button>
                );
              })}
            </div>

            <div className="bg-white border border-[#DEDED8] rounded-lg p-6 sm:p-7 space-y-5">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DEDED8]">
                <div className="space-y-1.5">
                  <h3 className="font-display text-xl font-semibold text-[#0E1012]">
                    {activeDesk.name}
                  </h3>
                  <p className="text-sm text-[#4E535C] flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-[#8A6400] shrink-0" aria-hidden="true" />
                    <span className="font-mono tabular-nums text-[#0E1012] font-medium">
                      WhatsApp Hotline: {WHATSAPP_DISPLAY}
                    </span>
                  </p>
                  <p className="text-sm text-[#4E535C] flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#8A6400] shrink-0" aria-hidden="true" />
                    <span>{OFFICE_ADDRESS}</span>
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-[#DEDED8] text-sm">
                <div className="py-3 grid grid-cols-12 gap-3">
                  <dt className="col-span-4 text-xs font-mono text-[#4E535C]">Office</dt>
                  <dd className="col-span-8 text-[#0E1012]">{OFFICE_ADDRESS}</dd>
                </div>
                <div className="py-3 grid grid-cols-12 gap-3">
                  <dt className="col-span-4 text-xs font-mono text-[#4E535C]">Coverage</dt>
                  <dd className="col-span-8 text-[#0E1012]">{activeDesk.coverage}</dd>
                </div>
                <div className="py-3 grid grid-cols-12 gap-3">
                  <dt className="col-span-4 text-xs font-mono text-[#4E535C]">Desk Hours</dt>
                  <dd className="col-span-8 text-[#0E1012]">{activeDesk.hours}</dd>
                </div>
                <div className="py-3 grid grid-cols-12 gap-3">
                  <dt className="col-span-4 text-xs font-mono text-[#4E535C]">Turnaround</dt>
                  <dd className="col-span-8 text-[#0E1012]">{activeDesk.dispatchWindow}</dd>
                </div>
                <div className="py-3 grid grid-cols-12 gap-3">
                  <dt className="col-span-4 text-xs font-mono text-[#4E535C]">Process</dt>
                  <dd className="col-span-8 text-[#0E1012]">{activeDesk.services}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#DEDED8] rounded-lg p-6 sm:p-8 space-y-5">
            <div className="space-y-1.5 pb-4 border-b border-[#DEDED8]">
              <h3 className="font-display text-2xl font-semibold text-[#0E1012]">
                Build a Custom WhatsApp Part Inquiry
              </h3>
              <p className="text-sm text-[#4E535C]">
                Need multiple CAT part numbers or a part not pictured above? Enter your
                details below to launch WhatsApp with a formatted inquiry.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="wa-buyer-name"
                  className="block text-xs font-medium text-[#0E1012]"
                >
                  Your Name / Company
                </label>
                <input
                  id="wa-buyer-name"
                  type="text"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="Engr. Tunde Adeyemi"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#F6F6F4] border border-[#DEDED8] rounded-md text-[#0E1012] placeholder:text-[#7A808A] focus:bg-white focus:border-[#0E1012]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="wa-machine-model"
                  className="block text-xs font-medium text-[#0E1012]"
                >
                  CAT Model or Serial Prefix
                </label>
                <input
                  id="wa-machine-model"
                  type="text"
                  value={machineModel}
                  onChange={(e) => setMachineModel(e.target.value)}
                  placeholder="e.g. CAT 336D / D6R"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#F6F6F4] border border-[#DEDED8] rounded-md text-[#0E1012] placeholder:text-[#7A808A] focus:bg-white focus:border-[#0E1012]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="wa-part-numbers"
                className="block text-xs font-medium text-[#0E1012]"
              >
                CAT Part Numbers or Component Descriptions
              </label>
              <textarea
                id="wa-part-numbers"
                rows={3}
                value={partNumbers}
                onChange={(e) => setPartNumbers(e.target.value)}
                placeholder="e.g. 259-0815 Main Hydraulic Pump (1x), 1U-3352 Bucket Teeth (10x), 1R-1808 Oil Filters (6x)"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F6F6F4] border border-[#DEDED8] rounded-md text-[#0E1012] placeholder:text-[#7A808A] focus:bg-white focus:border-[#0E1012] resize-y"
              />
            </div>

            <div className="bg-[#F6F6F4] border border-[#DEDED8] rounded-md p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono text-[#4E535C]">
                  Formatted WhatsApp Message
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0E1012] hover:text-[#8A6400] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#8A6400]" aria-hidden="true" />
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
              <pre className="text-xs font-mono text-[#0E1012] whitespace-pre-wrap leading-relaxed">
                {customMessage}
              </pre>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] px-6 py-3 text-sm font-semibold text-[#0E1012] bg-[#FFCD11] hover:bg-[#EAB800] rounded-md transition-colors duration-150 inline-flex items-center justify-center gap-2"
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
