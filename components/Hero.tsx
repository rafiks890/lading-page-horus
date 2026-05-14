"use client";

import { useEffect, useRef } from "react";
import HorusMark from "./HorusMark";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!containerRef.current) return;
      const y = window.scrollY;
      const opacity = Math.max(0, 1 - y / 700);
      const translate = y * 0.25;
      containerRef.current.style.opacity = String(opacity);
      containerRef.current.style.transform = `translateY(${translate}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="top"
      className="relative h-[100svh] w-full overflow-hidden bg-ink circuit-bg"
    >
      {/* Glow ambiente */}
      <div className="pointer-events-none absolute -left-32 top-1/3 h-[600px] w-[600px] rounded-full bg-magenta/20 blur-[140px]" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 h-[500px] w-[500px] rounded-full bg-orange/15 blur-[140px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/4 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-holo-cyan/10 blur-[120px]" />

      <div
        ref={containerRef}
        className="relative z-10 flex h-full flex-col justify-between px-6 py-28 md:px-12 md:py-32"
      >
        <div className="flex items-center justify-between text-[10px] uppercase tracking-widest2 text-bone/60">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 animate-blink rounded-full bg-orange" />
            ON AIR · São Paulo / BR
          </div>
          <div>2026 — Reel HORUS</div>
        </div>

        <div className="flex flex-col gap-10">
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest2 text-bone/60">
            <HorusMark className="h-6 w-6 holo-outline" />
            <span>
              <span className="text-magenta">●</span>&nbsp;&nbsp;Vídeos &
              Marketing Digital
            </span>
          </div>

          <h1 className="title-display max-w-[14ch] text-[14vw] md:text-[10vw] lg:text-[8.5vw] leading-[0.88]">
            <span className="headline-glow">VENDA MAIS</span>
            <br />
            <span className="headline-orange">PELA INTERNET</span>
            <br />
            <span className="brush-horus text-[60%] leading-none">com horus</span>
          </h1>

          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <p className="max-w-md text-base leading-relaxed text-bone-muted">
              A HORUS produz vídeos profissionais e cuida das suas redes
              sociais para empresas que querem se destacar e vender mais.
              <span className="block mt-2 text-bone/60 text-sm">
                Conteúdo · Estratégia · Tráfego · Autoridade.
              </span>
            </p>

            <div className="flex flex-wrap items-center gap-6 text-[10px] uppercase tracking-widest2 text-bone/60">
              <div className="flex flex-col gap-1">
                <span className="text-bone/40">Captação</span>
                <span className="title-display text-3xl text-bone headline-glow">
                  Mobile + Drone
                </span>
              </div>
              <div className="hidden h-10 w-px bg-bone/20 md:block" />
              <div className="flex flex-col gap-1">
                <span className="text-bone/40">Postagens / mês</span>
                <span className="title-display text-3xl text-bone">
                  12 — 16
                </span>
              </div>
              <div className="hidden h-10 w-px bg-bone/20 md:block" />
              <div className="flex flex-col gap-1">
                <span className="text-bone/40">A partir de</span>
                <span className="title-display text-3xl text-orange headline-orange">
                  R$ 750
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#pacotes"
              data-cursor="ver pacotes"
              className="cta-primary ring-pulse inline-flex items-center gap-3 rounded-full px-7 py-4 text-[12px]"
            >
              Ver pacotes
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </a>
            <a
              href="#contato"
              data-cursor="falar agora"
              className="pill-tag rounded-full"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-holo-cyan animate-blink" />
              Falar com a HORUS
            </a>
          </div>
        </div>

        <div className="flex items-end justify-between text-[10px] uppercase tracking-widest2 text-bone/50">
          <a
            href="#manifesto"
            data-cursor="rolar"
            className="group flex items-center gap-3"
          >
            <span className="block h-px w-12 bg-bone/40 transition-all group-hover:w-20 group-hover:bg-orange" />
            Role para conhecer
          </a>
          <div className="hidden md:block">01 / 07 · Abertura</div>
        </div>
      </div>
    </section>
  );
}
