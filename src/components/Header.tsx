import { ArrowLeft } from 'lucide-react';
import { OFFICIAL_OFFER_URL } from '../data/articleData';

export type ActiveScreen = 'article' | 'review' | 'calculator';

interface HeaderProps {
  activeScreen: ActiveScreen;
  onNavigate: (screen: ActiveScreen, sectionId?: string) => void;
}

export function Header({ activeScreen, onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-[#0e243a] text-white shadow-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line wordmark / contextual back link matching Stitch */}
        <button
          type="button"
          onClick={() => onNavigate(activeScreen === 'article' ? 'review' : 'article')}
          className="inline-flex items-center gap-1.5 font-display text-[14px] font-bold text-[#eaf1ff] hover:text-[#d1e4ff] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d1e4ff] rounded"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            {activeScreen === 'article'
              ? 'Advanced Amino Formula™ Review'
              : 'EAA vs. Whey Guide'}
          </span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-[14px] font-medium text-[#d1e4ff]"
        >
          <button
            type="button"
            onClick={() => onNavigate('article', 'comparison-table')}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d1e4ff] rounded ${
              activeScreen === 'article' ? 'text-white underline underline-offset-4' : ''
            }`}
          >
            Comparison
          </button>
          <button
            type="button"
            onClick={() => onNavigate('review')}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d1e4ff] rounded ${
              activeScreen === 'review' ? 'text-white underline underline-offset-4' : ''
            }`}
          >
            2026 Review
          </button>
          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d1e4ff] rounded ${
              activeScreen === 'calculator' ? 'text-white underline underline-offset-4' : ''
            }`}
          >
            Dosage Tool
          </button>
          <button
            type="button"
            onClick={() => onNavigate('review', 'bundle-pricing')}
            className="whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d1e4ff] rounded"
          >
            Bundle Pricing
          </button>
        </nav>

        {/* Zone 3: Primary CTA matching Stitch */}
        <div className="shrink-0">
          <a
            href={OFFICIAL_OFFER_URL}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#d07100] hover:bg-[#E86F1C] text-white font-display text-[13px] sm:text-[14px] font-bold transition-colors duration-200 whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            See Pricing &amp; Bundle Offer
          </a>
        </div>
      </div>
    </header>
  );
}
