import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter, Permanent_Marker } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Loader from "@/components/Loader";
import Navigation from "@/components/Navigation";

const display = Bebas_Neue({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const brush = Permanent_Marker({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-brush",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HORUS FILMS — Vídeos & Marketing Digital | Vendas pela internet.",
  description:
    "HORUS FILMS é especializada em vídeos e marketing digital. Conteúdos de alta qualidade, estratégias que geram vendas, tráfego pago inteligente e posicionamento de marca.",
  metadataBase: new URL("https://horusfilms.com.br"),
  openGraph: {
    title: "HORUS FILMS — Vídeos & Marketing Digital",
    description:
      "Vídeos profissionais por mobile e drone + gestão de redes sociais que vendem.",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0F",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${display.variable} ${sans.variable} ${brush.variable}`}
    >
      <body className="grain vignette bg-ink text-bone">
        <Loader />
        <CustomCursor />
        <SmoothScroll>
          <Navigation />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
