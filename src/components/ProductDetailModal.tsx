import { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Wrench, X } from 'lucide-react';
import {
  BUSINESS_NAME,
  CatSparePart,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  part: CatSparePart | null;
  onClose: () => void;
}

export function ProductDetailModal({ part, onClose }: ProductDetailModalProps) {
  const [selectedOptionId, setSelectedOptionId] = useState<string>('');
  const [machineModel, setMachineModel] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (part) {
      setSelectedOptionId(part.options[0].id);
      setMachineModel('');
      setQuantity('1');
      setCopied(false);
    }
  }, [part]);

  useEffect(() => {
    if (!part) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [part, onClose]);

  if (!part) return null;

  const activeOption =
    part.options.find((opt) => opt.id === selectedOptionId) ?? part.options[0];

  const cleanQty = Math.max(1, Number(quantity) || 1);
  const modelSegment = machineModel.trim()
    ? `Machine Model / Serial: ${machineModel.trim()}`
    : `Compatible Series: ${part.compatibleSeries}`;

  const whatsappMessage = [
    `Hello ${BUSINESS_NAME},`,
    `I would like to inquire about availability and pricing for:`,
    `- Part: ${part.name}`,
    `- Option: ${activeOption.label}`,
    `- CAT Part Number: ${activeOption.partNumber}`,
    `- Quantity: ${cleanQty}`,
    `- ${modelSegment}`,
  ].join('\n');

  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be restricted in some preview frames
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="part-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0E1012]/70 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#F6F6F4] border border-[#DEDED8] rounded-lg w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 z-10 bg-white border-b border-[#DEDED8] px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#4E535C]">
            <img
              src="/assets/aistudio/CAT-logo_a03dae07.png"
              alt="CAT"
              className="h-4 w-auto object-contain shrink-0 mix-blend-multiply"
            />
            <span>{part.category}</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#0E1012] font-medium">
              OEM {activeOption.partNumber}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#8A6400] font-medium">{part.availability}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close part specifications"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[#0E1012] hover:bg-[#ECECE8] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8">
          <div className="lg:col-span-6 space-y-6">
            <div className="aspect-[4/3] rounded-md overflow-hidden border border-[#DEDED8] bg-[#ECECE8]">
              <ResilientImage
                src={part.image}
                alt={part.imageAlt}
                fallbackTitle={part.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="pt-2 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0E1012]">
                <Wrench className="w-4 h-4 text-[#8A6400]" aria-hidden="true" />
                <span>Cross-Referenced CAT Part Numbers</span>
              </div>
              <p className="text-xs text-[#4E535C] leading-relaxed">
                Send any of these OEM numbers to our parts desk on WhatsApp to confirm
                exact serial-prefix compatibility before dispatch.
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#0E1012] pt-1">
                {part.crossReferences.map((ref, idx) => (
                  <span key={ref} className="inline-flex items-center gap-2">
                    <span>{ref}</span>
                    {idx < part.crossReferences.length - 1 && (
                      <span aria-hidden="true" className="text-[#7A808A]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <h3 className="text-xs font-mono text-[#4E535C]">
                Technical Specifications
              </h3>
              <dl className="divide-y divide-[#DEDED8] border-t border-b border-[#DEDED8]">
                {part.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-2.5 grid grid-cols-12 gap-3 text-xs"
                  >
                    <dt className="col-span-5 text-[#4E535C]">{spec.label}</dt>
                    <dd className="col-span-7 font-mono text-[#0E1012] text-right tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div className="space-y-2.5">
                <p className="text-xs font-mono text-[#4E535C]">
                  Fits CAT {part.compatibleSeries}
                </p>
                <h2
                  id="part-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0E1012]"
                >
                  {part.name}
                </h2>
                <p className="text-sm text-[#4E535C] leading-relaxed">{part.summary}</p>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#DEDED8]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#0E1012]">
                    Select Grade / Assembly Option
                  </span>
                  <span className="font-mono text-[#4E535C]">
                    Part # {activeOption.partNumber}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {part.options.map((option) => {
                    const isSelected = option.id === activeOption.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setSelectedOptionId(option.id)}
                        aria-pressed={isSelected}
                        className={`min-h-[46px] px-4 py-2.5 rounded-md border text-left flex items-center justify-between gap-4 transition-colors duration-150 cursor-pointer ${
                          isSelected
                            ? 'bg-white border-[#0E1012] ring-1 ring-[#FFCD11] text-[#0E1012]'
                            : 'bg-[#F6F6F4] border-[#DEDED8] text-[#4E535C] hover:bg-white hover:text-[#0E1012]'
                        }`}
                      >
                        <div>
                          <div className="text-sm font-medium text-[#0E1012]">
                            {option.label}
                          </div>
                          <div className="text-xs text-[#4E535C]">
                            {option.fitmentNote}
                          </div>
                        </div>
                        <span className="font-mono text-xs font-medium text-[#0E1012] shrink-0">
                          {option.partNumber}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="sm:col-span-2 space-y-1.5">
                  <label
                    htmlFor="modal-machine-model"
                    className="block text-xs font-medium text-[#0E1012]"
                  >
                    CAT Machine Model / Serial (Optional)
                  </label>
                  <input
                    id="modal-machine-model"
                    type="text"
                    value={machineModel}
                    onChange={(e) => setMachineModel(e.target.value)}
                    placeholder="e.g. CAT 320D · Serial prefix FAL"
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-[#DEDED8] rounded-md text-[#0E1012] placeholder:text-[#7A808A]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="modal-qty"
                    className="block text-xs font-medium text-[#0E1012]"
                  >
                    Qty Needed
                  </label>
                  <input
                    id="modal-qty"
                    type="number"
                    min={1}
                    max={500}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm font-mono tabular-nums bg-white border border-[#DEDED8] rounded-md text-[#0E1012]"
                  />
                </div>
              </div>

              <div className="bg-white border border-[#DEDED8] rounded-md p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-[#4E535C]">
                    WhatsApp Message Preview
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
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
                  {whatsappMessage}
                </pre>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-6 py-3 text-sm font-semibold text-[#0E1012] bg-[#FFCD11] hover:bg-[#EAB800] rounded-md transition-colors duration-150 inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Contact Seller on WhatsApp</span>
              </a>
              <p className="text-xs text-[#4E535C] text-center">
                Direct WhatsApp Desk ({WHATSAPP_DISPLAY}) — {BUSINESS_NAME} confirms
                stock &amp; pricing directly on WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
