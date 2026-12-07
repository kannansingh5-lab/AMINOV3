export const OFFICIAL_OFFER_URL =
  'https://www.advancedbionutritionals.com/DS24/Advanced-Amino/Muscle-Mass-Loss/HD.htm#aff=Kannansingh1991';

export const STITCH_IMAGES = {
  wheyVsEaa: {
    hotlink:
      'https://lh3.googleusercontent.com/aida/ALJJyrC1DTx4mBUGda-RFeQNKmCqXGoObf7SyPmcsu2Q8kp5JQwXjcKghf8dn78P_nhIckppLux7pjvfMzO-T8sYcxkvrYZrsFKy3KAOqziFdM2dgkSlO0aIt3FmBMw8Wq4-R6eSaVKK9x5Nb_FcwG5dXBLfjRQS03Sf6xAbs5zmxE0WZXNJsbY8RgzpYcHw1gwNYHGLyfQA4TwarFgdLAGPjEDq2uvxx6xAiaYK1QGWJTM',
    local: '/src/assets/images/whey_vs_eaa_comparison_1796638565096.jpg',
    alt: 'Glass protein shaker with whey powder next to free-form essential amino acid tablets and water',
    caption:
      'Whey protein powder requires full enzymatic digestion, while free-form essential amino acid tablets absorb rapidly without digestive heaviness.',
  },
  activeAdults: {
    hotlink:
      'https://lh3.googleusercontent.com/aida/ALJJyrDgV_S2Hz0Dei8WMX-nmFalBDftv0sPDwqHZ-3ZI5arF4k6MvvRkf020JgZSG9QKsoUY0Qc9IYHbJmHT9H0v6kGhT1Q6-7a2IoGatY_05xOkPGrazKoNSUZZ6MYJnhFAKoUZv5s6JfXxNeQXQ_0-qh9icUpnttWqNhzkEcAOSbCfV4CKyoW3TJVrUKmIsDDP9zb4r4DZCdoq-b1OWyY7s2gGQ3hXBkmVXLeC2kEc3yJ',
    local: '/src/assets/images/active_adults_park_trail_1796638564968.jpg',
    alt: 'Active adults over 40 walking briskly on a sunlit park trail',
  },
  bottle: {
    hotlink:
      'https://lh3.googleusercontent.com/aida/ALJJyrB6FqSdshknDXiZVQI0Ta0AUjetMVCV_aLFFPbb3U4nRf6Vh_wvq3wGehn7gXVoY5j0eJvapo6PYqEh6ORIMS_PzKvxeLFsiO0nTc0xE3MXog4ICok_T_zyurYc3ilMZTYGOxh60s3vq_33uDj2KFIy8qKsrWaLRoOMbFmNIg1pQFczau1n9nE69UOGC_tb8dEWu226DN-9FmU9j8YuNHWXVQYTTyCA1l4dQwJdExzc',
    local: '/src/assets/images/amino_formula_bottle_1796638565811.jpg',
    alt: 'Advanced Amino Formula 150-tablet bottle',
  },
} as const;

export interface ComparisonRow {
  id: string;
  factor: string;
  category: 'bioavailability' | 'tolerance';
  eaaText: string;
  wheyText: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    id: 'digestion-speed',
    factor: 'Digestion Speed',
    category: 'bioavailability',
    eaaText: 'Rapidly absorbed in ~23 minutes; requires no enzymatic breakdown.',
    wheyText: 'Takes 60–90+ minutes to digest and split into individual amino acids.',
  },
  {
    id: 'allergens-dairy',
    factor: 'Allergens & Dairy',
    category: 'tolerance',
    eaaText: '100% dairy-free, lactose-free, and typically vegan-friendly.',
    wheyText: "Derived from cow's milk; contains lactose and dairy proteins.",
  },
  {
    id: 'calories-sugar',
    factor: 'Calories & Sugar',
    category: 'tolerance',
    eaaText: 'Minimal (~4–15 calories per serving) with zero added sugars.',
    wheyText: '110–150+ calories per scoop; often includes sweeteners or gums.',
  },
  {
    id: 'digestive-comfort',
    factor: 'Digestive Comfort',
    category: 'tolerance',
    eaaText: 'Gentle on the stomach; virtually zero bloating or heaviness.',
    wheyText: 'Frequently causes gas, bloating, or fullness in adults over 40.',
  },
  {
    id: 'convenience',
    factor: 'Convenience',
    category: 'bioavailability',
    eaaText: 'Easy-to-swallow tablets; no shaker bottle or mixing required.',
    wheyText: 'Requires water/milk, shaker bottle, and cleanup.',
  },
];

export interface AminoAcidEntry {
  name: string;
  role: string;
  category: 'BCAA' | 'Essential';
  highlight: string;
}

