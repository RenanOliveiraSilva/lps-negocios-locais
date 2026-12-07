"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, MapPin, TreePine, Gift } from "lucide-react";
import Image from "next/image";
import { PrimaryButton, GhostButton, WhatsAppIcon } from "./ui";
import { waLink, BUSINESS, REAL_PHOTOS } from "@/lib/site";
import { getActiveTheme, isChristmasTheme } from "@/lib/seasonal-theme";
import { HangingOrnament } from "./seasonal/FestiveDecorations";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const theme = getActiveTheme();
  const isChristmas = isChristmasTheme();

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease },
  });

  /* ---- pointer-driven 3D tilt for the composition ---- */
  const tiltRef = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotX = useSpring(useTransform(py, [0, 1], [5, -5]), { stiffness: 120, damping: 18 });
  const rotY = useSpring(useTransform(px, [0, 1], [-7, 7]), { stiffness: 120, damping: 18 });
  const glareBg = useTransform(
    px,
    (v) => `radial-gradient(60% 50% at ${15 + v * 70}% 0%, rgba(255,255,255,0.55), transparent 70%)`,
  );

  const handleMove = (e: React.MouseEvent) => {
    if (reduce || !tiltRef.current) return;
    const r = tiltRef.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const handleLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <section
      id="inicio"
      className={`relative overflow-hidden min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-5rem)] lg:h-screen flex items-center pb-8 sm:pb-10 ${
        theme.announcement
          ? "pt-28 sm:pt-30 lg:pt-30 lg:max-h-[910px] xl:max-h-[960px]"
          : "pt-16 sm:pt-20 lg:pt-20 lg:max-h-[850px] xl:max-h-[920px]"
      }`}
    >
      {/* Soft organic background blurs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-10 h-[360px] w-[360px] sm:h-[440px] sm:w-[440px] rounded-full bg-lavender blur-[80px] sm:blur-[90px]" />
        <div
          className={`absolute -right-20 sm:right-[-10%] top-40 h-[360px] w-[360px] sm:h-[480px] sm:w-[480px] rounded-full blur-[90px] sm:blur-[120px] ${
            isChristmas ? "bg-[#FBE5BA]/70" : "bg-[#f7ecdf]"
          }`}
        />
        {isChristmas && (
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 h-[260px] w-[460px] rounded-full bg-[#195638]/8 blur-[110px]" />
        )}
      </div>

      {/* Hanging Christmas Ornaments on Top Corners (Desktop) */}
      {isChristmas && (
        <div aria-hidden className="hidden xl:block pointer-events-none">
          <HangingOrnament
            color="#B31E2C"
            className="absolute top-24 left-10 z-10 opacity-90"
          />
          <HangingOrnament
            color="#195638"
            className="absolute top-22 right-14 z-10 opacity-90 [animation-delay:1.2s]"
          />
        </div>
      )}

      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 my-auto">
        <div
          className="grid items-center lg:grid-cols-[1.1fr_0.9fr] xl:grid-cols-[560px_430px] justify-between"
          style={{ gap: "24px clamp(20px, 4vw, 120px)" }}
        >
          {/* ── Left Column: Copy & CTAs ── */}
          <div className="w-full max-w-xl mx-auto lg:mx-0 flex flex-col items-start">
            {/* Eyebrow badge */}
            <motion.span
              {...rise(0.05)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs sm:text-[13px] font-semibold backdrop-blur shadow-xs ${
                isChristmas
                  ? "border border-[#D49424]/45 bg-[#FFF9ED]/90 text-[#6B101A]"
                  : "border border-[var(--brand-border)] bg-white/80 text-purple-deep"
              }`}
            >
              {isChristmas ? (
                <TreePine size={13} className="text-[#195638] shrink-0" />
              ) : (
                <MapPin size={13} className="text-purple shrink-0" />
              )}
              <span>{theme.hero.eyebrow}</span>
            </motion.span>

            {/* Heading 1 */}
            <motion.h1
              {...rise(0.12)}
              className="mt-3 sm:mt-3.5 w-full font-display font-extrabold leading-[1.04] tracking-tight text-ink text-[clamp(2rem,4.2vw,4.1rem)]"
            >
              {theme.hero.titleLine1}
              <br />
              <span className={isChristmas ? "christmas-gold-text" : "text-purple"}>
                {theme.hero.titleHighlight}
              </span>
              <span className="sr-only"> — Pititicos Moda Infantil em São Joaquim da Barra</span>
            </motion.h1>

            {/* Paragraph */}
            <motion.p
              {...rise(0.2)}
              className="mt-3 sm:mt-4 max-w-md text-[14px] sm:text-[15px] xl:text-[16px] leading-relaxed text-muted-fg"
            >
              {theme.hero.description}
            </motion.p>

            {/* Action buttons */}
            <motion.div {...rise(0.28)} className="mt-5 sm:mt-6 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <PrimaryButton href="#novidades" className="w-full sm:w-auto h-11 sm:h-12 px-5 sm:px-6 text-sm sm:text-base">
                {isChristmas && <Gift size={17} className="shrink-0 text-amber-200" />}
                <span>{theme.hero.primaryCtaLabel}</span>
                <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
              </PrimaryButton>
              <GhostButton
                href={waLink(theme.hero.waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto h-11 sm:h-12 px-5 sm:px-6 text-sm sm:text-base"
              >
                <WhatsAppIcon size={17} className="text-purple shrink-0" />
                <span>{theme.hero.secondaryCtaLabel}</span>
              </GhostButton>
            </motion.div>

            {/* Location and Feature Tags */}
            <motion.div {...rise(0.36)} className="mt-5 sm:mt-6 flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2 w-full">
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-purple-deep">
                <MapPin size={15} className="text-purple shrink-0" />
                <span>{BUSINESS.city}</span>
              </span>
              <span className="hidden sm:block h-3.5 w-px bg-[var(--brand-border)]" />
              <ul className="flex flex-wrap items-center gap-x-3.5 sm:gap-x-4 gap-y-1 text-xs sm:text-[13px] text-muted-fg">
                {theme.hero.featureTags.map((t) => (
                  <li key={t} className="inline-flex items-center gap-1.5">
                    <span
                      className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                        isChristmas ? "bg-[#195638]" : "bg-apricot"
                      }`}
                      aria-hidden
                    />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* ── Right Column: Showcase Card ── */}
          <div className="relative w-full max-w-[320px] xs:max-w-[360px] sm:max-w-[390px] lg:max-w-[380px] xl:max-w-[420px] mx-auto lg:mx-0 [perspective:1400px]">
            <motion.div
              ref={tiltRef}
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease }}
              style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
              className="relative cursor-pointer select-none"
            >
              {/* Organic blob backdrop */}
              <div
                aria-hidden
                className={`absolute -right-4 -top-4 sm:-right-5 sm:-top-5 h-[88%] w-[88%] hidden sm:block pointer-events-none ${
                  isChristmas ? "bg-[#FBEAD1]" : "bg-lavender"
                }`}
                style={{ borderRadius: "46% 54% 58% 42% / 42% 46% 54% 58%", transform: "translateZ(-50px)" }}
              />
              <div
                aria-hidden
                className={`absolute -left-6 -top-3 h-40 w-40 sm:h-48 sm:w-48 rounded-full blur-[50px] sm:blur-[65px] pointer-events-none ${
                  isChristmas ? "bg-[#D49424]/45" : "bg-[#f4c58a]/40"
                }`}
                style={{ transform: "translateZ(-30px)" }}
              />

              {/* Floating Festive Ribbon Tag (Christmas Only) */}
              {theme.hero.floatingTag && (
                <div
                  style={{ transform: "translateZ(55px)" }}
                  className="absolute -top-3 -left-3 sm:-left-5 z-20 flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#FFFCF7] border border-[#D49424]/60 shadow-[0_12px_28px_-8px_rgba(120,18,28,0.28)]"
                >
                  <span className="grid place-items-center w-8 h-8 rounded-xl bg-[#195638] text-amber-300 text-base">
                    🎄
                  </span>
                  <div className="leading-tight">
                    <p className="font-display font-extrabold text-xs text-[#6B101A]">
                      {theme.hero.floatingTag.title}
                    </p>
                    <p className="font-body text-[10px] font-medium text-muted-fg">
                      {theme.hero.floatingTag.subtitle}
                    </p>
                  </div>
                </div>
              )}

              {/* Main Showcase Frame */}
              <div
                className={`relative overflow-hidden rounded-2xl sm:rounded-[28px] lg:rounded-[32px] bg-purple-deep shadow-[0_25px_50px_-20px_rgba(var(--brand-shadow-rgb),0.4)] sm:shadow-[0_35px_70px_-30px_rgba(var(--brand-shadow-rgb),0.45)] ${
                  isChristmas ? "ring-2 ring-[#D49424]/50" : "ring-1 ring-black/5"
                }`}
                style={{ transform: "translateZ(25px)" }}
              >
                <div className="relative aspect-[4/4.9] w-full overflow-hidden">
                  <Image
                    src={REAL_PHOTOS.storefront}
                    alt="Fachada da loja Pititicos em São Joaquim da Barra ao entardecer"
                    fill
                    className="object-cover object-[center_38%]"
                    priority
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 380px, 420px"
                  />
                </div>

                {/* Tonal gradient overlay (subtle bottom edge only on Christmas) */}
                <div
                  aria-hidden
                  className={
                    isChristmas
                      ? "pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-black/65 via-black/20 to-transparent"
                      : "pointer-events-none absolute inset-0 bg-gradient-to-t from-purple-deep/90 via-purple-deep/15 to-transparent"
                  }
                />

                {/* Dynamic glare highlight */}
                {!reduce && (
                  <motion.div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-60 mix-blend-soft-light hidden sm:block"
                    style={{ background: glareBg }}
                  />
                )}

                {/* Caption overlay at the bottom */}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5 z-10">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.16em] text-white/85">
                      <span className="h-px w-4 sm:w-5 bg-apricot" /> {theme.hero.cardEyebrow}
                    </span>
                    <p className="mt-0.5 flex items-center gap-1.5 font-display text-sm sm:text-base font-bold text-white">
                      <MapPin size={15} className="text-apricot shrink-0" />
                      <span>{BUSINESS.city}</span>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
