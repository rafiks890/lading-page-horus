"use client";

import { useState } from "react";

type Pkg = {
  id: string;
  name: string;
  price: string;
  badge?: string;
  bg: string;
  borderClass: string;
  accent: string;
  features: string[];
};

const pacotes: Pkg[] = [
  {
    id: "standart",
    name: "STANDART",
    price: "R$ 750",
    bg: "bg-gradient-standart",
    borderClass: "border-magenta/30",
    accent: "bg-magenta",
    features: [
      "Até 2h de captação",
      "100% focada em vídeo",
      "1 vídeo final (60s)",
      "10 vídeos brutos",
    ],
  },
  {
    id: "extended",
    name: "EXTENDED",
    price: "R$ 1.500",
    badge: "Mais escolhido",
    bg: "bg-gradient-extended",
    borderClass: "border-holo-cyan/40",
    accent: "bg-holo-cyan",
    features: [
      "Até 3h de captação",
      "100% focada em vídeo",
      "1 vídeo final (60s)",
      "20 vídeos brutos",
      "Drone (fachada + entorno)",
    ],
  },
  {
    id: "premium",
    name: "PREMIUM",
    price: "R$ 2.000",
    bg: "bg-gradient-premium",
    borderClass: "border-orange/40",
    accent: "bg-orange",
    features: [
      "Até 6h de captação",
      "100% focada em vídeo",
      "1 vídeo final (60s)",
      "3 vídeos curtos editados",
      "Todos os vídeos brutos",
      "Drone (fachada, entorno + interna)",
    ],
  },
];

const planoSocial = {
  itens: [
    "4 a 6 visitas mensais para captação",
    "Vídeos, fotos, carrosséis, artes e drone",
    "12 a 16 postagens / mês no feed",
    "Planejamento e organização do feed",
    "Foco em visibilidade, posicionamento e marca",
  ],
};

export default function Process() {
  const [tab, setTab] = useState<"video" | "social">("video");

  return (
    <section
      id="pacotes"
      className="relative overflow-hidden bg-ink px-6 py-32 md:px-12 md:py-48"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-magenta/40 to-transparent" />
      <div className="pointer-events-none absolute -left-32 top-1/2 h-[400px] w-[400px] rounded-full bg-magenta/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[400px] w-[400px] rounded-full bg-orange/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1600px]">
        <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-6 flex items-center gap-4 text-[10px] uppercase tracking-widest2 text-bone/40">
              <span className="h-px w-10 bg-gradient-to-r from-orange to-magenta" />
              04 — Pacotes
            </div>
            <h2 className="title-display text-[12vw] leading-none md:text-[7vw]">
              <span className="headline-glow">PACOTES</span>{" "}
              <span className="brush-horus text-[60%]">horus</span>
            </h2>
          </div>

          <div className="flex gap-2 self-start rounded-full border border-bone/15 bg-ink/50 p-1 backdrop-blur-sm">
            <button
              data-cursor="vídeo"
              onClick={() => setTab("video")}
              className={`rounded-full px-5 py-2 text-[11px] uppercase tracking-widest2 transition-all ${
                tab === "video"
                  ? "cta-primary"
                  : "text-bone/60 hover:text-bone"
              }`}
            >
              Vídeo Avulso
            </button>
            <button
              data-cursor="social"
              onClick={() => setTab("social")}
              className={`rounded-full px-5 py-2 text-[11px] uppercase tracking-widest2 transition-all ${
                tab === "social"
                  ? "cta-primary"
                  : "text-bone/60 hover:text-bone"
              }`}
            >
              Plano Social Media
            </button>
          </div>
        </div>

        {tab === "video" ? (
          <>
            <div className="grid gap-6 md:grid-cols-3">
              {pacotes.map((p) => (
                <article
                  key={p.id}
                  data-cursor="contratar"
                  className={`group relative flex flex-col overflow-hidden rounded-2xl border ${p.borderClass} ${p.bg} p-8 transition-transform duration-500 hover:-translate-y-2 hover:shadow-glow-magenta`}
                >
                  {p.badge && (
                    <span className="absolute right-4 top-4 rounded-full bg-holo-cyan px-3 py-1 text-[9px] font-bold uppercase tracking-widest2 text-ink">
                      {p.badge}
                    </span>
                  )}

                  <div
                    className={`mb-4 h-[3px] w-12 ${p.accent} rounded-full`}
                  />
                  <h3 className="title-display text-4xl text-bone md:text-5xl">
                    {p.name}
                  </h3>
                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="title-display text-5xl text-bone">
                      {p.price}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest2 text-bone/60">
                      / projeto
                    </span>
                  </div>

                  <ul className="mt-8 flex flex-1 flex-col gap-3 text-sm text-bone/85">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <span
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${p.accent}`}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contato"
                    className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-bone/30 bg-ink/40 px-5 py-3 text-[11px] uppercase tracking-widest2 text-bone backdrop-blur-sm transition-all hover:border-bone/80 hover:bg-bone/10"
                  >
                    Contratar
                    <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M1 7h12M8 2l5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                    </svg>
                  </a>
                </article>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-bone/10 bg-panel/30 px-6 py-4 text-[11px] uppercase tracking-widest2 text-bone/70 backdrop-blur-sm">
              <span>
                <span className="text-orange">+</span>&nbsp; Hora adicional
                de captação
              </span>
              <span className="title-display text-2xl text-bone">
                R$ 250
              </span>
            </div>
          </>
        ) : (
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="rounded-2xl border border-magenta/30 bg-gradient-standart p-8 lg:col-span-3">
              <h3 className="title-display text-4xl text-bone md:text-5xl">
                PLANO MENSAL
              </h3>
              <p className="mt-3 text-sm text-bone/70">
                Sua marca cuidada do começo ao fim — captação, edição,
                planejamento e postagem.
              </p>

              <ul className="mt-8 grid gap-3 text-sm text-bone/85 sm:grid-cols-2">
                {planoSocial.itens.map((i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-2">
              <div className="flex flex-1 flex-col rounded-2xl border border-orange/40 bg-gradient-premium p-7">
                <span className="text-[10px] uppercase tracking-widest2 text-bone/60">
                  Inicial · 3 meses teste
                </span>
                <span className="title-display mt-2 text-4xl text-bone md:text-5xl">
                  R$ 1.800
                </span>
                <span className="mt-1 text-[10px] uppercase tracking-widest2 text-orange">
                  / mês
                </span>
              </div>

              <div className="flex flex-1 flex-col rounded-2xl border border-holo-cyan/40 bg-gradient-extended p-7">
                <span className="text-[10px] uppercase tracking-widest2 text-bone/60">
                  Após 3 meses teste
                </span>
                <span className="title-display mt-2 text-4xl text-bone md:text-5xl">
                  R$ 2.300
                </span>
                <span className="mt-1 text-[10px] uppercase tracking-widest2 text-holo-cyan">
                  / mês
                </span>
              </div>

              <a
                href="#contato"
                data-cursor="contratar plano"
                className="cta-primary inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-[12px]"
              >
                Quero o plano
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M1 7h12M8 2l5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
