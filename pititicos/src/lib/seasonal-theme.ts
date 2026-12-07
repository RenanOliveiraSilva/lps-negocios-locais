export type SeasonalThemeId =
  | "default"
  | "christmas"
  // Próximas datas comemorativas prontas para escalar!
  | "easter"
  | "children-day"
  | "festa-junina";

/**
 * 🚩 FLAG PRINCIPAL DO TEMA DA PÁGINA
 * Troque aqui para alternar o visual completo da Pititicos:
 * - "default"   -> Página original (Lavanda & Roxo Pititicos)
 * - "christmas" -> Especial Natal Encantado Pititicos 🎄✨
 */
export const ACTIVE_THEME: SeasonalThemeId = "christmas";

export interface SeasonalThemeContent {
  id: SeasonalThemeId;
  name: string;
  themeColorHex: string;
  announcement?: {
    badge: string;
    text: string;
    ctaLabel: string;
    waMessage: string;
  };
  header: {
    showSantaHatOnLogo?: boolean;
    showFairyLights?: boolean;
    seasonBadge?: string;
    waButtonLabel: string;
    waMessage: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleHighlight: string;
    description: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    waMessage: string;
    featureTags: string[];
    cardEyebrow: string;
    cardCaption?: string;
    floatingTag?: {
      title: string;
      subtitle: string;
    };
  };
  trustBar: {
    items: string[];
  };
  categories: {
    eyebrow: string;
    title: string;
    description: string;
    waMessageTemplate: (categoryName: string) => string;
  };
  highlights: {
    eyebrow: string;
    title: string;
    ctaLabel: string;
    waAllMessage: string;
    badgesOverride?: Record<string, string>;
  };
  team: {
    eyebrow: string;
    title: string;
    quote: string;
    ctaLabel: string;
  };
  storeLocation: {
    eyebrow: string;
    title: string;
    subtitle: string;
    photoBadge: string;
  };
  footer: {
    tagline: string;
    seasonGreeting?: string;
  };
}

