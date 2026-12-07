import { useEffect, useState } from 'react';
import { ComparisonArticleView } from './components/ComparisonArticleView';
import { DosageCalculator } from './components/DosageCalculator';
import { FooterAndOfferBar } from './components/FooterAndOfferBar';
import { Header, type ActiveScreen } from './components/Header';
import { ProductReviewView } from './components/ProductReviewView';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('article');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.round((scrollTop / docHeight) * 100)));
      } else {
        setScrollProgress(0);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeScreen]);

  const handleNavigate = (screen: ActiveScreen, sectionId?: string) => {
    setActiveScreen(screen);
    requestAnimationFrame(() => {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0b1c30]">
      <Header activeScreen={activeScreen} onNavigate={handleNavigate} />

      {/* Thin reading progress indicator */}
      <div
        aria-hidden="true"
        className="h-0.5 w-full bg-[#eff4ff] sticky top-16 z-40"
      >
        <div
          className="h-full bg-[#E86F1C] transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile screen switcher for narrow viewports */}
      <div className="md:hidden border-b border-[#c4c6cd] bg-[#F6F8FB] px-4 py-2">
        <div
          role="tablist"
          aria-label="Guide sections"
          className="grid grid-cols-3 gap-1 bg-[#eff4ff] p-1 rounded-lg border border-[#c4c6cd]"
        >
          {(
            [
              { id: 'article', label: 'Comparison' },
              { id: 'review', label: '2026 Review' },
              { id: 'calculator', label: 'Dosage Tool' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeScreen === tab.id}
              onClick={() => handleNavigate(tab.id)}
              className={`py-1.5 px-2 text-xs font-display font-bold rounded-md whitespace-nowrap truncate transition-colors cursor-pointer ${
                activeScreen === tab.id
                  ? 'bg-white text-[#0e243a] shadow-sm'
                  : 'text-[#43474d]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1">
        {activeScreen === 'article' && (
          <ComparisonArticleView onNavigate={handleNavigate} />
        )}
        {activeScreen === 'review' && (
          <ProductReviewView onNavigate={handleNavigate} />
        )}
        {activeScreen === 'calculator' && (
          <DosageCalculator onNavigate={handleNavigate} />
        )}
      </div>

      <FooterAndOfferBar onNavigate={handleNavigate} />
    </div>
  );
}
