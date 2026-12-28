export type Institution = {
  name: string;
  /** Couleur officielle, relevée dans le logo. Toujours lisible sous du texte blanc. */
  color: string;
  logo?: { src: string; width: number; height: number };
};

export const institutions = {
  bnc: {
    name: "Banque Nationale du Canada",
    color: "#DE161D",
    logo: { src: "/logos/bnc.svg", width: 155, height: 50 },
  },
  udem: {
    name: "Université de Montréal",
    color: "#0057AC",
    logo: { src: "/logos/udem.png", width: 710, height: 340 },
  },
  mila: {
    name: "Mila",
    color: "#662E7D",
    logo: { src: "/logos/mila-wordmark.svg", width: 300, height: 88 },
  },
  atempo: {
    name: "Atempo",
    // Sarcelle du logo (#3F898B), légèrement foncé pour le contraste du texte
    color: "#347476",
    logo: { src: "/logos/atempo.png", width: 500, height: 115 },
  },
  orleans: {
    name: "Université d’Orléans",
    color: "#1860A8",
    logo: { src: "/logos/orleans.png", width: 210, height: 190 },
  },
  startupWeekend: {
    name: "Techstars Startup Weekend",
    color: "#000000",
    logo: { src: "/logos/techstars.png", width: 225, height: 225 },
  },
  augustinThierry: {
    name: "Lycée Augustin Thierry",
    color: "#003078",
    logo: { src: "/logos/augustin-thierry.jpg", width: 1240, height: 1200 },
  },
} satisfies Record<string, Institution>;

export type InstitutionId = keyof typeof institutions;

export const getInstitution = (id: InstitutionId): Institution => institutions[id];
