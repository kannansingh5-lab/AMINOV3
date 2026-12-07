import { useEffect, useState } from 'react';
import { ComparisonArticleView } from './components/ComparisonArticleView';
import { DosageCalculator } from './components/DosageCalculator';
import { FooterAndOfferBar } from './components/FooterAndOfferBar';
import { Header, type ActiveScreen } from './components/Header';
import { ProductReviewView } from './components/ProductReviewView';

function screenFromPath(pathname: string): ActiveScreen {
  if (pathname.startsWith('/review')) return 'review';
  if (pathname.startsWith('/dosage-calculator')) return 'calculator';
  return 'article';
}

function pathFromScreen(screen: ActiveScreen, sectionId?: string): string {
  const base =
    screen === 'review'
      ? '/review'
      : screen === 'calculator'
        ? '/dosage-calculator'
        : '/';
  return sectionId ? `${base}#${sectionId}` : base;
}

const TITLES: Record<ActiveScreen, string> = {
  article: 'Essential Amino Acids vs. Whey Protein After 40 Guide',
  review: 'Advanced Amino Formula™ 2026 Review & Bundle Pricing',
  calculator: 'Daily Protein & EAA Dosage Estimator After 40',
};

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>(() =>
    typeof window !== 'undefined' ? screenFromPath(window.location.pathname) : 'article'
  );
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    document.title = TITLES[activeScreen];
  }, [activeScreen]);

  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash) {
        requestAnimationFrame(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      }
    };
    scrollToHash();

    const onPopState = () => {
      setActiveScreen(screenFromPath(window.location.pathname));
      scrollToHash();
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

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
    const targetUrl = pathFromScreen(screen, sectionId);
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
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
        <nav
          aria-label="Guide sections"
          className="grid grid-cols-3 gap-1 bg-[#eff4ff] p-1 rounded-lg border border-[#c4c6cd]"
        >
          {(
            [
              { id: 'article', href: '/', label: 'Comparison' },
              { id: 'review', href: '/review', label: '2026 Review' },
              { id: 'calculator', href: '/dosage-calculator', label: 'Dosage Tool' },
            ] as const
          ).map((tab) => (
            <a
              key={tab.id}
              href={tab.href}
              aria-current={activeScreen === tab.id ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNavigate(tab.id);
              }}
              className={`py-1.5 px-2 text-xs font-display font-bold text-center rounded-md whitespace-nowrap truncate transition-colors ${
                activeScreen === tab.id
                  ? 'bg-white text-[#0e243a] shadow-sm'
                  : 'text-[#43474d]'
              }`}
            >
              {tab.label}
            </a>
          ))}
        </nav>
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
