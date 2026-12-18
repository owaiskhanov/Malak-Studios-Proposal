import { useState } from 'react';
import { PackageCard } from './components/PackageCard';
import {
  AGENCY_BRAND,
  CLIENT_BRAND,
  PACKAGES,
  POST_PLAN_SEO_MONTHLY_INR,
  formatInr,
} from './utils/proposal';

export default function App() {
  const [logoError, setLogoError] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#F6F4EF] text-[#0E2635] flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 architectural-grid-light opacity-75"
      />
      <div
        aria-hidden="true"
        className="animate-ambient-drift pointer-events-none fixed -top-40 left-1/2 h-[480px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(196,174,140,0.22)_0%,rgba(246,244,239,0)_70%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-6 py-6 md:py-8 gap-6">
        <header className="animate-fade-slide flex flex-col gap-4 border-b border-[#0E2635]/12 pb-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="animate-subtle-float relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[#0E2635]/20 bg-[#0E2635] shadow-[0_8px_24px_rgba(14,38,53,0.16)]">
              {!logoError ? (
                <img
                  src={CLIENT_BRAND.logoSrc}
                  alt="Regenerated Malak Studios architectural logo"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-[10px] font-semibold text-[#D6C7B2]">
                  MALAK
                </div>
              )}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5B6778]">
                <span className="font-semibold text-[#0E2635]">{CLIENT_BRAND.name}</span>
                <span aria-hidden="true">·</span>
                <span>{CLIENT_BRAND.location}</span>
                <span aria-hidden="true">·</span>
                <span>{CLIENT_BRAND.discipline}</span>
              </div>

              <h1 className="mt-0.5 text-xl md:text-2xl font-semibold tracking-tight text-[#0E2635]">
                3-Month Growth Plan{' '}
                <span className="font-serif italic font-medium text-[#7B6443] text-[1.35rem] md:text-[1.6rem]">
                  — &ldquo;{CLIENT_BRAND.tagline}&rdquo;
                </span>
              </h1>

              <p className="mt-0.5 text-xs text-[#5B6778]">
                {CLIENT_BRAND.specialties.join(' · ')}
              </p>
            </div>
          </div>

          <div className="text-left md:text-right shrink-0">
            <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E2635]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 text-[#8A724E] shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z" />
              </svg>
              <span>{AGENCY_BRAND.name}</span>
            </div>
            <p className="mt-0.5 text-xs text-[#4A5768]">
              <a
                href={`mailto:${AGENCY_BRAND.email}`}
                className="hover:text-[#0E2635] underline decoration-[#0E2635]/20 underline-offset-2 transition-colors"
              >
                {AGENCY_BRAND.email}
              </a>
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              <a
                href={`https://wa.me/${AGENCY_BRAND.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0E2635] underline decoration-[#0E2635]/20 underline-offset-2 transition-colors"
              >
                {AGENCY_BRAND.whatsappDisplay}
              </a>
            </p>
          </div>
        </header>

        <main className="flex flex-1 items-center">
          <div className="grid w-full grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-7">
            {PACKAGES.map((pkg, index) => (
              <PackageCard key={pkg.id} pkg={pkg} delayMs={index * 110} />
            ))}
          </div>
        </main>

        <footer className="animate-fade-slide rounded-2xl border border-[#0E2635]/12 bg-white/85 px-5 py-4 md:px-6 shadow-[0_8px_24px_rgba(14,38,53,0.04)]">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between text-xs">
            <p className="font-semibold text-[#0E2635]">
              3-Month Growth Plan{' '}
              <span className="mx-2 font-normal text-[#0E2635]/30" aria-hidden="true">
                |
              </span>
              <span className="font-medium text-[#7B6443]">
                After 3 months: If SEO continues, SEO is {formatInr(POST_PLAN_SEO_MONTHLY_INR)}/-
                per month.
              </span>
            </p>

            <p className="text-[#5B6778]">
              {AGENCY_BRAND.name} · {AGENCY_BRAND.address} · {AGENCY_BRAND.instagram}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
