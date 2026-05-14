export type Project = {
  id: string;
  title: string;
  client: string;
  year: string;
  category: "EVENTOS" | "IMÓVEIS" | "COMÉRCIOS" | "SOCIAL MEDIA" | "DRONE";
  poster: string;
  span: "tall" | "wide" | "square";
};

export const projects: Project[] = [
  {
    id: "casa-vega",
    title: "Tour Casa Alta",
    client: "Vega Imobiliária",
    year: "2026",
    category: "IMÓVEIS",
    poster:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    span: "wide",
  },
  {
    id: "luma",
    title: "Lançamento Luminescência",
    client: "Atelier Norte",
    year: "2026",
    category: "COMÉRCIOS",
    poster:
      "https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?auto=format&fit=crop&w=1600&q=80",
    span: "tall",
  },
  {
    id: "vento-norte",
    title: "Drone Vento Norte",
    client: "Pampa Outdoor",
    year: "2025",
    category: "DRONE",
    poster:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80",
    span: "square",
  },
  {
    id: "ritual",
    title: "Reels Ritual",
    client: "Mira Cosméticos",
    year: "2026",
    category: "SOCIAL MEDIA",
    poster:
      "https://images.unsplash.com/photo-1583241800698-9c2e0e7f2e74?auto=format&fit=crop&w=1600&q=80",
    span: "tall",
  },
  {
    id: "mostra",
    title: "Festival Ouro Preto",
    client: "Festival Ouro Preto",
    year: "2025",
    category: "EVENTOS",
    poster:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1600&q=80",
    span: "wide",
  },
  {
    id: "alvorada",
    title: "Alvorada Café",
    client: "Café Estação",
    year: "2026",
    category: "COMÉRCIOS",
    poster:
      "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1600&q=80",
    span: "square",
  },
  {
    id: "fenda",
    title: "Show Fenda",
    client: "Banda Aurora",
    year: "2024",
    category: "EVENTOS",
    poster:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1600&q=80",
    span: "tall",
  },
  {
    id: "marea",
    title: "Maré Alta · Drone",
    client: "Oceano Resort",
    year: "2025",
    category: "DRONE",
    poster:
      "https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?auto=format&fit=crop&w=1600&q=80",
    span: "wide",
  },
];

export const categories = [
  "TODOS",
  "EVENTOS",
  "IMÓVEIS",
  "COMÉRCIOS",
  "SOCIAL MEDIA",
  "DRONE",
] as const;
