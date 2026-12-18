import { type MouseEvent, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { type ServicePackage, formatInr } from '../utils/proposal';

interface PackageCardProps {
  pkg: ServicePackage;
  delayMs?: number;
}

export function PackageCard({ pkg, delayMs = 0 }: PackageCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y, active: true });
  }

  function handleMouseLeave() {
    setPointer((prev) => ({ ...prev, active: false }));
  }

  return (
    <article
      ref={cardRef}
      data-testid={`package-card-${pkg.id}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={delayMs > 0 ? { animationDelay: `${delayMs}ms` } : undefined}
      className="animate-fade-slide group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#0E2635]/12 bg-white p-7 md:p-8 shadow-[0_14px_40px_rgba(14,38,53,0.06)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#0E2635]/28 hover:shadow-[0_24px_56px_rgba(14,38,53,0.11)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pointer.active ? 1 : 0,
          background: `radial-gradient(460px circle at ${pointer.x}% ${pointer.y}%, rgba(196, 174, 140, 0.14), transparent 65%)`,
        }}
      />

      <div
        aria-hidden="true"
        className="card-sheen-line pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#B89F7A]/70 to-transparent opacity-0 group-hover:opacity-100"
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-semibold tracking-[0.1em] uppercase text-[#8A724E]">
            {pkg.indexLabel}. {pkg.category}
          </span>
          <span className="text-xs font-medium text-[#5B6778] whitespace-nowrap">
            3-Month Plan
          </span>
        </div>

        <h2 className="mt-3.5 text-2xl md:text-[26px] font-semibold tracking-tight text-[#0E2635]">
          {pkg.title}
        </h2>

        <div className="mt-3.5 flex flex-wrap items-baseline gap-2">
          <span className="text-3xl md:text-[40px] leading-none font-semibold tracking-tight text-[#0E2635] font-mono tabular-nums">
            {formatInr(pkg.priceInr)}
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#5B6778]">
            INR
          </span>
          {pkg.complimentaryNote && (
            <span className="text-xs font-medium text-[#8A724E] ml-1">
              · {pkg.complimentaryNote}
            </span>
          )}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#3B4859]">{pkg.description}</p>

        <div className="my-5 h-px bg-[#0E2635]/10" />

        <ul className="space-y-3">
          {pkg.deliverables.slice(0, 4).map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-[#1E2E3E] transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8A724E]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 mt-6 pt-4 border-t border-[#0E2635]/10 flex items-center justify-between gap-4">
        <span className="text-xs font-medium text-[#5B6778]">{pkg.outcomeMetric}</span>
        <span className="text-xs font-mono text-[#0E2635]/70 tabular-nums">
          {pkg.id === 'website-seo' ? 'SEO Complimentary' : 'Meta Ads'}
        </span>
      </div>
    </article>
  );
}
