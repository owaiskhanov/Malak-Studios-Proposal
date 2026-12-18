export type PackageId = 'website-seo' | 'performance-marketing';

export interface ServicePackage {
  id: PackageId;
  indexLabel: string;
  category: string;
  title: string;
  priceInr: number;
  billingNote: string;
  complimentaryNote?: string;
  description: string;
  deliverables: string[];
  outcomeMetric: string;
}

export interface GrowthPhase {
  id: string;
  step: string;
  timeframe: string;
  title: string;
  summary: string;
  deliverables: string[];
  seoNote?: string;
}

export interface ProposalSummary {
  selectedIds: PackageId[];
  selectedPackages: ServicePackage[];
  initialTotalInr: number;
  formattedInitialTotal: string;
  includesWebsiteSeo: boolean;
  includesPerformanceMarketing: boolean;
  seoComplimentary: boolean;
  continueSeoAfterThreeMonths: boolean;
  postPlanMonthlySeoInr: number;
  formattedPostPlanMonthlySeo: string;
  planTitle: string;
}

export interface InquiryFormInput {
  clientName: string;
  clientEmail: string;
  projectNotes: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: {
    clientName?: string;
    clientEmail?: string;
  };
}

export const POST_PLAN_SEO_MONTHLY_INR = 5000;
export const PLAN_DURATION_MONTHS = 3;

export const CLIENT_BRAND = {
  name: 'Malak Studios',
  handle: '@malakk.studios',
  discipline: 'Architectural Designer',
  specialties: ['Architecture', 'Interiors', 'Building Landscape'],
  location: 'Canberra',
  tagline: 'Design for the way you live, dream & believe',
  logoSrc: '/src/assets/images/malak_studios_logo_1797576497628.jpg',
  heroImageSrc: '/src/assets/images/canberra_architecture_showcase_1797576501447.jpg',
} as const;

export const AGENCY_BRAND = {
  name: 'Stalite Media',
  tagline:
    'Hyper-targeted growth engines and immersive digital experiences for ambitious brands that demand measurable scale.',
  email: 'Hello@stalite.in',
  whatsappDisplay: '+91 98606 85430',
  whatsappDigits: '919860685430',
  instagram: '@stalite.in',
  instagramUrl: 'https://instagram.com/stalite.in',
  address:
    'Office No. 305, Reliable Business Centre, Oshiwara, Andheri West, Mumbai, Maharashtra 400102',
  values: [
    'OSHIWARA BASED',
    'ZERO AI-SLOP',
    'MEASURABLE ROAS',
    'DIRECT ACCESS',
    'NO LOCKED RETAINERS',
  ],
} as const;

export const PACKAGES: readonly ServicePackage[] = [
  {
    id: 'website-seo',
    indexLabel: '01',
    category: 'Digital Flagship & Organic Search',
    title: 'Website + SEO',
    priceInr: 20000,
    billingNote: 'One-time build · Complimentary SEO included for 3 months',
    complimentaryNote: 'SEO is complimentary with website',
    description:
      'A bespoke, editorial-grade portfolio website engineered for Malak Studios to showcase Canberra architecture, interiors, and landscape projects while capturing qualified residential and commercial inquiries.',
    deliverables: [
      'Custom responsive architectural showcase & project case-study pages',
      'Complimentary technical, on-page & local Canberra SEO foundation',
      'Google Business Profile, Search Console & schema markup setup',
      'High-intent consultation & inquiry capture funnel',
      'Fast page-load optimization and core web vitals tuning',
    ],
    outcomeMetric: 'Search-ready portfolio live in 3 weeks',
  },
  {
    id: 'performance-marketing',
    indexLabel: '02',
    category: 'Paid Acquisition & Lead Flow',
    title: 'Performance Marketing (Meta Ads)',
    priceInr: 15000,
    billingNote: '3-month growth campaign management · Ad spend paid directly to Meta',
    description:
      'Targeted Meta Ads campaigns (Instagram & Facebook) built to position Malak Studios in front of Canberra homeowners, developers, and luxury renovation prospects.',
    deliverables: [
      'Full Meta Ads account structure, audience research & Canberra geo-targeting',
      'Creative direction for architectural reels, carousels & static showcase ads',
      'Meta Pixel, Conversions API (CAPI) & native lead-form integration',
      'Weekly split-testing on hooks, project visuals & cost-per-lead',
      'Transparent fortnightly reporting & consultation booking attribution',
    ],
    outcomeMetric: '3-month continuous acquisition optimization',
  },
] as const;