export const SEASONAL_THEMES: Record<"default" | "christmas", SeasonalThemeContent> = {
  default: {
    id: "default",
    name: "Padrão Pititicos",
    themeColorHex: "#6F397D",
    header: {
      waButtonLabel: "Falar no WhatsApp",
      waMessage: "Olá! Vim pelo site da Pititicos e gostaria de conhecer as novidades.",
    },
    hero: {
      eyebrow: "Moda infantil em São Joaquim da Barra",
      titleLine1: "Pequenos looks.",
      titleHighlight: "Grandes momentos.",
      description:
        "Moda infantil de 0 a 16 anos em São Joaquim da Barra – SP. Roupas, calçados e acessórios selecionados com carinho para acompanhar cada descoberta e momento especial.",
      primaryCtaLabel: "Ver novidades",
      secondaryCtaLabel: "Falar com a Pititicos",
      waMessage: "Olá! Vim pelo site da Pititicos e gostaria de conhecer as novidades.",
      featureTags: ["Moda infantil", "Loja física", "Atendimento WhatsApp"],
      cardEyebrow: "A nossa boutique",
    },
    trustBar: {
      items: [
        "Moda infantil",
        "Atendimento personalizado",
        "Loja física em São Joaquim da Barra",
        "Novidades selecionadas com carinho",
      ],
    },
    categories: {
      eyebrow: "Categorias",
      title: "Para cada fase da infância",
      description: "Encontre peças para acompanhar os pequenos em todos os momentos.",
      waMessageTemplate: (cat) =>
        `Olá! Gostaria de ver as opções de ${cat} disponíveis na Pititicos.`,
    },
    highlights: {
      eyebrow: "Vitrine",
      title: "Os queridinhos da Pititicos 💜",
      ctaLabel: "Ver tudo no WhatsApp",
      waAllMessage: "Olá! Gostaria de ver o catálogo completo de novidades no WhatsApp.",
    },
    team: {
      eyebrow: "Experiência",
      title: "Quem cuida de cada detalhe",
      quote: "“Faça o seu melhor” 💜",
      ctaLabel: "Fale com a nossa equipe",
    },
    storeLocation: {
      eyebrow: "Loja física",
      title: "Vem conhecer a Pititicos",
      subtitle: "A gente te espera em São Joaquim da Barra 💜",
      photoBadge: "Ambiente acolhedor",
    },
    footer: {
      tagline: "Moda infantil escolhida com carinho para acompanhar cada momento especial.",
    },
  },

  christmas: {
    id: "christmas",
    name: "Natal Encantado Pititicos",
    themeColorHex: "#9E1C28",
    announcement: {
      badge: "Natal Pititicos",
      text: "Looks mágicos para a Ceia, Ano Novo e presentes inesquecíveis de 0 a 16 anos!",
      ctaLabel: "Garantir look de Natal",
      waMessage:
        "Ho ho ho! 🎄 Vim pelo site da Pititicos e quero ver as opções de looks e presentes de Natal!",
    },
    header: {
      showSantaHatOnLogo: true,
      showFairyLights: true,
      seasonBadge: "Edição de Natal",
      waButtonLabel: "Looks de Natal",
      waMessage:
        "Olá! 🎄 Vim pelo site da Pititicos e gostaria de ver os looks especiais de Natal e Fim de Ano!",
    },
    hero: {
      eyebrow: "Natal Encantado em São Joaquim da Barra",
      titleLine1: "Pequenos looks.",
      titleHighlight: "Um Natal mágico.",
      description:
        "De 0 a 16 anos: vestidos de festa, conjuntos estilosos, calçados e presentes cheios de encanto para os pequenos brilharem na noite mais esperada do ano.",
      primaryCtaLabel: "Ver vitrine de Natal",
      secondaryCtaLabel: "Pedir ajuda da Mamãe Noel",
      waMessage:
        "Olá! 🎄 Vim pelo site da Pititicos e quero ajuda para escolher looks/presentes de Natal!",
      featureTags: ["Looks de Ceia & Réveillon", "Embalagem para presente", "Atendimento WhatsApp"],
      cardEyebrow: "Boutique em clima de festa",
      floatingTag: {
        title: "Coleção Festas ✨",
        subtitle: "Looks para Ceia & Presentes",
      },
    },
    trustBar: {
      items: [
        "Looks especiais de Natal e Ano Novo",
        "Opções perfeitas para presentear",
        "Loja física em clima natalino em SJB",
        "Consultoria carinhosa pelo WhatsApp",
      ],
    },
    categories: {
      eyebrow: "Especial Fim de Ano",
      title: "Presentes para cada fase da infância",
      description:
        "Do primeiro Natal do bebê ao look cheio de estilo dos maiores: escolha o presente perfeito.",
      waMessageTemplate: (cat) =>
        `Olá! 🎄 Gostaria de ver as opções de Natal em ${cat} disponíveis na Pititicos.`,
    },
    highlights: {
      eyebrow: "Vitrine Mágica de Natal",
      title: "Queridinhos para brilhar nas festas 🎄✨",
      ctaLabel: "Ver catálogo de Natal no WhatsApp",
      waAllMessage:
        "Olá! 🎄 Gostaria de ver o catálogo completo de looks e presentes de Natal no WhatsApp.",
      badgesOverride: {
        "vestido-florzinha": "🎄 Perfeito p/ Ceia",
        "conjunto-aventura": "✨ Look de Festa",
        "body-nuvem": "🎁 Meu 1º Natal",
        "look-descoberta": "🌟 Sugestão Presente",
      },
    },
    team: {
      eyebrow: "Ajudantes do Bom Velhinho",
      title: "Quem prepara cada presente com amor",
      quote: "“Magia em cada pacotinho” 🎄✨",
      ctaLabel: "Escolher presentes com a equipe",
    },
    storeLocation: {
      eyebrow: "Visite nossa loja decorada",
      title: "Vem viver o Natal na Pititicos",
      subtitle: "Nossa loja em São Joaquim da Barra está pronta esperando sua família! 🎄❤️",
      photoBadge: "✨ Loja em clima de Natal",
    },
    footer: {
      tagline:
        "Vestindo sonhos, abraços em família e a magia do Natal dos pequenos de 0 a 16 anos.",
      seasonGreeting: "Boas Festas e um Feliz Natal da família Pititicos! 🎄✨",
    },
  },
};

export function getActiveTheme(): SeasonalThemeContent {
  if (ACTIVE_THEME in SEASONAL_THEMES) {
    return SEASONAL_THEMES[ACTIVE_THEME as keyof typeof SEASONAL_THEMES];
  }
  return SEASONAL_THEMES.default;
}

export function isChristmasTheme(themeId: SeasonalThemeId = ACTIVE_THEME): boolean {
  return themeId === "christmas";
}
