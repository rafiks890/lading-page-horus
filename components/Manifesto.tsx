"use client";

import { useEffect, useRef } from "react";

const sentences = [
  ["Quem", "ajuda", "empresas"],
  ["a", "venderem", "mais."],
];

const pilares = [
  { label: "Conteúdos de alta qualidade", icon: "▲" },
  { label: "Estratégias que geram vendas", icon: "◆" },
  { label: "Tráfego pago inteligente", icon: "✺" },
  { label: "Posicionamento e autoridade", icon: "●" },
];

export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>("[data-word]");

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            words.forEach((w, i) => {
              setTimeout(() => {
                w.style.transform = "translateY(0)";
                w.style.opacity = "1";
              }, i * 80);
            });
            obs.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="manifesto"
      className="relative bg-ink px-6 py-32 md:px-12 md:py-48"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 flex items-center gap-4 text-[10px] uppercase tracking-widest2 text-bone/40">
          <span className="h-px w-10 bg-gradient-to-r from-orange to-magenta" />
          02 — Quem Somos
        </div>

        <div ref={ref} className="max-w-5xl">
          {sentences.map((line, i) => (
            <h2
              key={i}
              className="title-display text-[10vw] leading-[0.95] md:text-[7vw]"
            >
              {line.map((word, j) => {
                const isAccent =
                  word === "venderem" ||
                  word === "mais." ||
                  word === "ajuda";
                return (
                  <span
                    key={j}
                    data-word
                    className={`mr-[0.18em] inline-block opacity-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isAccent ? "headline-orange" : "headline-glow"
                    }`}
                    style={{ transform: "translateY(60%)" }}
                  >
                    {word}
                  </span>
                );
              })}
            </h2>
          ))}
        </div>

        <div className="mt-20 grid gap-10 md:grid-cols-3 md:gap-16">
          <p className="text-base leading-relaxed text-bone/75 md:col-span-2">
            A HORUS é uma
            empresa especializada em vídeos e marketing digital, focada em
            ajudar empresas a vender mais através da internet. Combinamos
            produção audiovisual ágil (mobile + drone) com gestão estratégica
            de redes sociais — porque conteúdo bom só vale quando vira venda.
          </p>
          <div className="flex flex-col gap-3 md:col-span-1">
            <div className="text-[10px] uppercase tracking-widest2 text-bone/40">
              Onde estamos
            </div>
            <div className="text-sm text-bone">
              HORUS<br />
              São Paulo · BR<br />
              <span className="text-bone/50">Atendimento Brasil todo</span>
            </div>
          </div>
        </div>

        {/* Pilares */}
        <div className="mt-20">
          <div className="mb-6 text-[10px] uppercase tracking-widest2 text-bone/40">
            Nossos pilares
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {pilares.map((p) => (
              <li
                key={p.label}
                className="cta-primary group flex items-center gap-3 rounded-xl px-5 py-4 text-left text-[12px] uppercase tracking-widest2"
              >
                <span className="text-lg leading-none opacity-90">
                  {p.icon}
                </span>
                <span className="font-semibold leading-snug">{p.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
