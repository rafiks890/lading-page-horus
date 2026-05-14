"use client";

import { useRef, useState, type MouseEvent } from "react";
import HorusMark from "./HorusMark";

export default function CTA() {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = buttonRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.3, y: y * 0.3 });
  };

  const onLeave = () => setPos({ x: 0, y: 0 });

  return (
    <section
      id="contato"
      className="relative h-[100svh] overflow-hidden bg-ink circuit-bg"
    >
      {/* Glow ambiente */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[600px] w-[600px] rounded-full bg-magenta/25 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-1/4 h-[600px] w-[600px] rounded-full bg-orange/20 blur-[140px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-holo-cyan/8 blur-[160px]" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center md:px-12">
        <div className="mb-8 flex items-center gap-4 text-[10px] uppercase tracking-widest2 text-bone/60">
          <span className="h-px w-10 bg-orange" />
          07 — Iniciar projeto
          <span className="h-px w-10 bg-magenta" />
        </div>

        <HorusMark className="mb-8 h-16 w-16 holo-outline" />

        <h2 className="title-display text-[14vw] leading-[0.9] md:text-[10vw]">
          <span className="headline-glow">VAMOS FAZER</span>
          <br />
          <span className="headline-orange">VOCÊ VENDER</span>
          <span className="brush-horus ml-3 text-[60%]">mais.</span>
        </h2>

        <p className="mt-10 max-w-md text-base leading-relaxed text-bone-muted">
          Conte sobre o seu negócio. Respondemos em menos de 24 horas com uma
          proposta personalizada e orçamento no WhatsApp.
        </p>

        <a
          ref={buttonRef}
          href="https://wa.me/5511999999999"
          data-cursor="whatsapp"
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
          className="cta-primary ring-pulse mt-14 inline-flex items-center gap-4 rounded-full px-12 py-6 text-sm"
        >
          <span className="h-2 w-2 animate-blink rounded-full bg-white" />
          Falar no WhatsApp
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M1 7h12M8 2l5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>
        </a>

        <div className="mt-12 flex flex-col items-center gap-2 text-[10px] uppercase tracking-widest2 text-bone/50">
          <span>ou envie um e-mail</span>
          <a
            href="mailto:contato@horusfilms.com.br"
            data-cursor="email"
            className="text-bone transition-colors hover:text-orange"
          >
            contato@horusfilms.com.br
          </a>
        </div>
      </div>
    </section>
  );
}
