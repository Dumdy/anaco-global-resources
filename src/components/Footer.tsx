import { BUSINESS_NAME, WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/catalog';

export function Footer() {
  const footerWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_NAME}, I would like to inquire about CAT equipment spare parts.`
  );

  return (
    <footer className="bg-[#141619] text-[#A1A7B3] border-t border-white/10">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-1.5">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-white"
          >
            {BUSINESS_NAME}
          </a>
          <p className="text-xs font-mono text-[#8B929E]">
            CAT Heavy Equipment Spare Parts · Direct WhatsApp Desk ({WHATSAPP_DISPLAY})
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs text-[#C2C7D0]"
        >
          <a href="#catalog" className="hover:text-white transition-colors">
            Parts Catalog
          </a>
          <a href="#fitment" className="hover:text-white transition-colors">
            CAT Models
          </a>
          <a href="#quality" className="hover:text-white transition-colors">
            Sourcing &amp; Quality
          </a>
          <a
            href={footerWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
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
