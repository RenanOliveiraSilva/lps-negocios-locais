"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { waLink } from "@/lib/site";
import { getActiveTheme, isChristmasTheme } from "@/lib/seasonal-theme";

interface Category {
  id: string;
  name: string;
  description: string;
  christmasDescription: string;
  christmasTag: string;
  image: string;
  span2?: boolean;
}

const categories: Category[] = [
  {
    id: "meninas",
    name: "Meninas",
    description: "Looks delicados, confortáveis e cheios de personalidade.",
    christmasDescription: "Vestidos encantados, brilho suave e conjuntos lindos para a Ceia e Ano Novo.",
    christmasTag: "✨ Festas & Ceia",
    image: "/categories/cat-meninas.png",
  },
  {
    id: "meninos",
    name: "Meninos",
    description: "Peças resistentes e estilosas para brincar sem parar.",
    christmasDescription: "Camisas, bermudas e conjuntos cheios de estilo para celebrar e brincar.",
    christmasTag: "🎄 Estilo de Festa",
    image: "/categories/cat-meninos.png",
  },
  {
    id: "bebes",
    name: "Bebês",
    description: "Tecidos suaves e aconchego para os primeiros momentos.",
    christmasDescription: "A fofura do primeiro Natal com tecidos macios e confortáveis para o colo da família.",
    christmasTag: "🎅 Meu 1º Natal",
    image: "/categories/cat-bebes.png",
    span2: true,
  },
  {
    id: "calcados",
    name: "Calçados",
    description: "Do primeiro passo às grandes descobertas.",
    christmasDescription: "Sandálias, sapatinhos e tênis confortáveis para completar o look de Natal.",
    christmasTag: "🎁 Ótimo Presente",
    image: "/categories/cat-calcados.png",
  },
  {
    id: "acessorios",
    name: "Acessórios",
    description: "Pequenos detalhes que completam cada look.",
    christmasDescription: "Laços natalinos, tiaras, meias e mimos perfeitos para lembrancinhas.",
    christmasTag: "🎀 Mimos & Laços",
    image: "/categories/cat-acessorios.png",
  },
];

export function Categories() {
  const theme = getActiveTheme();
  const isChristmas = isChristmasTheme();

  return (
    <section id="categorias" className="relative py-14 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-xl mb-8 sm:mb-12">
          {/* Eyebrow */}
          <div className="flex items-center gap-2">
            <span className="w-6 h-[1px] bg-apricot" />
            <span className="font-body font-semibold text-[12px] sm:text-[13px] leading-[19.5px] tracking-[0.18em] uppercase text-purple">
              {theme.categories.eyebrow}
            </span>
          </div>

          {/* Title */}
          <h2 className="mt-2.5 sm:mt-3.5 font-display font-bold text-ink text-[clamp(1.75rem,4vw,2.5rem)] leading-tight tracking-tight">
            {theme.categories.title}
          </h2>

          {/* Description */}
          <p className="mt-2.5 sm:mt-3.5 font-body text-[14px] sm:text-[17px] leading-relaxed text-muted-fg">
            {theme.categories.description}
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:gap-6">
          {categories.map((cat, idx) => (
            <motion.a
              key={cat.id}
              href={waLink(theme.categories.waMessageTemplate(cat.name))}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`group relative rounded-2xl sm:rounded-[24px] overflow-hidden bg-lavender shadow-[0_0_0_1px_var(--brand-border)] hover:shadow-[0_20px_40px_-15px_rgba(var(--brand-shadow-rgb),0.35)] transition-all duration-300 block ${
                cat.span2
                  ? "col-span-2 h-[175px] sm:h-[215px] md:h-[225px]"
                  : "col-span-1 h-[215px] xs:h-[230px] sm:h-[225px]"
              }`}
            >
              {/* Background Image */}
              <div className="absolute inset-0 overflow-hidden">
                <Image
                  src={cat.image}
                  alt={`Moda Infantil Pititicos - Categoria ${cat.name} em São Joaquim da Barra`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  sizes={cat.span2 ? "(max-width: 768px) 100vw, 1200px" : "(max-width: 768px) 50vw, 600px"}
                />
              </div>

              {/* Festive Top Pill when Christmas is active */}
              {isChristmas && (
                <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-[#FFFCF7]/92 backdrop-blur-md border border-[#D49424]/45 text-[10px] sm:text-[11px] font-bold text-[#6B101A] shadow-xs">
                  {cat.christmasTag}
                </div>
              )}

              {/* Gradient overlay */}
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300 group-hover:opacity-90"
                style={{
                  background: isChristmas
                    ? "linear-gradient(0deg, rgba(92, 13, 22, 0.9) 0%, rgba(92, 13, 22, 0.28) 52%, rgba(25, 86, 56, 0.05) 100%)"
                    : "linear-gradient(0deg, rgba(81, 36, 94, 0.88) 0%, rgba(81, 36, 94, 0.25) 50%, rgba(81, 36, 94, 0.02) 100%)",
                }}
              />

              {/* Content overlay */}
              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5 md:p-6 flex items-end justify-between gap-2 sm:gap-4 z-10">
                <div className="max-w-[78%] sm:max-w-[80%]">
                  <h3 className="font-display font-bold text-[17px] xs:text-lg sm:text-2xl text-white leading-snug tracking-tight">
                    {cat.name}
                  </h3>
                  <p className="mt-0.5 sm:mt-1 font-body text-[11px] sm:text-[13px] leading-tight sm:leading-relaxed text-white/85 line-clamp-2 sm:line-clamp-none">
                    {isChristmas ? cat.christmasDescription : cat.description}
                  </p>
                </div>

                {/* Arrow Pill Button */}
                <div className="grid place-items-center w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/92 group-hover:bg-white shadow-md shrink-0 transition-transform duration-200 group-hover:scale-110 text-purple">
                  <svg width="14" height="14" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-[17px] sm:h-[17px] transition-transform group-hover:translate-x-0.5">
                    <path d="M3.54175 8.5H13.4584" stroke="currentColor" strokeWidth="1.41667" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M8.5 3.54175L13.4583 8.50008L8.5 13.4584" stroke="currentColor" strokeWidth="1.41667" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
