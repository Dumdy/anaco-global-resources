import { BUSINESS_NAME, WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/catalog';

export function Footer() {
  const footerWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_NAME}, I would like to inquire about CAT equipment spare parts.`
  );

  return (
    <footer className="bg-[#0E1012] text-[#A1A7B3] border-t-2 border-[#FFCD11]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center bg-white px-2 py-1 rounded-xs">
              <img
                src="/assets/aistudio/CAT-logo_a03dae07.png"
                alt="CAT"
                className="h-4 w-auto object-contain shrink-0"
              />
            </span>
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-white"
            >
              {BUSINESS_NAME}
            </a>
          </div>
          <p className="text-xs font-mono text-[#A1A7B3]">
            CAT Heavy Equipment Spare Parts · Direct WhatsApp Desk ({WHATSAPP_DISPLAY})
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs text-[#D6DAE2]"
        >
          <a href="#catalog" className="hover:text-[#FFCD11] transition-colors">
            Parts Catalog
          </a>
          <a href="#fitment" className="hover:text-[#FFCD11] transition-colors">
            CAT Models
          </a>
          <a href="#quality" className="hover:text-[#FFCD11] transition-colors">
            Sourcing &amp; Quality
          </a>
          <a
            href={footerWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#FFCD11] font-medium hover:underline underline-offset-4"
          >
            WhatsApp Seller
          </a>
        </nav>

        <p className="text-xs font-mono text-[#8B929E]">
          © {new Date().getFullYear()} {BUSINESS_NAME}
        </p>
      </div>
    </footer>
  );
}
