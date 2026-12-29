import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CaloVietHealthOrbitSvg } from './ui/HealthOrbitArt';
import { BentoPanel, BrandLogoMark } from './ui/Primitives';

export interface AuthValueCard {
  tag: string;
  title: string;
  body: string;
}

interface AuthShellProps {
  eyebrow: string;
  headline: string;
  description: string;
  valueCards: readonly AuthValueCard[];
  safetyNotes: readonly string[];
  children: ReactNode;
  footerLeft?: ReactNode;
  footerRight?: ReactNode;
}

/**
 * Canonical Auth Shell — CDL v1.3 (Health Bento Space).
 * - Combines Concept B's asymmetric Bento foundation with Concept A's cinematic orbital depth
 *   and the original nutrition-oriented CaloViet Health Orbit.
 * - Desktop: Balanced 6:6 Bento composition with consistent container dimensions across modes.
 * - Mobile: Compact sticky header, form-first single-column layout, zero oversized artwork below form.
 */
export function AuthShell({
  eyebrow,
  headline,
  description,
  valueCards,
  safetyNotes,
  children,
  footerLeft,
  footerRight
}: AuthShellProps) {
  return (
    <div data-testid="auth-shell" className="min-h-screen cv-space-auth text-white flex flex-col">
      {/* Mobile Compact Brand Header (< 1024px) */}
      <header className="lg:hidden sticky top-0 z-20 h-14 border-b border-[#262626] cv-glass-bar px-4 flex items-center justify-between gap-3">
        <Link to="/" className="inline-flex items-center gap-2.5 min-w-0">
          <BrandLogoMark size="sm" />
          <span className="text-[14px] font-semibold tracking-[0.04em] uppercase text-white truncate">
            CaloViet
          </span>
        </Link>
        <Link to="/" className="text-[12.5px] font-medium text-[#B0B0B0] hover:text-white cv-transition">
          ← Trang chủ
        </Link>
      </header>

      <main className="flex-1 flex flex-col justify-center px-4 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-6">
        <div className="mx-auto w-full max-w-[1260px] grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch cv-enter">
          {/* LEFT 6-COL (Desktop Only — Hidden on Mobile to Prevent Oversized Artwork Below Form) */}
          <aside className="hidden lg:grid lg:col-span-6 grid-cols-2 gap-4 content-stretch">
            {/* Primary Cinematic Health Orbit Hero Bento Panel */}
            <BentoPanel
              variant="hero"
              className="col-span-2 p-7 flex flex-col justify-between min-h-[456px]"
            >
              <div className="flex flex-col justify-between h-full gap-3">
                {/* Top Brand Identity Row */}
                <div className="flex items-center justify-between gap-3">
                  <Link to="/" className="inline-flex items-center gap-3">
                    <BrandLogoMark size="md" />
                    <div className="flex items-baseline gap-2">
                      <span className="text-[16px] font-semibold tracking-[0.06em] uppercase text-white">
                        CaloViet
                      </span>
                      <span className="text-[10.5px] font-medium tracking-[0.16em] uppercase text-[var(--color-cv-gold)]">
                        HEALTH SPACE
                      </span>
                    </div>
                  </Link>
                  <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#9E9E9E]">
                    18+ · VIỆT NAM
                  </span>
                </div>

                {/* Original Nutrition-Oriented CaloViet Health Orbit */}
                <div className="relative flex items-center justify-center my-auto">
                  <CaloVietHealthOrbitSvg className="w-[348px] xl:w-[388px] max-w-full h-auto" />
                </div>

                {/* Confident Editorial Brand Lockup */}
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B0B0B0]">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[var(--color-cv-gold)]"
                      aria-hidden="true"
                    />
                    <span>{eyebrow}</span>
                  </div>
                  <h1 className="font-editorial text-[34px] xl:text-[38px] leading-[1.1] font-semibold tracking-[-0.025em] text-white">
                    {headline}
                  </h1>
                  <p className="text-[13.5px] text-[#B0B0B0] max-w-lg leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            </BentoPanel>

            {/* Two Concise, Honest Product-Value Bento Cards */}
            {valueCards.slice(0, 2).map((card) => (
              <BentoPanel
                key={card.title}
                variant="base"
                className="p-4.5 flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <span className="inline-block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--color-cv-gold)]">
                    {card.tag}
                  </span>
                  <p className="text-[13.5px] font-semibold text-white leading-snug">{card.title}</p>
                  <p className="text-[12.5px] text-[#A8A8A8] leading-relaxed">{card.body}</p>
                </div>
              </BentoPanel>
            ))}
          </aside>

          {/* RIGHT 6-COL: Focused Elevated Architectural Auth Form Slab (Full-Width & Form-First on Mobile) */}
          <BentoPanel
            variant="elevated"
            className="lg:col-span-6 p-5 sm:p-7 lg:p-8 lg:min-h-[636px]"
          >
            <div className="flex flex-col justify-between h-full">
              <div className="my-auto py-1">{children}</div>

              <div className="mt-5 pt-4 border-t border-[#262626] space-y-2.5">
                <p className="text-[12px] text-[#9A9A9A] leading-relaxed">
                  {safetyNotes.join(' · ')}
                </p>
                {(footerLeft || footerRight) && (
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#B0B0B0]">
                    <div>{footerLeft}</div>
                    <div>{footerRight}</div>
                  </div>
                )}
              </div>
            </div>
          </BentoPanel>
        </div>
      </main>
    </div>
  );
}