export const EIGHT_ESSENTIAL_AMINO_ACIDS: AminoAcidEntry[] = [
  {
    name: 'L-Leucine',
    category: 'BCAA',
    role: 'Primary mTOR signaling trigger for muscle protein synthesis',
    highlight: 'Overcomes age-related anabolic threshold',
  },
  {
    name: 'L-Isoleucine',
    category: 'BCAA',
    role: 'Supports muscular glucose uptake and post-exercise recovery',
    highlight: 'Sustains cellular energy during walking & training',
  },
  {
    name: 'L-Valine',
    category: 'BCAA',
    role: 'Aids nitrogen balance and tissue repair alongside leucine & isoleucine',
    highlight: 'Protects muscle fibers from breakdown',
  },
  {
    name: 'L-Lysine',
    category: 'Essential',
    role: 'Critical for collagen synthesis, calcium absorption, and structural tissue',
    highlight: 'Supports tendon, joint, and bone integrity',
  },
  {
    name: 'L-Phenylalanine',
    category: 'Essential',
    role: 'Precursor for tyrosine and neurotransmitters supporting focus',
    highlight: 'Supports neuromuscular drive and mood',
  },
  {
    name: 'L-Threonine',
    category: 'Essential',
    role: 'Maintains connective tissue elasticity and mucosal gut lining',
    highlight: 'Supports elastin and digestive comfort',
  },
  {
    name: 'L-Methionine',
    category: 'Essential',
    role: 'Sulfur-bearing amino acid initiating cellular protein translation',
    highlight: 'Essential starter block for new muscle tissue',
  },
  {
    name: 'L-Tryptophan',
    category: 'Essential',
    role: 'Completes the full 8-amino-acid human protein synthesis matrix',
    highlight: 'Prevents rate-limiting bottleneck seen in BCAAs alone',
  },
];

export interface NitrogenBenchmark {
  source: string;
  nnuPercent: number;
  wastePercent: number;
  notes: string;
}

export const NITROGEN_BENCHMARKS: NitrogenBenchmark[] = [
  {
    source: 'Crystalline Free-Form EAAs (Human-Matched Ratio)',
    nnuPercent: 99,
    wastePercent: 1,
    notes: 'Virtually zero metabolic nitrogen waste; ~23-minute absorption.',
  },
  {
    source: 'Whole Hen Egg',
    nnuPercent: 48,
    wastePercent: 52,
    notes: 'Gold standard whole-food protein; requires full gastric digestion.',
  },
  {
    source: 'Meat, Fish & Poultry',
    nnuPercent: 32,
    wastePercent: 68,
    notes: 'Solid tissue protein; ~68% converted to energy/nitrogenous waste.',
  },
  {
    source: 'Whey / Soy Protein Isolates',
    nnuPercent: 16,
    wastePercent: 84,
    notes: 'Rapid liquid transit often outpaces enzymatic hydrolysis after 40.',
  },
];

export interface BundleTier {
  id: string;
  bottles: number;
  title: string;
  supplyLabel: string;
  pricePerBottle: number;
  totalPrice: number;
  savingsAmount: number;
  badge?: string;
  shippingNote: string;
}

export const BUNDLE_TIERS: BundleTier[] = [
  {
    id: 'one-bottle',
    bottles: 1,
    title: '1-Bottle Starter',
    supplyLabel: '30-Day Supply (150 Tablets)',
    pricePerBottle: 39.95,
    totalPrice: 39.95,
    savingsAmount: 0,
    shippingNote: 'Standard shipping · 90-day money-back guarantee',
  },
  {
    id: 'three-bottles',
    bottles: 3,
    title: '3-Bottle Value Pack',
    supplyLabel: '90-Day Supply (450 Tablets)',
    pricePerBottle: 35.95,
    totalPrice: 107.85,
    savingsAmount: 12.0,
    shippingNote: 'Save $12.00 · 90-day money-back guarantee',
  },
  {
    id: 'six-bottles',
    bottles: 6,
    title: '6-Bottle Best Value',
    supplyLabel: '180-Day Supply (900 Tablets)',
    pricePerBottle: 28.25,
    totalPrice: 169.5,
    savingsAmount: 70.2,
    badge: 'Maximum Savings',
    shippingNote: 'Free US shipping · Save $70.20 · 90-day guarantee',
  },
];

export const REVIEW_FAQS = [
  {
    question: 'Why not just take standard BCAAs instead of all 8 Essential Amino Acids?',
    answer:
      'BCAAs only supply 3 of the 8 essential amino acids (leucine, isoleucine, and valine). While leucine flips the muscle-building switch, your body cannot synthesize complete new muscle tissue without the remaining 5 essential amino acids present simultaneously.',
  },
  {
    question: 'Will free-form EAA tablets break a morning fast or spike blood sugar?',
    answer:
      'Because 5 tablets of crystalline free-form EAAs deliver roughly 4–15 calories with zero sugar, zero lactose, and ~99% Net Nitrogen Utilization, minimal amino nitrogen is converted into glucose compared to a 130-calorie whey shake.',
  },
  {
    question: 'Can adults over 40 take EAAs alongside whole-food meals?',
    answer:
      'Yes. Many adults over 40 take 5 tablets 20–30 minutes before brisk walking or resistance training, or between lower-protein meals (such as breakfast or a light lunch) to reach the leucine threshold without adding heavy calories.',
  },
  {
    question: 'What if whey protein causes bloating—does Advanced Amino Formula™ contain dairy?',
    answer:
      'No. Advanced Amino Formula™ is 100% dairy-free, lactose-free, gluten-free, and vegan-sourced via fermentation, eliminating the common digestive triggers found in cow-milk whey concentrates and isolates.',
  },
];
