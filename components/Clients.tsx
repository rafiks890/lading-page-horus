"use client";

import { useState } from "react";

const logos = [
  "ATELIER NORTE",
  "VEGA IMOBILIÁRIA",
  "MIRA COSMÉTICOS",
  "PAMPA OUTDOOR",
  "AURORA RECORDS",
  "FESTIVAL OURO PRETO",
  "CAFÉ ESTAÇÃO",
  "OCEANO RESORT",
  "NOVA RÁDIO",
  "ESTÚDIO LUME",
];

const testimonials = [
  {
    before: "A ",
    after:
      " entregou em uma semana o que outras prometiam em um mês. Os reels viralizaram e as vendas dispararam.",
    name: "Camila Furtado",
    role: "Head de Marketing · Atelier Norte",
  },
  {
    before:
      "Profissionalismo, agilidade e olhar criativo. O plano social mudou totalmente o posicionamento da nossa marca.",
    after: "",
    name: "Rafael Mendes",
    role: "Diretor · Pampa Outdoor",
  },
  {
    before: "Em três meses fechando com a ",
    after:
      " o feed virou uma vitrine. A captação por mobile + drone economiza muito sem perder qualidade.",
    name: "Beatriz Holanda",
    role: "CMO · Mira Cosméticos",
  },
];

export default function Clients() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative bg-ink py-32 md:py-48">
      <div className="mb-20 px-6 md:px-12">
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-6 flex items-center gap-4 text-[10px] uppercase tracking-widest2 text-bone/40">
            <span className="h-px w-10 bg-gradient-to-r from-orange to-magenta" />
            06 — Quem confia
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden border-y border-magenta/20 py-10">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-transparent to-ink z-10" />
        <div className="marquee-track gap-16">
          {[...logos, ...logos].map((logo, i) => (
            <div
              key={i}
              className="flex shrink-0 items-center gap-16 text-bone/45"
            >
              <span className="title-display whitespace-nowrap text-3xl md:text-5xl">
                {logo}
              </span>
              <span className="text-orange">●</span>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="mt-32 px-6 md:px-12">
        <div className="mx-auto grid max-w-[1600px] gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="title-display text-5xl leading-none md:text-7xl">
              <span className="headline-glow">O QUE</span>{" "}
              <span className="headline-orange">DIZEM</span>
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-bone-muted">
              Mais de 80 marcas confiam na HORUS para crescer suas redes
              e vender mais pela internet.
            </p>
            <div className="mt-10 flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  data-cursor="ver"
                  onClick={() => setActive(i)}
                  className={`h-1 transition-all duration-500 ${
                    active === i
                      ? "w-12 bg-gradient-to-r from-orange to-magenta"
                      : "w-6 bg-bone/20"
                  }`}
                  aria-label={`Depoimento ${i + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="md:col-span-8">
            <div className="relative min-h-[280px]">
              {testimonials.map((t, i) => (
                <blockquote
                  key={i}
                  className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    active === i
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0"
                  }`}
                >
                  <span className="brush-horus block text-7xl leading-none md:text-9xl">
                    &ldquo;
                  </span>
                  <p className="mt-2 max-w-3xl text-2xl leading-snug text-bone md:text-4xl">
                    {t.before}
                    {t.after ? (
                      <img
                        src="/logo-horus-escrita.svg"
                        alt="HORUS"
                        className="inline-block h-7 w-auto align-middle holo-outline md:h-10"
                      />
                    ) : null}
                    {t.after}
                  </p>
                  <footer className="mt-10 flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-widest2 text-bone/60">
                    <span className="block h-px w-10 bg-orange" />
                    <span className="text-bone">{t.name}</span>
                    <span>—</span>
                    <span>{t.role}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
