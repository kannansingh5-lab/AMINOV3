import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
  Calculator,
} from 'lucide-react';
import {
  BUNDLE_TIERS,
  EIGHT_ESSENTIAL_AMINO_ACIDS,
  NITROGEN_BENCHMARKS,
  OFFICIAL_OFFER_URL,
  REVIEW_FAQS,
  STITCH_IMAGES,
} from '../data/articleData';
import { ResilientImage } from './ResilientImage';
import type { ActiveScreen } from './Header';

interface ProductReviewViewProps {
  onNavigate: (screen: ActiveScreen, sectionId?: string) => void;
}

type AminoFilter = 'all' | 'BCAA' | 'Essential';

export function ProductReviewView({ onNavigate }: ProductReviewViewProps) {
  const [aminoFilter, setAminoFilter] = useState<AminoFilter>('all');
  const [selectedBundleId, setSelectedBundleId] = useState<string>('six-bottles');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const filteredAminos = EIGHT_ESSENTIAL_AMINO_ACIDS.filter((item) =>
    aminoFilter === 'all' ? true : item.category === aminoFilter
  );

  const selectedBundle =
    BUNDLE_TIERS.find((b) => b.id === selectedBundleId) || BUNDLE_TIERS[2];

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Return link to EAA vs. Whey Comparison */}
      <div className="mb-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('article');
          }}
          className="inline-flex items-center gap-1.5 text-[14px] font-display font-semibold text-[#4c6079] hover:text-[#0e243a] transition-colors"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Back to EAA vs. Whey Protein Comparison Guide</span>
        </a>
      </div>

      <aside className="bg-[#eff4ff] border border-[#c4c6cd] rounded-lg p-4 sm:p-5 mb-8">
        <p className="text-[14px] leading-[21px] text-[#43474d]">
          <strong className="font-semibold text-[#0b1c30]">
            Independent 2026 Review:
          </strong>{' '}
          An ingredient-level evaluation of Advanced Amino Formula™ for adults over 40
          seeking lean muscle support without dairy bloat.
        </p>
      </aside>

      {/* Product Hero Split */}
      <section className="bg-[#F6F8FB] border border-[#c4c6cd] rounded-xl p-6 sm:p-8 mb-10 shadow-sm">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-44 md:w-52 shrink-0">
            <ResilientImage
              hotlinkSrc={STITCH_IMAGES.bottle.hotlink}
              localFallbackSrc={STITCH_IMAGES.bottle.local}
              alt={STITCH_IMAGES.bottle.alt}
              className="w-full h-auto rounded-lg shadow-sm bg-white object-contain"
              fallbackLabel="Advanced Amino Formula 150 Tablets"
            />
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 text-[13px] font-display font-semibold text-[#43474d] mb-3">
              <span>2026 Formula Audit</span>
              <span aria-hidden="true">·</span>
              <span>150 Tablets (30 Servings)</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#006e2d]">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Vegan &amp; Dairy-Free</span>
              </span>
            </div>

            <h1 className="font-display text-[28px] leading-[36px] md:text-[34px] md:leading-[42px] font-extrabold tracking-[-0.02em] text-[#0e243a] mb-4 text-balance">
              Advanced Amino Formula™ 2026 Clinical &amp; Value Review
            </h1>

            <p className="text-[16px] leading-[26px] text-[#43474d] mb-5">
              Formulated to match the human body’s exact essential amino acid ratio,
              delivering 99% Net Nitrogen Utilization in ~23 minutes with only ~4–15
              calories per 5-tablet serving.
            </p>

            <div className="grid grid-cols-3 gap-3 mb-6 tabular-nums">
              <div className="bg-white border border-[#c4c6cd] rounded-lg p-3">
                <p className="font-display text-[20px] font-extrabold text-[#0e243a]">
                  99%
                </p>
                <p className="text-[12px] text-[#43474d]">Net Nitrogen Utilization</p>
              </div>
              <div className="bg-white border border-[#c4c6cd] rounded-lg p-3">
                <p className="font-display text-[20px] font-extrabold text-[#0e243a]">
                  ~23m
                </p>
                <p className="text-[12px] text-[#43474d]">Bloodstream Absorption</p>
              </div>
              <div className="bg-white border border-[#c4c6cd] rounded-lg p-3">
                <p className="font-display text-[20px] font-extrabold text-[#006e2d]">
                  90-Day
                </p>
                <p className="text-[12px] text-[#43474d]">Money-Back Guarantee</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={OFFICIAL_OFFER_URL}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#E86F1C] hover:bg-[#d15f12] text-white font-display text-[14px] font-bold transition-colors shadow-sm whitespace-nowrap"
              >
                Check Official Discount &amp; Availability →
              </a>
              <a
                href="/dosage-calculator"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('calculator');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg bg-white border border-[#c4c6cd] text-[#0e243a] hover:bg-[#eff4ff] font-display text-[14px] font-semibold transition-colors whitespace-nowrap"
              >
                <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Estimate Your Daily Dose</span>
              </a>
            </div>

            <nav
              aria-label="In this review"
              className="mt-6 pt-4 border-t border-[#c4c6cd] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] font-display font-semibold text-[#4c6079]"
            >
              <span className="text-[#0e243a]">Jump to:</span>
              <a href="#nnu-benchmark" className="hover:text-[#0e243a] underline underline-offset-4">
                99% NNU Benchmark
              </a>
              <span aria-hidden="true">·</span>
              <a href="#amino-matrix" className="hover:text-[#0e243a] underline underline-offset-4">
                8-Amino Matrix
              </a>
              <span aria-hidden="true">·</span>
              <a href="#bundle-pricing" className="hover:text-[#0e243a] underline underline-offset-4">
                Bundle Pricing
              </a>
              <span aria-hidden="true">·</span>
              <a href="#faq" className="hover:text-[#0e243a] underline underline-offset-4">
                FAQ
              </a>
            </nav>
          </div>
        </div>
      </section>

      {/* Net Nitrogen Utilization Benchmark */}
      <section className="mb-10" id="nnu-benchmark">
        <h2 className="font-display text-[24px] leading-[32px] font-bold tracking-[-0.02em] text-[#0e243a] mb-3">
          Net Nitrogen Utilization (NNU): Where the Protein Actually Goes
        </h2>
        <p className="text-[16px] leading-[26px] text-[#43474d] mb-6">
          Protein grams on a supplement label do not equal tissue synthesis. The fraction
          of amino nitrogen converted into body protein versus metabolic waste determines
          how efficiently a source supports muscle after 40.
        </p>

        <div className="space-y-4 bg-white border border-[#c4c6cd] rounded-lg p-5 sm:p-6 tabular-nums">
          {NITROGEN_BENCHMARKS.map((item) => (
            <div key={item.source} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-display text-[15px] font-bold text-[#0e243a]">
                  {item.source}
                </span>
                <span className="font-display text-[14px] font-bold text-[#006e2d]">
                  {item.nnuPercent}% utilized · {item.wastePercent}% waste
                </span>
              </div>
              <div className="w-full h-3 bg-[#eff4ff] rounded-md overflow-hidden border border-[#c4c6cd]/60">
                <div
                  className={`h-full rounded-l-md ${
                    item.nnuPercent >= 90 ? 'bg-[#006e2d]' : 'bg-[#0e243a]/70'
                  }`}
                  style={{ width: `${item.nnuPercent}%` }}
                />
              </div>
              <p className="text-[13px] text-[#43474d]">{item.notes}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8 Essential Amino Acids Profile Matrix */}
      <section className="mb-10" id="amino-matrix">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <h2 className="font-display text-[24px] leading-[32px] font-bold tracking-[-0.02em] text-[#0e243a]">
            Inside the 8 Essential Amino Acid Matrix
          </h2>

          <div
            role="group"
            aria-label="Filter amino acids"
            className="inline-flex items-center gap-1 p-1 bg-[#eff4ff] border border-[#c4c6cd] rounded-lg"
          >
            {(
              [
                { id: 'all', label: 'All 8 EAAs' },
                { id: 'BCAA', label: '3 BCAAs' },
                { id: 'Essential', label: '5 Core EAAs' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setAminoFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-display font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  aminoFilter === tab.id
                    ? 'bg-white text-[#0e243a] shadow-sm'
                    : 'text-[#43474d] hover:text-[#0e243a]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-[#c4c6cd] shadow-sm">
          <table className="w-full text-left border-collapse min-w-[520px]">
            <thead>
              <tr className="bg-[#0e243a] text-white">
                <th className="py-3 px-4 font-display text-[14px] font-bold">
                  Amino Acid
                </th>
                <th className="py-3 px-4 font-display text-[14px] font-bold">Class</th>
                <th className="py-3 px-4 font-display text-[14px] font-bold">
                  Primary Role After 40
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c4c6cd] text-[14px] leading-[20px]">
              {filteredAminos.map((amino, idx) => (
                <tr
                  key={amino.name}
                  className={idx % 2 === 0 ? 'bg-white' : 'bg-[#eff4ff]'}
                >
                  <td className="py-3.5 px-4 font-semibold text-[#0e243a]">
                    {amino.name}
                  </td>
                  <td className="py-3.5 px-4 text-[#43474d] whitespace-nowrap">
                    {amino.category}
                  </td>
                  <td className="py-3.5 px-4 text-[#0b1c30]">
                    <span className="font-semibold">{amino.role}.</span>{' '}
                    <span className="text-[#43474d]">{amino.highlight}.</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bundle Pricing Breakdown */}
      <section className="mb-12" id="bundle-pricing">
        <h2 className="font-display text-[24px] leading-[32px] font-bold tracking-[-0.02em] text-[#0e243a] mb-3">
          2026 Bundle Pricing &amp; Savings Breakdown
        </h2>
        <p className="text-[16px] leading-[26px] text-[#43474d] mb-6">
          Each bottle contains 150 tablets (30 standard 5-tablet servings). Select a
          supply tier below to preview per-bottle cost before visiting the official order
          page.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 tabular-nums">
          {BUNDLE_TIERS.map((tier) => {
            const isSelected = tier.id === selectedBundleId;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setSelectedBundleId(tier.id)}
                className={`text-left rounded-lg p-5 border transition-colors cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#eff4ff] border-[#0e243a] ring-1 ring-[#0e243a]'
                    : 'bg-white border-[#c4c6cd] hover:bg-[#F6F8FB]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-display text-[16px] font-bold text-[#0e243a]">
                      {tier.title}
                    </span>
                    {tier.badge && (
                      <span className="text-[11px] font-display font-bold text-[#006e2d] whitespace-nowrap">
                        {tier.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] text-[#43474d] mb-4">{tier.supplyLabel}</p>
                  <p className="font-display text-[28px] font-extrabold text-[#0e243a]">
                    ${tier.pricePerBottle.toFixed(2)}
                    <span className="text-[13px] font-semibold text-[#43474d]">
                      {' '}
                      / bottle
                    </span>
                  </p>
                  <p className="text-[13px] text-[#43474d] mt-1">
                    Total: ${tier.totalPrice.toFixed(2)}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#c4c6cd] flex items-center gap-1.5 text-[12px] font-semibold text-[#0b1c30]">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? 'text-[#006e2d]' : 'text-[#4c6079]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{tier.shippingNote}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="bg-[#0e243a] text-white rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="tabular-nums">
            <p className="font-display text-[18px] font-bold">
              Selected: {selectedBundle.title} (${selectedBundle.pricePerBottle.toFixed(2)}
              /bottle)
            </p>
            <p className="text-[14px] text-[#d1e4ff] mt-1">
              {selectedBundle.savingsAmount > 0
                ? `Includes $${selectedBundle.savingsAmount.toFixed(2)} bundle savings + 90-day money-back guarantee.`
                : 'Covered by the full 90-day empty-bottle money-back guarantee.'}
            </p>
          </div>
          <a
            href={OFFICIAL_OFFER_URL}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#E86F1C] hover:bg-[#d15f12] text-white font-display text-[14px] font-bold transition-colors whitespace-nowrap shrink-0"
          >
            Claim Official Offer →
          </a>
        </div>
      </section>

      {/* Clinical FAQ Accordion */}
      <section className="mb-8" id="faq">
        <h2 className="font-display text-[24px] leading-[32px] font-bold tracking-[-0.02em] text-[#0e243a] mb-4">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-[#c4c6cd] border border-[#c4c6cd] rounded-lg bg-white overflow-hidden">
          {REVIEW_FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F6F8FB] transition-colors cursor-pointer"
                >
                  <span className="font-display text-[16px] font-semibold text-[#0e243a]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#4c6079] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-[15px] leading-[24px] text-[#43474d] bg-[#F6F8FB]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
