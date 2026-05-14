"use client";

import { useState } from "react";

type Service = {
  id: string;
  title: string;
  highlight: string;
  description: string;
  audience: string[];
  diferenciais: string[];
  accent: "orange" | "magenta" | "holo";
};

const services: Service[] = [
  {
    id: "01",
    title: "VIDEO MAKER",
    highlight: "MOBILE",
    description:
      "Registramos seu momento especial com vídeos profissionais captados por mobile e drone. Agilidade de produção sem perder qualidade cinematográfica.",
    audience: ["Eventos", "Imóveis", "Comércios"],
    diferenciais: ["Agilidade", "Flexibilidade", "Real Time", "Qualidade"],
    accent: "orange",
  },
  {
    id: "02",
    title: "SOCIAL",
    highlight: "MEDIA",
    description:
      "Seu negócio merece conteúdos de qualidade que faça você se destacar. Cuidamos das suas redes sociais com vídeos e fotos que transmitem profissionalismo, valorizam sua marca e aumentam a sua visibilidade online.",
    audience: ["Empresas", "Comércios", "Profissionais"],
    diferenciais: ["Agilidade", "Flexibilidade", "Destaque", "Qualidade"],
    accent: "magenta",
  },
  {
    id: "03",
    title: "DIGITAL",
    highlight: "MARKETING",
    description:
      "Tráfego pago inteligente, posicionamento de marca e funis que transformam seguidor em cliente. Sua marca onde os clientes estão olhando.",
    audience: ["Tráfego pago", "Estratégia", "Funil"],
    diferenciais: ["ROI", "Performance", "Autoridade", "Vendas"],
    accent: "holo",
  },
];

const accentMap = {
  orange: {
    title: "headline-orange",
    bar: "bg-orange",
    chip: "border-orange/40 text-orange",
  },
  magenta: {
    title: "text-magenta",
    bar: "bg-magenta",
    chip: "border-magenta/40 text-magenta",
  },
  holo: {
    title: "text-holo-cyan",
    bar: "bg-holo-cyan",
    chip: "border-holo-cyan/40 text-holo-cyan",
  },
} as const;

export default function Services() {
  const [hover, setHover] = useState<string | null>(null);

  return (
    <section
      id="servicos"
      className="relative bg-ink px-6 py-32 md:px-12 md:py-48"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-6 flex items-center gap-4 text-[10px] uppercase tracking-widest2 text-bone/40">
              <span className="h-px w-10 bg-gradient-to-r from-orange to-magenta" />
              03 — Nossos Serviços
            </div>
            <h2 className="title-display text-[12vw] leading-none md:text-[7vw]">
              <span className="headline-glow">O QUE</span>{" "}
              <span className="headline-orange">FAZEMOS</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-bone-muted">
            Da gravação à postagem, da estratégia ao tráfego. Operamos como
            braço audiovisual e digital da sua marca.
          </p>
        </div>

        <ul className="border-t border-bone/10">
          {services.map((s) => {
            const a = accentMap[s.accent];
            const isOpen = hover === s.id;
            return (
              <li
                key={s.id}
                data-cursor="expandir"
                onMouseEnter={() => setHover(s.id)}
                onMouseLeave={() => setHover(null)}
                className="group relative cursor-pointer border-b border-bone/10 transition-colors hover:bg-panel/30"
              >
                <div className="flex items-center justify-between gap-6 px-2 py-8 md:px-6 md:py-12">
                  <div className="flex items-baseline gap-6 md:gap-12">
                    <span className="font-mono text-xs text-bone/40">
                      {s.id}
                    </span>
                    <h3
                      className={`title-display text-3xl md:text-6xl transition-all duration-500 ${
                        isOpen ? "translate-x-2" : ""
                      }`}
                    >
                      <span className="headline-glow">{s.title}</span>{" "}
                      <span className={a.title}>{s.highlight}</span>
                    </h3>
                  </div>

                  <div className="hidden items-center gap-2 md:flex">
                    {s.audience.map((t) => (
                      <span
                        key={t}
                        className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-widest2 ${a.chip}`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={`grid transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-2 pb-10 pl-12 md:px-6 md:pb-14 md:pl-24">
                      <p className="max-w-2xl text-base leading-relaxed text-bone-muted">
                        {s.description}
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-widest2 text-bone/60">
                        <span className="text-bone/40 mr-2">
                          Diferenciais ↘
                        </span>
                        {s.diferenciais.map((d) => (
                          <span key={d} className="pill-tag">
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
