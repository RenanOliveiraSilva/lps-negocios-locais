"use client";

import { useSyncExternalStore } from "react";
import { Sparkles, ArrowRight, Gift } from "lucide-react";
import { waLink } from "@/lib/site";
import type { SeasonalThemeContent } from "@/lib/seasonal-theme";

function getDaysUntilChristmas(): number {
  const now = new Date();
  const year = now.getFullYear();
  const christmas = new Date(year, 11, 25, 23, 59, 59);
  if (now.getMonth() === 11 && now.getDate() === 25) {
    return 0; // É Natal!
  }
  const target = now > christmas ? new Date(year + 1, 11, 25, 23, 59, 59) : christmas;
  const diffMs = target.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

const emptySubscribe = () => () => {};

export function FestiveTopBanner({
  announcement,
}: {
  announcement: NonNullable<SeasonalThemeContent["announcement"]>;
}) {
  const daysLeft = useSyncExternalStore(
    emptySubscribe,
    getDaysUntilChristmas,
    () => null,
  );

  const countdownLabel =
    daysLeft === null
      ? null
      : daysLeft === 0
        ? "🎄 Feliz Natal!"
        : daysLeft === 1
          ? "⏳ Falta 1 dia para o Natal!"
          : `⏳ Faltam ${daysLeft} dias para o Natal`;

  return (
    <div className="relative z-40 bg-gradient-to-r from-[#0F3823] via-[#8F1622] to-[#0F3823] text-white border-b border-amber-300/25">
      <div className="max-w-[1240px] mx-auto px-3 sm:px-6 lg:px-8 min-h-9 sm:h-10 py-1.5 sm:py-0 flex items-center justify-between gap-2 text-[11px] sm:text-xs font-body">
        {/* Left: Badge + Message */}
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 font-bold uppercase tracking-wider text-[10px] shrink-0">
            <Sparkles size={11} className="text-amber-300" />
            <span>{announcement.badge}</span>
          </span>
          <p className="truncate text-white/95 font-medium">
            {announcement.text}
          </p>
        </div>

        {/* Right: Countdown Pill + CTA */}
        <div className="flex items-center gap-3 shrink-0">
          {countdownLabel && (
            <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/25 text-amber-200 font-semibold border border-white/10">
              {countdownLabel}
            </span>
          )}

          <a
            href={waLink(announcement.waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-amber-200 hover:text-white transition-colors underline underline-offset-2"
          >
            <Gift size={12} className="hidden xs:inline shrink-0" />
            <span>{announcement.ctaLabel}</span>
            <ArrowRight size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}
