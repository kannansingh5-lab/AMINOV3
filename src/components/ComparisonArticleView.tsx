import { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Calculator } from 'lucide-react';
import {
  COMPARISON_ROWS,
  OFFICIAL_OFFER_URL,
  STITCH_IMAGES,
} from '../data/articleData';
import { ResilientImage } from './ResilientImage';
import type { ActiveScreen } from './Header';

interface ComparisonArticleViewProps {
  onNavigate: (screen: ActiveScreen, sectionId?: string) => void;
}

type TableFilter = 'all' | 'bioavailability' | 'tolerance';
type ColumnFocus = 'both' | 'eaa' | 'whey';

export function ComparisonArticleView({ onNavigate }: ComparisonArticleViewProps) {
  const [tableFilter, setTableFilter] = useState<TableFilter>('all');
  const [columnFocus, setColumnFocus] = useState<ColumnFocus>('both');

  const visibleRows = COMPARISON_ROWS.filter((row) =>
    tableFilter === 'all' ? true : row.category === tableFilter
  );

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12" id="article-top">
      <article>
        <header className="mb-10">
          {/* Clean unboxed metadata row */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 mb-4 text-[13px] font-display font-semibold text-[#43474d]">
            <span>Updated December 2026</span>
            <span aria-hidden="true">·</span>
            <span>6 Min Read</span>
            <span aria-hidden="true">·</span>
            <span>Nutrition &amp; Healthy Aging Guide</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 text-[#006e2d]">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Medically Reviewed</span>
            </span>
          </div>

          <h1 className="font-display text-[30px] leading-[38px] md:text-[40px] md:leading-[48px] font-extrabold tracking-[-0.02em] text-[#0e243a] mb-6 text-balance">
            Essential Amino Acids vs. Whey Protein After 40: Which Supports Muscle Better?
          </h1>

          <div className="space-y-6 text-[18px] leading-[28px] text-[#0b1c30]">
            <p>
              For decades, whey protein shakes have been the default recommendation for
              anyone looking to build or preserve lean muscle. However, as adults cross the
              age of 40, the body’s metabolic efficiency begins to shift, raising a key
              question: between free-form essential amino acids and whey protein, which
              supports muscle better after 40?
            </p>
            <p>
              Many people find that the same scoop of protein powder that worked in their
              twenties now causes bloating, sluggish digestion, or diminishing returns in
              strength and recovery. Clinical nutrition research increasingly points toward
              free-form Essential Amino Acids (EAAs) as a targeted alternative. By
              delivering the exact building blocks required for muscle protein synthesis
              without the digestive overhead of whole dairy proteins, EAAs offer better
              bioavailability and a distinct physiological advantage for aging muscles. Here
              is how both options compare.
            </p>
          </div>

          <nav
            aria-label="In this guide"
            className="mt-6 pt-4 border-t border-[#c4c6cd] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[14px] font-display font-semibold text-[#4c6079]"
          >
            <span className="text-[#0e243a]">In this guide:</span>
            <a href="#why-protein-changes" className="hover:text-[#0e243a] underline underline-offset-4">
              Why Needs Change After 40
            </a>
            <span aria-hidden="true">·</span>
            <a href="#comparison-table" className="hover:text-[#0e243a] underline underline-offset-4">
              Side-by-Side Comparison
            </a>
            <span aria-hidden="true">·</span>
            <a href="#how-eaas-work" className="hover:text-[#0e243a] underline underline-offset-4">
              How Free-Form EAAs Work
            </a>
            <span aria-hidden="true">·</span>
            <a href="#when-to-choose" className="hover:text-[#0e243a] underline underline-offset-4">
              Whey vs. Tablets
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/dosage-calculator"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('calculator');
              }}
              className="hover:text-[#0e243a] underline underline-offset-4"
            >
              Dosage Estimator
            </a>
          </nav>
        </header>

        {/* Lead Figure */}
        <figure className="my-8 rounded-xl overflow-hidden border border-[#c4c6cd] bg-[#eff4ff] shadow-sm">
          <ResilientImage
            hotlinkSrc={STITCH_IMAGES.wheyVsEaa.hotlink}
            localFallbackSrc={STITCH_IMAGES.wheyVsEaa.local}
            alt={STITCH_IMAGES.wheyVsEaa.alt}
            className="w-full h-auto aspect-video object-cover"
            fallbackLabel="Whey Protein vs. Essential Amino Acid Tablets"
          />
          <figcaption className="px-4 py-3 text-[14px] leading-[20px] text-[#43474d] border-t border-[#c4c6cd]">
            {STITCH_IMAGES.wheyVsEaa.caption}
          </figcaption>
        </figure>

        {/* Section 1: Why Protein Needs Change After Age 40 */}
        <section className="mb-10" id="why-protein-changes">
          <h2 className="font-display text-[24px] leading-[32px] md:text-[32px] md:leading-[40px] font-bold tracking-[-0.02em] text-[#0e243a] mb-4">
            Why Protein Needs Change After Age 40
          </h2>
          <p className="text-[16px] leading-[26px] text-[#43474d] mb-6">
            Preserving lean muscle mass becomes more challenging in midlife due to two
            well-documented biological shifts:
          </p>
          <ul className="space-y-4">
            <li className="bg-[#eff4ff] border border-[#c4c6cd] rounded-lg p-5 flex items-start gap-3.5">
              <CheckCircle2
                className="w-5 h-5 text-[#0e243a] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-[18px] leading-[24px] font-semibold text-[#0e243a] mb-1">
                  Anabolic Resistance
                </h3>
                <p className="text-[16px] leading-[26px] text-[#43474d]">
                  As we age, muscle tissue becomes less sensitive to the anabolic
                  (muscle-building) signal of dietary protein. Overcoming this resistance
                  requires a higher concentration of essential amino acids—particularly
                  leucine—to trigger muscle protein synthesis effectively.
                </p>
              </div>
            </li>
            <li className="bg-[#eff4ff] border border-[#c4c6cd] rounded-lg p-5 flex items-start gap-3.5">
              <CheckCircle2
                className="w-5 h-5 text-[#0e243a] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-[18px] leading-[24px] font-semibold text-[#0e243a] mb-1">
                  Lower Digestive Enzyme Output
                </h3>
                <p className="text-[16px] leading-[26px] text-[#43474d]">
                  Natural production of stomach acid and proteolytic enzymes declines
                  gradually after 40. Complex, intact proteins like whey concentrate or
                  casein require significant enzymatic breakdown before amino acids can
                  enter the bloodstream, reducing overall absorption efficiency.
                </p>
              </div>
            </li>
          </ul>
        </section>

        {/* Section 2: Side-by-Side Comparison Table */}
        <section className="my-10" id="comparison-table">
          <h2 className="font-display text-[24px] leading-[32px] md:text-[32px] md:leading-[40px] font-bold tracking-[-0.02em] text-[#0e243a] mb-4">
            Side-by-Side Comparison: Free-Form EAAs vs. Whey Protein
          </h2>
          <p className="text-[16px] leading-[26px] text-[#43474d] mb-5">
            When evaluating how each supplement performs for adults over 40, the
            differences come down to bioavailability, caloric load, and digestive
            tolerance.
          </p>

          {/* Interactive Table Filter & Focus Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div
              role="group"
              aria-label="Filter comparison factors"
              className="inline-flex items-center gap-1 p-1 bg-[#eff4ff] border border-[#c4c6cd] rounded-lg"
            >
              {(
                [
                  { id: 'all', label: 'All Factors' },
                  { id: 'bioavailability', label: 'Absorption & Ease' },
                  { id: 'tolerance', label: 'Calories & Tolerance' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTableFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-display font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    tableFilter === tab.id
                      ? 'bg-white text-[#0e243a] shadow-sm'
                      : 'text-[#43474d] hover:text-[#0e243a]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div
              role="group"
              aria-label="Highlight comparison column"
              className="inline-flex items-center gap-1 p-1 bg-[#eff4ff] border border-[#c4c6cd] rounded-lg"
            >
              {(
                [
                  { id: 'both', label: 'Side-by-Side' },
                  { id: 'eaa', label: 'Highlight EAAs' },
                  { id: 'whey', label: 'Highlight Whey' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setColumnFocus(opt.id)}
                  className={`px-3 py-1.5 text-xs font-display font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    columnFocus === opt.id
                      ? 'bg-[#0e243a] text-white shadow-sm'
                      : 'text-[#43474d] hover:text-[#0e243a]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-[#c4c6cd] shadow-sm">
            <table className="w-full text-left border-collapse min-w-[540px] tabular-nums">
              <thead>
                <tr className="bg-[#0e243a] text-white">
                  <th className="py-3.5 px-4 font-display text-[14px] font-bold">
                    Comparison Factor
                  </th>
                  <th
                    className={`py-3.5 px-4 font-display text-[14px] font-bold transition-opacity ${
                      columnFocus === 'whey' ? 'opacity-65' : 'opacity-100'
                    }`}
                  >
                    Free-Form Essential Amino Acids
                  </th>
                  <th
                    className={`py-3.5 px-4 font-display text-[14px] font-bold transition-opacity ${
                      columnFocus === 'eaa' ? 'opacity-65' : 'opacity-100'
                    }`}
                  >
                    Whey Protein Powder
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c4c6cd] text-[14px] leading-[20px]">
                {visibleRows.map((row, idx) => (
                  <tr
                    key={row.id}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-[#eff4ff]'}
                  >
                    <td className="py-4 px-4 font-semibold text-[#0e243a] align-top">
                      {row.factor}
                    </td>
                    <td
                      className={`py-4 px-4 text-[#0b1c30] align-top transition-opacity ${
                        columnFocus === 'whey'
                          ? 'opacity-50'
                          : columnFocus === 'eaa'
                            ? 'bg-[#eff4ff]/80 font-semibold'
                            : ''
                      }`}
                    >
                      {row.eaaText}
                    </td>
                    <td
                      className={`py-4 px-4 text-[#43474d] align-top transition-opacity ${
                        columnFocus === 'eaa'
                          ? 'opacity-50'
                          : columnFocus === 'whey'
                            ? 'bg-[#eff4ff]/80 text-[#0b1c30] font-semibold'
                            : ''
                      }`}
                    >
                      {row.wheyText}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 bg-[#F6F8FB] border border-[#c4c6cd] rounded-lg px-4 py-3">
            <p className="text-[14px] text-[#43474d]">
              Want to estimate your daily tablet target vs. whey scoops based on age and
              weight?
            </p>
            <a
              href="/dosage-calculator"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('calculator');
              }}
              className="inline-flex items-center gap-1.5 text-[14px] font-display font-bold text-[#0e243a] hover:text-[#d07100] transition-colors whitespace-nowrap"
            >
              <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Open Dosage Estimator →</span>
            </a>
          </div>
        </section>

        {/* Section 3: How Free-Form Essential Amino Acids Work */}
        <section className="mb-10" id="how-eaas-work">
          <h2 className="font-display text-[24px] leading-[32px] md:text-[32px] md:leading-[40px] font-bold tracking-[-0.02em] text-[#0e243a] mb-4">
            How Free-Form Essential Amino Acids Work
          </h2>
          <div className="space-y-6 text-[16px] leading-[26px] text-[#0b1c30]">
            <p>
              Unlike intact protein powders, crystalline free-form essential amino acids
              are already broken down into their purest, unbound molecular state. Because
              they bypass the lengthy digestive process in the stomach, they pass directly
              into the small intestine and enter the bloodstream within minutes. This
              creates a sharp, clean spike in blood amino acid levels—precisely the signal
              needed to overcome age-related anabolic resistance.
            </p>
            <p>
              Furthermore, when all eight essential amino acids are supplied in an optimal
              human-matched ratio, up to 99% of the nitrogen can be utilized for tissue
              repair rather than converted into metabolic waste or glucose. If you want to
              see how a clinical-grade formula puts this ratio into practice, you can
              explore our full breakdown of{' '}
              <a
                href={OFFICIAL_OFFER_URL}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="font-semibold text-[#d07100] underline underline-offset-4 hover:opacity-80 transition-opacity"
              >
                Advanced Amino Formula™ here
              </a>
              .
            </p>
          </div>
        </section>

        {/* Mid-Article Callout Card matching Stitch */}
        <aside className="my-10 bg-[#F6F8FB] border border-[#c4c6cd] rounded-xl p-5 sm:p-6 shadow-sm">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-full md:w-48 shrink-0">
              <ResilientImage
                hotlinkSrc={STITCH_IMAGES.activeAdults.hotlink}
                localFallbackSrc={STITCH_IMAGES.activeAdults.local}
                alt={STITCH_IMAGES.activeAdults.alt}
                className="w-full h-44 md:h-36 object-cover rounded-lg"
                fallbackLabel="Active Adults Over 40"
              />
            </div>
            <div className="flex-1">
              <h3 className="font-display text-[22px] leading-[28px] font-bold text-[#0e243a] mb-2">
                Ready to Support Lean Muscle Without Whey Bloating?
              </h3>
              <p className="text-[16px] leading-[26px] text-[#43474d] mb-4">
                Deliver 99% Net Nitrogen Utilization with rapid 23-minute absorption—zero
                dairy, zero mixing, and zero digestive heaviness.
              </p>
              <a
                href={OFFICIAL_OFFER_URL}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#E86F1C] hover:bg-[#d15f12] text-white font-display text-[14px] font-bold transition-colors duration-200 shadow-sm whitespace-nowrap"
              >
                Check Official Discount &amp; Availability →
              </a>
            </div>
          </div>
        </aside>

        {/* Section 4: Decision Matrix */}
        <section className="mb-12" id="when-to-choose">
          <h2 className="font-display text-[24px] leading-[32px] md:text-[32px] md:leading-[40px] font-bold tracking-[-0.02em] text-[#0e243a] mb-6">
            When to Choose Whey Protein vs. EAA Tablets
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <div className="bg-white border border-[#c4c6cd] rounded-lg p-6">
              <h3 className="font-display text-[18px] leading-[24px] font-semibold text-[#0e243a] mb-4 pb-2 border-b border-[#c4c6cd]">
                Choose Whey Protein If:
              </h3>
              <ul className="space-y-3 text-[16px] leading-[26px] text-[#43474d]">
                <li className="flex items-start gap-2.5">
                  <ArrowRight
                    className="w-4 h-4 text-[#4c6079] mt-1.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    You are looking for a high-calorie meal replacement or weight-gain
                    shake.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ArrowRight
                    className="w-4 h-4 text-[#4c6079] mt-1.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    You tolerate dairy and lactose without any digestive discomfort.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ArrowRight
                    className="w-4 h-4 text-[#4c6079] mt-1.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    You enjoy mixing flavored shakes after heavy resistance workouts.
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-[#eff4ff] border border-[#c4c6cd] rounded-lg p-6">
              <h3 className="font-display text-[18px] leading-[24px] font-semibold text-[#0e243a] mb-4 pb-2 border-b border-[#c4c6cd]">
                Choose Essential Amino Acid Tablets If:
              </h3>
              <ul className="space-y-3 text-[16px] leading-[26px] text-[#0b1c30]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-5 h-5 text-[#006e2d] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    You are over 40 and want maximum muscle protein synthesis with minimal
                    calories.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-5 h-5 text-[#006e2d] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Whey shakes leave you feeling bloated, heavy, or fatigued.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-5 h-5 text-[#006e2d] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    You prefer a fast, dairy-free, travel-ready tablet with zero mixing.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Bottom Product Spotlight Card */}
        <section className="bg-[#eff4ff] border border-[#c4c6cd] rounded-lg p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-36 sm:w-44 shrink-0">
              <ResilientImage
                hotlinkSrc={STITCH_IMAGES.bottle.hotlink}
                localFallbackSrc={STITCH_IMAGES.bottle.local}
                alt={STITCH_IMAGES.bottle.alt}
                className="w-full h-auto rounded-lg shadow-sm object-contain bg-white"
                fallbackLabel="Advanced Amino Formula 150 Tablets"
              />
            </div>
            <div className="flex-1">
              <h2 className="font-display text-[22px] leading-[28px] font-bold text-[#0e243a] mb-3">
                Looking for a Complete 8-Amino-Acid Vegan Formula?
              </h2>
              <p className="text-[16px] leading-[26px] text-[#43474d] mb-6">
                Advanced Amino Formula™ delivers all 8 essential amino acids in a
                precise, crystalline free-form ratio designed for rapid absorption after
                40. Multi-bottle bundles offer savings up to $70.20, backed by a 90-day
                money-back guarantee.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={OFFICIAL_OFFER_URL}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#d07100] hover:bg-[#E86F1C] text-white font-display text-[14px] font-bold transition-colors duration-200 shadow-sm whitespace-nowrap"
                >
                  Read the Full 2026 Product Review →
                </a>
                <a
                  href="/review"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('review');
                  }}
                  className="inline-flex items-center justify-center px-4 py-3 rounded-lg bg-white border border-[#c4c6cd] text-[#0e243a] hover:bg-[#F6F8FB] font-display text-[14px] font-semibold transition-colors whitespace-nowrap"
                >
                  View Formula &amp; Bundle Breakdown
                </a>
              </div>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
