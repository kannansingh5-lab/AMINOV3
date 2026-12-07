import { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { OFFICIAL_OFFER_URL } from '../data/articleData';
import type { ActiveScreen } from './Header';

interface DosageCalculatorProps {
  onNavigate: (screen: ActiveScreen, sectionId?: string) => void;
}

type ActivityLevel = 'walking' | 'resistance' | 'athletic';
type UnitSystem = 'lbs' | 'kg';

export function DosageCalculator({ onNavigate }: DosageCalculatorProps) {
  const [age, setAge] = useState<number>(52);
  const [unit, setUnit] = useState<UnitSystem>('lbs');
  const [weightInput, setWeightInput] = useState<number>(170);
  const [activity, setActivity] = useState<ActivityLevel>('resistance');
  const [dairySensitive, setDairySensitive] = useState<boolean>(true);

  const weightKg = unit === 'lbs' ? weightInput * 0.453592 : weightInput;

  const activityMultiplier =
    activity === 'walking' ? 1.2 : activity === 'resistance' ? 1.5 : 1.75;
  const ageFactor = age >= 60 ? 1.12 : age >= 50 ? 1.06 : 1.0;

  const dailyProteinGrams = Math.round(weightKg * activityMultiplier * ageFactor);
  const recommendedTablets =
    activity === 'walking' ? 5 : activity === 'resistance' ? 10 : 10;
  const eaaCaloriesPerDay = recommendedTablets === 5 ? 8 : 16;
  const equivalentWheyScoops = recommendedTablets === 5 ? 1 : 2;
  const wheyCaloriesPerDay = equivalentWheyScoops * 130;
  const dailyCalorieSavings = wheyCaloriesPerDay - eaaCaloriesPerDay;

  const handleUnitChange = (nextUnit: UnitSystem) => {
    if (nextUnit === unit) return;
    if (nextUnit === 'kg') {
      setWeightInput(Math.round(weightInput * 0.453592));
    } else {
      setWeightInput(Math.round(weightInput / 0.453592));
    }
    setUnit(nextUnit);
  };

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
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

      <header className="mb-8">
        <p className="text-[13px] font-display font-semibold text-[#43474d] mb-2">
          After-40 Muscle Synthesis Tool · Educational Estimate
        </p>
        <h1 className="font-display text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] font-extrabold tracking-[-0.02em] text-[#0e243a] mb-3 text-balance">
          Daily Protein &amp; Free-Form EAA Dosage Estimator
        </h1>
        <p className="text-[16px] leading-[26px] text-[#43474d]">
          Adjust your age, body weight, and weekly movement profile to compare daily
          protein requirements against free-form EAA tablets and whey shakes.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Controls Panel */}
        <section
          aria-label="Calculator inputs"
          className="md:col-span-7 bg-[#F6F8FB] border border-[#c4c6cd] rounded-xl p-5 sm:p-6 space-y-6"
        >
          {/* Age Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="age-range"
                className="font-display text-[14px] font-bold text-[#0e243a]"
              >
                Your Age
              </label>
              <span className="font-display text-[16px] font-extrabold text-[#0e243a] tabular-nums">
                {age} years
              </span>
            </div>
            <input
              id="age-range"
              type="range"
              min={35}
              max={80}
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="w-full accent-[#0e243a] cursor-pointer"
            />
            <div className="flex justify-between text-[12px] text-[#43474d] mt-1 tabular-nums">
              <span>35</span>
              <span>45</span>
              <span>60</span>
              <span>80</span>
            </div>
          </div>

          {/* Weight & Unit Toggle */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="weight-range"
                className="font-display text-[14px] font-bold text-[#0e243a]"
              >
                Body Weight
              </label>
              <div className="flex items-center gap-2">
                <span className="font-display text-[16px] font-extrabold text-[#0e243a] tabular-nums">
                  {weightInput} {unit}
                </span>
                <div className="inline-flex p-0.5 bg-white border border-[#c4c6cd] rounded-md">
                  {(['lbs', 'kg'] as const).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => handleUnitChange(u)}
                      className={`px-2 py-0.5 text-xs font-display font-bold rounded cursor-pointer transition-colors ${
                        unit === u
                          ? 'bg-[#0e243a] text-white'
                          : 'text-[#43474d] hover:text-[#0e243a]'
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <input
              id="weight-range"
              type="range"
              min={unit === 'lbs' ? 100 : 45}
              max={unit === 'lbs' ? 280 : 127}
              value={weightInput}
              onChange={(e) => setWeightInput(Number(e.target.value))}
              className="w-full accent-[#0e243a] cursor-pointer"
            />
          </div>

          {/* Activity Level */}
          <div>
            <p className="font-display text-[14px] font-bold text-[#0e243a] mb-2">
              Weekly Activity Profile
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(
                [
                  { id: 'walking', label: 'Daily Walking', sub: 'Light mobility' },
                  { id: 'resistance', label: 'Strength 2–3x', sub: 'Lean maintenance' },
                  { id: 'athletic', label: 'Active 4–6x', sub: 'High recovery' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActivity(opt.id)}
                  className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                    activity === opt.id
                      ? 'bg-white border-[#0e243a] ring-1 ring-[#0e243a]'
                      : 'bg-white/60 border-[#c4c6cd] hover:bg-white'
                  }`}
                >
                  <p className="font-display text-[13px] font-bold text-[#0e243a] whitespace-nowrap">
                    {opt.label}
                  </p>
                  <p className="text-[12px] text-[#43474d]">{opt.sub}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Dairy Tolerance */}
          <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#c4c6cd]">
            <div>
              <p className="font-display text-[14px] font-bold text-[#0e243a]">
                Bloating or Sensitivity to Whey/Dairy?
              </p>
              <p className="text-[13px] text-[#43474d]">
                Includes digestive-comfort weighting in summary
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={dairySensitive}
              onClick={() => setDairySensitive(!dairySensitive)}
              className={`px-3.5 py-1.5 rounded-lg font-display text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                dairySensitive
                  ? 'bg-[#006e2d] text-white border-[#006e2d]'
                  : 'bg-white text-[#43474d] border-[#c4c6cd]'
              }`}
            >
              {dairySensitive ? 'Yes · Dairy Sensitive' : 'No · Tolerates Dairy'}
            </button>
          </div>
        </section>

        {/* Results Panel */}
        <section
          aria-label="Estimated nutrition plan"
          className="md:col-span-5 bg-[#eff4ff] border border-[#c4c6cd] rounded-xl p-5 sm:p-6 space-y-5 tabular-nums"
        >
          <div>
            <p className="text-[12px] font-display font-bold text-[#4c6079] uppercase tracking-wider">
              Daily Protein Target
            </p>
            <p className="font-display text-[34px] font-extrabold text-[#0e243a] leading-tight">
              {dailyProteinGrams}g{' '}
              <span className="text-[14px] font-semibold text-[#43474d]">/ day</span>
            </p>
            <p className="text-[13px] text-[#43474d] mt-1">
              Adjusted for age {age} anabolic resistance and body mass.
            </p>
          </div>

          <div className="border-t border-[#c4c6cd] pt-4 space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[14px] text-[#43474d]">Recommended EAA Dose</span>
              <span className="font-display text-[16px] font-bold text-[#0e243a]">
                {recommendedTablets} tablets / day
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[14px] text-[#43474d]">EAA Caloric Load</span>
              <span className="font-display text-[16px] font-bold text-[#006e2d]">
                ~{eaaCaloriesPerDay} kcal
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[14px] text-[#43474d]">
                Whey Equivalent ({equivalentWheyScoops} scoop
                {equivalentWheyScoops > 1 ? 's' : ''})
              </span>
              <span className="font-display text-[16px] font-bold text-[#43474d]">
                ~{wheyCaloriesPerDay} kcal
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2 pt-2 border-t border-[#c4c6cd]">
              <span className="text-[14px] font-semibold text-[#0b1c30]">
                Daily Calories Saved
              </span>
              <span className="font-display text-[16px] font-extrabold text-[#006e2d]">
                {dailyCalorieSavings} kcal / day
              </span>
            </div>
          </div>

          <div className="bg-white border border-[#c4c6cd] rounded-lg p-3.5 text-[13px] leading-[20px] text-[#0b1c30] flex items-start gap-2">
            <CheckCircle2
              className="w-4 h-4 text-[#006e2d] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <span>
              {dairySensitive
                ? `Best fit: Take 5 tablets 25 minutes before exercise${
                    recommendedTablets > 5 ? ' and 5 tablets between meals' : ''
                  } to avoid whey bloating.`
                : `Use 5–10 free-form EAA tablets on busy days or fasted mornings when a full whey shake feels too heavy.`}
            </span>
          </div>

          <div className="space-y-2.5">
            <a
              href={OFFICIAL_OFFER_URL}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="w-full inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#E86F1C] hover:bg-[#d15f12] text-white font-display text-[14px] font-bold transition-colors shadow-sm"
            >
              Check Official Discount &amp; Bundles →
            </a>
            <a
              href="/review"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('review');
              }}
              className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-white border border-[#c4c6cd] text-[#0e243a] hover:bg-[#F6F8FB] font-display text-[13px] font-semibold transition-colors"
            >
              View 2026 Product Review &amp; 8-Amino Matrix
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