export const GROWTH_PHASES: readonly GrowthPhase[] = [
  {
    id: 'month-1',
    step: 'Month 01',
    timeframe: 'Weeks 1 – 4',
    title: 'Foundation, Brand Website & Pixel Architecture',
    summary:
      'Launch Malak Studios’ digital flagship with complimentary SEO foundations and install precision Meta tracking before scaling paid reach.',
    deliverables: [
      'Design & launch custom Malak Studios portfolio website (Architecture, Interiors, Landscape)',
      'Configure complimentary technical SEO, Canberra local keywords & Google Search Console',
      'Set up Meta Business Suite, Pixel/CAPI tracking & initial Canberra homeowner ad sets',
    ],
  },
  {
    id: 'month-2',
    step: 'Month 02',
    timeframe: 'Weeks 5 – 8',
    title: 'Campaign Velocity, Creative Testing & Local Search Traction',
    summary:
      'Refine Meta Ads creatives using early lead signals while organic Canberra architectural search terms gain indexing momentum.',
    deliverables: [
      'Launch A/B creative sprints showcasing interiors, exterior renders & built projects',
      'Optimize Meta lead-qualification questions to filter high-budget architectural inquiries',
      'Publish project metadata & local schema to strengthen organic Canberra discovery',
    ],
  },
  {
    id: 'month-3',
    step: 'Month 03',
    timeframe: 'Weeks 9 – 12',
    title: 'Conversion Scaling & Pipeline Consolidation',
    summary:
      'Double down on winning Meta audience cohorts and lock in consistent inbound consultation bookings across search and social.',
    deliverables: [
      'Scale top-performing Meta Ads campaigns with retargeting for website & reel engagers',
      '90-day attribution audit covering cost-per-lead, search rankings & conversion rate',
      'Handover playbook and seamless transition review for ongoing organic SEO',
    ],
  },
  {
    id: 'month-4-plus',
    step: 'Month 04+',
    timeframe: 'Post 3-Month Plan',
    title: 'Optional SEO Continuation',
    summary:
      'After the 3-month complimentary SEO window concludes, Malak Studios can continue monthly organic growth with full flexibility.',
    deliverables: [
      'Ongoing keyword ranking expansion across Canberra & ACT architectural searches',
      'Monthly project page optimization, technical health checks & backlink outreach',
      'No locked retainers — continue month-to-month at ₹5,000/month only if needed',
    ],
    seoNote: 'After 3 months, if SEO continues, SEO is ₹5,000/- per month.',
  },
] as const;

export function formatInr(amount: number): string {
  return `₹${new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}

export function calculateProposalSummary(
  selectedIds: PackageId[],
  continueSeoAfterThreeMonths: boolean
): ProposalSummary {
  const uniqueIds = Array.from(new Set(selectedIds));
  const selectedPackages = PACKAGES.filter((pkg) => uniqueIds.includes(pkg.id));
  const initialTotalInr = selectedPackages.reduce((sum, pkg) => sum + pkg.priceInr, 0);
  const includesWebsiteSeo = uniqueIds.includes('website-seo');
  const includesPerformanceMarketing = uniqueIds.includes('performance-marketing');
  const seoComplimentary = includesWebsiteSeo;
  const activeSeoContinuation = includesWebsiteSeo && continueSeoAfterThreeMonths;
  const postPlanMonthlySeoInr = activeSeoContinuation ? POST_PLAN_SEO_MONTHLY_INR : 0;

  let planTitle = 'No Package Selected';
  if (includesWebsiteSeo && includesPerformanceMarketing) {
    planTitle = 'Complete 3-Month Growth Suite (Website + SEO & Meta Ads)';
  } else if (includesWebsiteSeo) {
    planTitle = 'Website + Complimentary SEO Package';
  } else if (includesPerformanceMarketing) {
    planTitle = 'Performance Marketing (Meta Ads) Package';
  }

  return {
    selectedIds: uniqueIds,
    selectedPackages,
    initialTotalInr,
    formattedInitialTotal: formatInr(initialTotalInr),
    includesWebsiteSeo,
    includesPerformanceMarketing,
    seoComplimentary,
    continueSeoAfterThreeMonths: activeSeoContinuation,
    postPlanMonthlySeoInr,
    formattedPostPlanMonthlySeo: formatInr(postPlanMonthlySeoInr),
    planTitle,
  };
}

export function validateProposalInquiry(input: InquiryFormInput): InquiryValidationResult {
  const errors: InquiryValidationResult['errors'] = {};
  const trimmedName = input.clientName.trim();
  const trimmedEmail = input.clientEmail.trim();

  if (trimmedName.length < 2) {
    errors.clientName = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
    errors.clientEmail = 'Please enter a valid email address.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildProposalMessage(
  summary: ProposalSummary,
  clientName?: string,
  projectNotes?: string
): string {
  const lines: string[] = [
    `Hi Stalite Media team,`,
    ``,
    `We'd like to proceed with the Malak Studios 3-Month Growth Plan:`,
    `Selected Plan: ${summary.planTitle}`,
    `Package Investment: ${summary.formattedInitialTotal} INR`,
  ];

  if (summary.includesWebsiteSeo) {
    lines.push(`• Website + SEO (Complimentary SEO for 3 months): ₹20,000 INR`);
  }
  if (summary.includesPerformanceMarketing) {
    lines.push(`• Performance Marketing (Meta Ads): ₹15,000 INR`);
  }
  if (summary.includesWebsiteSeo) {
    lines.push(
      `• Month 4+ SEO Continuation: ${
        summary.continueSeoAfterThreeMonths
          ? 'Planned at ₹5,000/month after Month 3'
          : 'To be decided after Month 3 (₹5,000/month if continued)'
      }`
    );
  }
  if (clientName && clientName.trim()) {
    lines.push(``, `Name: ${clientName.trim()}`);
  }
  if (projectNotes && projectNotes.trim()) {
    lines.push(`Notes: ${projectNotes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppInquiryUrl(
  summary: ProposalSummary,
  clientName?: string,
  projectNotes?: string
): string {
  const text = buildProposalMessage(summary, clientName, projectNotes);
  return `https://wa.me/${AGENCY_BRAND.whatsappDigits}?text=${encodeURIComponent(text)}`;
}

export function buildMailtoInquiryUrl(
  summary: ProposalSummary,
  clientName?: string,
  projectNotes?: string
): string {
  const subject = `Malak Studios × Stalite Media — ${summary.planTitle}`;
  const body = buildProposalMessage(summary, clientName, projectNotes);
  return `mailto:${AGENCY_BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
