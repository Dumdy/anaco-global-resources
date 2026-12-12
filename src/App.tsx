import { useState } from 'react';
import { CAT_PARTS, CatSparePart } from './data/catalog';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { ShowroomInquirySection } from './components/ShowroomInquirySection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedPart, setSelectedPart] = useState<CatSparePart | null>(null);

  const scrollToCatalog = () => {
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F4] text-[#0E1012]">
      <Header />

      <main className="flex-1">
        <HeroSection onExploreCatalog={scrollToCatalog} />

        <CatalogSection
          parts={CAT_PARTS}
          onSelectPart={(part) => setSelectedPart(part)}
        />

        <CraftsmanshipSection />

        <ShowroomInquirySection />
      </main>

      <Footer />

      <ProductDetailModal
        part={selectedPart}
        onClose={() => setSelectedPart(null)}
      />
    </div>
  );
}
