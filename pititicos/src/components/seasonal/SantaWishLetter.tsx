"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Gift, Sparkles, Send, Heart, Star } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui";
import { waLink } from "@/lib/site";

const AGE_GROUPS = [
  { id: "bebe", label: "Bebê (0 a 2 anos)", emoji: "🍼" },
  { id: "pequenos", label: "3 a 6 anos", emoji: "🧸" },
  { id: "kids", label: "7 a 11 anos", emoji: "🎈" },
  { id: "teens", label: "12 a 16 anos", emoji: "✨" },
];

const FOR_WHO = [
  { id: "menina", label: "Menina", emoji: "🎀" },
  { id: "menino", label: "Menino", emoji: "🚀" },
  { id: "irmaos", label: "Irmãos / Família", emoji: "💛" },
];

const OCCASIONS = [
  {
    id: "ceia",
    label: "Look Mágico para a Ceia de Natal",
    tag: "Vermelho, Dourado & Clássicos",
  },
  {
    id: "reveillon",
    label: "Look Branco / Ano Novo",
    tag: "Leveza & Brilho para a Virada",
  },
  {
    id: "presente",
    label: "Presente Especial na Árvore",
    tag: "Conjuntos, Calçados & Mimos",
  },
  {
    id: "completo",
    label: "Combo Completo (Natal + Passeios)",
    tag: "Roupas + Calçado + Acessório",
  },
];

