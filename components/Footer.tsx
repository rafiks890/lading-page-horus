"use client";

import HorusMark from "./HorusMark";

const social = [
  { label: "Instagram", href: "https://instagram.com/horusfilms" },
  { label: "TikTok", href: "https://tiktok.com/@horusfilms" },
  { label: "YouTube", href: "https://youtube.com/@horusfilms" },
  { label: "WhatsApp", href: "https://wa.me/5511999999999" },
];

const sitemap = [
  { label: "Quem Somos", href: "#manifesto" },
  { label: "Serviços", href: "#servicos" },
  { label: "Pacotes", href: "#pacotes" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Contato", href: "#contato" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-magenta/20 bg-ink px-6 py-16 md:px-12 md:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange/60 to-transparent" />

      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#top"
              data-cursor="topo"
              className="group inline-flex items-center gap-3"
            >
              <HorusMark className="h-12 w-12 holo-outline transition-transform duration-700 group-hover:scale-110" />
              <img
                src="/logo-horus-escrita.svg"
                alt="HORUS"
                className="h-12 w-auto holo-outline"
              />
            </a>
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-bone-muted">
              Vídeos profissionais e marketing digital para empresas que
              querem se destacar e vender mais pela internet.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="pill-tag">CONTEÚDO</span>
              <span className="pill-tag">ESTRATÉGIA</span>
              <span className="pill-tag">TRÁFEGO</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="mb-6 text-[10px] uppercase tracking-widest2 text-bone/40">
              Navegação
            </div>
            <ul className="space-y-3">
              {sitemap.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    data-cursor="ir"
                    className="text-sm text-bone/80 transition-colors hover:text-orange"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="mb-6 text-[10px] uppercase tracking-widest2 text-bone/40">
              Social
            </div>
            <ul className="space-y-3">
              {social.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    data-cursor="abrir"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-bone/80 transition-colors hover:text-magenta"
                  >
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="mb-6 text-[10px] uppercase tracking-widest2 text-bone/40">
              Contato
            </div>
            <ul className="space-y-3 text-sm text-bone/80">
              <li>
                <a
                  href="mailto:contato@horusfilms.com.br"
                  data-cursor="email"
                  className="hover:text-orange"
                >
                  contato@horusfilms.com.br
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/5511999999999"
                  data-cursor="whatsapp"
                  className="hover:text-orange"
                >
                  +55 11 99999-9999
                </a>
              </li>
              <li className="text-bone/50">
                São Paulo · BR
                <br />
                Atendimento Brasil todo
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-bone/10 pt-8 text-[10px] uppercase tracking-widest2 text-bone/40 md:flex-row md:items-center md:justify-between">
          <div>
            © 2026 HORUS · Todos os direitos reservados
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#" data-cursor="abrir" className="hover:text-bone">
              Política de privacidade
            </a>
            <a href="#" data-cursor="abrir" className="hover:text-bone">
              Termos
            </a>
            <span className="text-orange">●</span>
            <span>Made with neon in São Paulo</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
