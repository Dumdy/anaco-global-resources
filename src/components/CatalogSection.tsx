import { useMemo, useState } from 'react';
import { MessageCircle, Search } from 'lucide-react';
import {
  BUSINESS_NAME,
  CatSparePart,
  PartCategory,
  buildWhatsAppUrl,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface CatalogSectionProps {
  parts: CatSparePart[];
  onSelectPart: (part: CatSparePart) => void;
}

type CategoryFilter = 'All Parts' | PartCategory;

const FILTER_OPTIONS: CategoryFilter[] = [
  'All Parts',
  'Hydraulics',
  'Undercarriage',
  'Ground Engaging',
  'Engine & Filtration',
];

export function CatalogSection({ parts, onSelectPart }: CatalogSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All Parts');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleParts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return parts.filter((part) => {
      const matchesCategory =
        activeFilter === 'All Parts' || part.category === activeFilter;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        part.name.toLowerCase().includes(query) ||
        part.oemNumber.toLowerCase().includes(query) ||
        part.compatibleSeries.toLowerCase().includes(query) ||
        part.crossReferences.some((ref) => ref.toLowerCase().includes(query))
      );
    });
  }, [parts, activeFilter, searchQuery]);

  return (
    <section id="catalog" className="bg-[#F6F6F4] py-16 lg:py-24 border-b border-[#DEDED8]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-8 border-b border-[#DEDED8]">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs font-mono text-[#4E535C]">
              CAT Parts Inventory · Direct WhatsApp Quotation
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0E1012] text-balance">
              Click any spare part to verify fitment and contact our desk.
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
            <div
              role="group"
              aria-label="Filter spare parts by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ECECE8] rounded-md border border-[#DEDED8]"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setActiveFilter(option)}
                    aria-pressed={isActive}
                    className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#0E1012] text-[#FFCD11]'
                        : 'text-[#4E535C] hover:text-[#0E1012]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <label className="relative flex items-center min-w-[230px]">
              <Search
                className="w-4 h-4 text-[#4E535C] absolute left-3 pointer-events-none"
                aria-hidden="true"
              />
              <span className="sr-only">Search by CAT part number or model</span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search part # or model (e.g. 320D)"
                className="w-full min-h-[42px] pl-9 pr-3 py-2 text-xs bg-white border border-[#DEDED8] rounded-md text-[#0E1012] placeholder:text-[#7A808A]"
              />
            </label>
          </div>
        </div>

        {visibleParts.length === 0 ? (
          <div className="mt-10 bg-white border border-[#DEDED8] rounded-lg p-10 text-center space-y-4">
            <p className="font-display text-xl font-semibold text-[#0E1012]">
              No listed catalog assembly matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <p className="text-sm text-[#4E535C] max-w-lg mx-auto">
              We stock over 4,800 CAT OEM references off-catalog. Send your part number
              or machine serial directly to our parts desk on WhatsApp.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${BUSINESS_NAME}, I am looking for CAT part/model: ${searchQuery || 'custom inquiry'}. Please check availability.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 text-xs font-semibold text-[#0E1012] bg-[#FFCD11] hover:bg-[#EAB800] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Ask Seller on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter('All Parts');
                  setSearchQuery('');
                }}
                className="min-h-[42px] px-4 py-2 text-xs font-medium text-[#0E1012] bg-[#F6F6F4] hover:bg-[#ECECE8] border border-[#DEDED8] rounded-md cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          </div>
        ) : (
          <div
            className={`mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-7 ${
              visibleParts.length <= 2 ? 'lg:grid-cols-2 max-w-4xl' : 'lg:grid-cols-4'
            }`}
          >
            {visibleParts.map((part) => {
              const directWhatsAppUrl = buildWhatsAppUrl(
                `Hello ${BUSINESS_NAME}, I would like a quote and availability for ${part.name} (OEM Ref: ${part.oemNumber}) for CAT ${part.compatibleSeries}.`
              );

              return (
                <article
                  key={part.id}
                  className="group bg-white border border-[#DEDED8] rounded-lg overflow-hidden flex flex-col transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:border-[#0E1012]"
                >
                  <button
                    type="button"
                    onClick={() => onSelectPart(part)}
                    aria-label={`Inspect ${part.name} specifications and contact seller`}
                    className="block w-full aspect-[4/3] bg-[#ECECE8] overflow-hidden cursor-pointer text-left"
                  >
                    <ResilientImage
                      src={part.image}
                      alt={part.imageAlt}
                      fallbackTitle={part.name}
                      className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#4E535C] font-mono">
                        <span>{part.category}</span>
                        <span className="text-[#0E1012] font-medium">
                          OEM {part.oemNumber}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectPart(part)}
                        className="text-left font-display text-base font-semibold text-[#0E1012] hover:text-[#8A6400] transition-colors leading-snug cursor-pointer"
                      >
                        {part.name}
                      </button>

                      <p className="text-xs text-[#4E535C] leading-relaxed">
                        {part.compatibleSeries}
                      </p>

                      <div className="pt-1 flex flex-wrap items-center gap-2 text-xs text-[#4E535C] tabular-nums">
                        <span>{part.weightKg.toFixed(1)} kg</span>
                        <span aria-hidden="true">·</span>
                        <span>{part.gradeLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#8A6400] font-medium">
                          {part.availability}
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#DEDED8] flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSelectPart(part)}
                        className="flex-1 min-h-[40px] px-3 py-2 text-xs font-medium text-[#0E1012] bg-[#F6F6F4] hover:bg-[#ECECE8] border border-[#DEDED8] rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap"
                      >
                        Specs &amp; Fitment
                      </button>

                      <a
                        href={directWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-h-[40px] px-3 py-2 text-xs font-semibold text-[#0E1012] bg-[#FFCD11] hover:bg-[#EAB800] rounded-md transition-colors duration-150 inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