export function SantaWishLetter() {
  const [selectedWho, setSelectedWho] = useState(FOR_WHO[0].id);
  const [selectedAge, setSelectedAge] = useState(AGE_GROUPS[1].id);
  const [selectedOccasion, setSelectedOccasion] = useState(OCCASIONS[0].id);
  const [childName, setChildName] = useState("");

  const whoObj = FOR_WHO.find((w) => w.id === selectedWho) ?? FOR_WHO[0];
  const ageObj = AGE_GROUPS.find((a) => a.id === selectedAge) ?? AGE_GROUPS[1];
  const occasionObj = OCCASIONS.find((o) => o.id === selectedOccasion) ?? OCCASIONS[0];

  const buildSantaMessage = () => {
    const namePart = childName.trim() ? ` para *${childName.trim()}*` : "";
    return (
      `Ho ho ho! 🎄✨ Montei minha *Cartinha de Natal da Pititicos* pelo site!\n\n` +
      `👧👦 *Para:* ${whoObj.label}${namePart}\n` +
      `🎂 *Fase/Idade:* ${ageObj.label}\n` +
      `🎁 *O que procuro:* ${occasionObj.label}\n\n` +
      `Podem me mostrar as opções mais lindas disponíveis na loja?`
    );
  };

  return (
    <section
      id="especial-natal"
      className="relative py-16 sm:py-22 lg:py-26 overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FAEEE9] to-[#FDF7F2]"
    >
      {/* Warm Festive Glow Blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-12 w-80 h-80 rounded-full bg-[#B31E2C]/10 blur-[90px]" />
        <div className="absolute -right-20 bottom-10 w-96 h-96 rounded-full bg-[#D49424]/15 blur-[100px]" />
        <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#195638]/6 blur-[120px]" />
      </div>

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] items-center gap-10 lg:gap-14">
          {/* ── Left Column: Storytelling & Festive Charm ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55 }}
            className="flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#195638] text-amber-200 text-xs font-bold uppercase tracking-wider shadow-sm">
              <Sparkles size={13} className="text-amber-300" />
              <span>Oficina de Looks da Pititicos</span>
            </div>

            <h2 className="mt-4 font-display font-extrabold text-ink text-[clamp(1.9rem,4vw,2.95rem)] leading-[1.08] tracking-tight">
              Monte a{" "}
              <span className="christmas-gold-text">Cartinha de Looks</span>{" "}
              e receba sugestões no WhatsApp!
            </h2>

            <p className="mt-4 font-body text-[15px] sm:text-[17px] leading-relaxed text-muted-fg max-w-xl">
              Sabemos que o fim de ano é corrido! Escolha para quem é o presente, a idade e a ocasião: nossas{" "}
              <strong className="text-purple-deep font-semibold">ajudantes do Papai Noel</strong> separam fotos dos looks mais encantadores no tamanho certinho para você.
            </p>

            {/* 3 Festive Perks */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3.5 w-full">
              {[
                {
                  icon: Gift,
                  title: "Pronto para presentear",
                  desc: "Sacolinhas e embalagens cheias de carinho para colocar embaixo da árvore.",
                  accent: "bg-[#B31E2C]/10 text-[#B31E2C]",
                },
                {
                  icon: Star,
                  title: "Curadoria de 0 a 16 anos",
                  desc: "Do body &ldquo;Meu 1º Natal&rdquo; aos vestidos de festa e conjuntos estilosos.",
                  accent: "bg-[#D49424]/15 text-[#9E690B]",
                },
                {
                  icon: Heart,
                  title: "Troca fácil e sem estresse",
                  desc: "Comprou para dar de presente? A gente facilita a troca na nossa loja física em SJB!",
                  accent: "bg-[#195638]/12 text-[#195638]",
                },
              ].map((perk) => {
                const Icon = perk.icon;
                return (
                  <div
                    key={perk.title}
                    className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/80 backdrop-blur-xs border border-[var(--brand-border)] shadow-2xs"
                  >
                    <div
                      className={`grid place-items-center w-10 h-10 rounded-xl shrink-0 ${perk.accent}`}
                    >
                      <Icon size={19} />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-sm text-ink">
                        {perk.title}
                      </h3>
                      <p
                        className="font-body text-xs sm:text-[13px] text-muted-fg mt-0.5 leading-snug"
                        dangerouslySetInnerHTML={{ __html: perk.desc }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* ── Right Column: Interactive Air-Mail Christmas Letter Card ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            {/* Candy-cane Air-Mail Outer Frame */}
            <div className="p-2 sm:p-2.5 rounded-[28px] sm:rounded-[32px] candy-cane-border shadow-[0_28px_65px_-20px_rgba(120,18,28,0.28)]">
              <div className="relative rounded-[22px] sm:rounded-[26px] bg-[#FFFCF7] p-5 sm:p-7 md:p-8 border border-amber-300/40 overflow-hidden">
                {/* Decorative Stamp Top-Right */}
                <div className="flex items-start justify-between gap-3 pb-4 mb-5 border-b border-dashed border-[#B31E2C]/20">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#195638]">
                      <span>📮 Correio Mágico</span>
                      <span>•</span>
                      <span>Polo Norte → SJB</span>
                    </span>
                    <h3 className="mt-1 font-display font-extrabold text-xl sm:text-2xl text-[#6B101A]">
                      Querida Equipe Pititicos... 🎄
                    </h3>
                  </div>

                  {/* North Pole Postage Stamp */}
                  <div
                    aria-hidden="true"
                    className="shrink-0 w-14 h-16 rounded-lg bg-[#FDF3DF] border-2 border-dashed border-[#D49424] flex flex-col items-center justify-center text-center p-1 shadow-2xs rotate-3"
                  >
                    <span className="text-lg leading-none">🎅</span>
                    <span className="mt-1 font-display font-extrabold text-[8px] uppercase tracking-wider text-[#6B101A] leading-tight">
                      Natal
                      <br />
                      Especial
                    </span>
                  </div>
                </div>

                {/* Step 1: Para quem é? */}
                <div className="space-y-4.5">
                  <div>
                    <label className="block font-display font-bold text-xs uppercase tracking-wider text-[#6B101A] mb-2">
                      1. Para quem vamos escolher o look?
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {FOR_WHO.map((who) => {
                        const active = selectedWho === who.id;
                        return (
                          <button
                            key={who.id}
                            type="button"
                            onClick={() => setSelectedWho(who.id)}
                            className={`cursor-pointer flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-xl font-body font-semibold text-xs sm:text-sm border transition-all ${
                              active
                                ? "bg-[#B31E2C] text-white border-[#B31E2C] shadow-sm scale-[1.01]"
                                : "bg-white text-ink border-[var(--brand-border)] hover:border-[#B31E2C]/40"
                            }`}
                          >
                            <span>{who.emoji}</span>
                            <span className="truncate">{who.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Idade / Fase */}
                  <div>
                    <label className="block font-display font-bold text-xs uppercase tracking-wider text-[#6B101A] mb-2">
                      2. Qual a faixa etária?
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {AGE_GROUPS.map((age) => {
                        const active = selectedAge === age.id;
                        return (
                          <button
                            key={age.id}
                            type="button"
                            onClick={() => setSelectedAge(age.id)}
                            className={`cursor-pointer flex items-center gap-2 px-3 py-2.5 rounded-xl font-body font-semibold text-xs sm:text-[13px] border text-left transition-all ${
                              active
                                ? "bg-[#195638] text-white border-[#195638] shadow-sm"
                                : "bg-white text-ink border-[var(--brand-border)] hover:border-[#195638]/40"
                            }`}
                          >
                            <span className="text-base leading-none">{age.emoji}</span>
                            <span>{age.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 3: Ocasião */}
                  <div>
                    <label className="block font-display font-bold text-xs uppercase tracking-wider text-[#6B101A] mb-2">
                      3. Qual o momento especial?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {OCCASIONS.map((occ) => {
                        const active = selectedOccasion === occ.id;
                        return (
                          <button
                            key={occ.id}
                            type="button"
                            onClick={() => setSelectedOccasion(occ.id)}
                            className={`cursor-pointer flex flex-col items-start p-3 rounded-xl border text-left transition-all ${
                              active
                                ? "bg-[#FDF3DF] border-[#D49424] ring-1 ring-[#D49424]"
                                : "bg-white border-[var(--brand-border)] hover:border-[#D49424]/50"
                            }`}
                          >
                            <span className="font-display font-bold text-xs sm:text-[13px] text-[#6B101A] leading-snug">
                              {occ.label}
                            </span>
                            <span className="mt-0.5 font-body text-[11px] text-muted-fg">
                              {occ.tag}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Optional Name */}
                  <div>
                    <label
                      htmlFor="santa-child-name"
                      className="block font-display font-bold text-xs uppercase tracking-wider text-[#6B101A] mb-1.5"
                    >
                      Nome do(a) pequeno(a){" "}
                      <span className="font-body font-normal lowercase text-muted-fg">
                        (opcional)
                      </span>
                    </label>
                    <input
                      id="santa-child-name"
                      type="text"
                      value={childName}
                      onChange={(e) => setChildName(e.target.value)}
                      placeholder="Ex: Helena, Theo, Sofia..."
                      maxLength={40}
                      className="w-full h-11 px-3.5 rounded-xl bg-white border border-[var(--brand-border)] font-body text-sm text-ink placeholder:text-muted-fg/60 focus:outline-none focus:border-[#B31E2C]"
                    />
                  </div>
                </div>

                {/* Submit CTA to WhatsApp */}
                <div className="mt-6 pt-5 border-t border-dashed border-[#B31E2C]/20 flex flex-col gap-2.5">
                  <a
                    href={waLink(buildSantaMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2.5 w-full h-12 sm:h-13 px-6 rounded-2xl bg-gradient-to-r from-[#B31E2C] via-[#C82535] to-[#9E1824] text-white font-display font-bold text-sm sm:text-base shadow-[0_14px_30px_-10px_rgba(179,30,44,0.6)] hover:brightness-105 transition-all active:scale-[0.98]"
                  >
                    <WhatsAppIcon size={19} />
                    <span>Enviar Cartinha para a Pititicos</span>
                    <Send
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                    />
                  </a>
                  <p className="text-center font-body text-[11px] text-muted-fg">
                    ✨ Abre direto no WhatsApp da loja com o seu pedido preenchido!
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
