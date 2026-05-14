"use client";

import { useEffect, useState } from "react";
import HorusMark from "./HorusMark";

const links = [
  { href: "#manifesto", label: "Quem Somos" },
  { href: "#servicos", label: "Serviços" },
  { href: "#pacotes", label: "Pacotes" },
  { href: "#portfolio", label: "Portfólio" },
  { href: "#contato", label: "Contato" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-ink/75 backdrop-blur-md py-3 border-b border-magenta/20"
          : "bg-transparent py-6"
      }`}
    >
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-12">
        <a
          href="#top"
          data-cursor="início"
          className="group flex items-center gap-3"
        >
          <HorusMark className="h-12 w-12 holo-outline transition-transform duration-500 group-hover:scale-110" />
          <img
            src="/logo-horus-escrita.svg"
            alt="HORUS"
            className="h-11 w-auto holo-outline"
          />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                data-cursor="ir"
                className="group relative text-[11px] uppercase tracking-widest2 text-bone/80 transition-colors hover:text-bone"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-orange to-magenta transition-all duration-500 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contato"
          data-cursor="iniciar"
          className="cta-primary ring-pulse hidden items-center gap-2 rounded-full px-5 py-2.5 text-[11px] md:inline-flex"
        >
          <span className="h-1.5 w-1.5 animate-blink rounded-full bg-white" />
          Iniciar projeto
        </a>
      </nav>
    </header>
  );
}
