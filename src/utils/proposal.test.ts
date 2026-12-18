import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PACKAGES,
  POST_PLAN_SEO_MONTHLY_INR,
  buildMailtoInquiryUrl,
  buildWhatsAppInquiryUrl,
  calculateProposalSummary,
  formatInr,
  validateProposalInquiry,
} from './proposal';

test('formatInr formats Indian Rupee figures cleanly with Indian grouping', () => {
  assert.equal(formatInr(20000), '₹20,000');
  assert.equal(formatInr(15000), '₹15,000');
  assert.equal(formatInr(35000), '₹35,000');
  assert.equal(formatInr(5000), '₹5,000');
});

test('PACKAGES defines exact Website+SEO and Performance Marketing pricing', () => {
  assert.equal(PACKAGES.length, 2);
  const webSeo = PACKAGES.find((p) => p.id === 'website-seo');
  const metaAds = PACKAGES.find((p) => p.id === 'performance-marketing');

  assert.ok(webSeo);
  assert.ok(metaAds);
  assert.equal(webSeo.priceInr, 20000);
  assert.equal(metaAds.priceInr, 15000);
  assert.equal(POST_PLAN_SEO_MONTHLY_INR, 5000);
});

test('calculateProposalSummary computes combined 3-month growth suite correctly', () => {
  const summary = calculateProposalSummary(['website-seo', 'performance-marketing'], true);
  assert.equal(summary.initialTotalInr, 35000);
  assert.equal(summary.formattedInitialTotal, '₹35,000');
  assert.equal(summary.seoComplimentary, true);
  assert.equal(summary.continueSeoAfterThreeMonths, true);
  assert.equal(summary.postPlanMonthlySeoInr, 5000);
  assert.equal(summary.formattedPostPlanMonthlySeo, '₹5,000');
});

test('calculateProposalSummary handles Website+SEO only and disables post-plan SEO when unchecked', () => {
  const summary = calculateProposalSummary(['website-seo'], false);
  assert.equal(summary.initialTotalInr, 20000);
  assert.equal(summary.seoComplimentary, true);
  assert.equal(summary.continueSeoAfterThreeMonths, false);
  assert.equal(summary.postPlanMonthlySeoInr, 0);
});

test('calculateProposalSummary handles Performance Marketing only without SEO continuation', () => {
  const summary = calculateProposalSummary(['performance-marketing'], true);
  assert.equal(summary.initialTotalInr, 15000);
  assert.equal(summary.seoComplimentary, false);
  assert.equal(summary.continueSeoAfterThreeMonths, false);
  assert.equal(summary.postPlanMonthlySeoInr, 0);
});

test('validateProposalInquiry rejects empty or malformed fields and accepts valid input', () => {
  const invalid = validateProposalInquiry({
    clientName: 'A',
    clientEmail: 'not-an-email',
    projectNotes: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.clientName);
  assert.ok(invalid.errors.clientEmail);

  const valid = validateProposalInquiry({
    clientName: 'Malak Studios',
    clientEmail: 'studio@malak.com.au',
    projectNotes: 'Start next Monday',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('inquiry URLs encode selected packages and Stalite Media contact targets', () => {
  const summary = calculateProposalSummary(['website-seo', 'performance-marketing'], true);
  const waUrl = buildWhatsAppInquiryUrl(summary, 'Malak', 'Ready for Month 1');
  const mailUrl = buildMailtoInquiryUrl(summary, 'Malak', 'Ready for Month 1');

  assert.ok(waUrl.startsWith('https://wa.me/919860685430?text='));
  assert.ok(decodeURIComponent(waUrl).includes('₹35,000'));
  assert.ok(decodeURIComponent(waUrl).includes('₹5,000/month'));
  assert.ok(mailUrl.startsWith('mailto:Hello@stalite.in?subject='));
});
