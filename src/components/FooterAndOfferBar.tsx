import { useState } from 'react';
import { X } from 'lucide-react';
import { OFFICIAL_OFFER_URL } from '../data/articleData';
import type { ActiveScreen } from './Header';

interface FooterAndOfferBarProps {
  onNavigate: (screen: ActiveScreen, sectionId?: string) => void;
}

export function FooterAndOfferBar({ onNavigate }: FooterAndOfferBarProps) {
  const [offerDismissed, setOfferDismissed] = useState(false);

  return (
    <>
      <footer
        className={`bg-[#0e243a] text-white mt-12 py-10 ${
          offerDismissed ? 'pb-12' : 'pb-24 sm:pb-20'
        }`}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/15">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('article');
              }}
              className="font-display text-sm font-bold text-white hover:text-[#d1e4ff] transition-colors"
            >
              VitalPulse Health Reviews
            </a>
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[#d1e4ff]"
            >
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('article');
                }}
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                EAA vs. Whey Guide
              </a>
              <a
                href="/review"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('review');
                }}
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                2026 Product Review
              </a>
              <a
                href="/dosage-calculator"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('calculator');
                }}
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                Dosage Estimator
              </a>
              <a
                href="/#comparison-table"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('article', 'comparison-table');
                }}
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                Comparison Table
              </a>
            </nav>
          </div>

          <p className="text-[14px] leading-[21px] text-[#eaf1ff]">
            <strong className="font-semibold text-white">
              Editorial &amp; Commercial Disclosure:
            </strong>{' '}
            This guide is independently researched for educational purposes. We may earn a
            commission if you purchase through links on this page, at no additional cost to
            you. Always consult a qualified healthcare provider before starting any new
            supplement regimen.
          </p>

          <p className="text-[14px] leading-[21px] text-[#eaf1ff]">
            <strong className="font-semibold text-white">FDA Health Disclaimer:</strong>{' '}
            The statements made regarding these products have not been evaluated by the Food
            and Drug Administration. The efficacy of these products has not been confirmed by
            FDA-approved research. These products are not intended to diagnose, treat, cure,
            or prevent any disease. All information presented here is not meant as a
            substitute for or alternative to information from healthcare practitioners.
          </p>

          <p className="font-display text-[12px] font-semibold tracking-wide text-[#b3c8e5]">
            © 2026 VitalPulse Health Reviews. All rights reserved.
          </p>
        </div>
      </footer>

      {!offerDismissed && (
        <div
          role="region"
          aria-label="Official bundle offer"
          className="fixed bottom-0 left-0 right-0 z-50 bg-[#0F2942] border-t border-white/10 shadow-lg"
        >
          <div className="max-w-[820px] mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
            <p className="text-white text-xs sm:text-sm font-medium truncate">
              Advanced Amino Formula™ — Save Up to $70.20 + 90-Day Money-Back Guarantee
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={OFFICIAL_OFFER_URL}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="bg-[#E86F1C] hover:bg-[#d15f12] text-white font-semibold text-xs sm:text-sm px-3.5 sm:px-5 py-2 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Check Official Discount →
              </a>
              <button
                type="button"
                aria-label="Dismiss offer bar"
                onClick={() => setOfferDismissed(true)}
                className="p-1.5 text-[#b3c8e5] hover:text-white rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
