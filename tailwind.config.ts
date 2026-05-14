import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Base
        ink: "#0A0A0F",
        "ink-deep": "#000000",
        surface: "#14101F",
        // Brand
        magenta: "#C2185B",
        "magenta-dark": "#8E0E4A",
        "magenta-deep": "#6B1A4A",
        orange: "#FF6B35",
        "orange-deep": "#E85A2C",
        // Holográfico
        "holo-cyan": "#A8E6F0",
        "holo-lavender": "#D0CFEE",
        "holo-pink": "#F0C0E0",
        // Painéis
        panel: "#3D2B5C",
        "panel-border": "#5B4380",
        // Texto
        bone: "#FFFFFF",
        "bone-muted": "#B8B5C8",
        "bone-subtle": "#6B6580",
      },
      fontFamily: {
        display: ["var(--font-display)", "Bebas Neue", "Anton", "Impact", "sans-serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        brush: ["var(--font-brush)", "Permanent Marker", "cursive"],
        mono: ["ui-monospace", "SFMono-Regular", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        widest2: "0.32em",
      },
      backgroundImage: {
        "gradient-cta":
          "linear-gradient(90deg, #FF6B35 0%, #E85A2C 35%, #A52766 75%, #6B1A4A 100%)",
        "gradient-headline":
          "linear-gradient(180deg, #FFFFFF 0%, #E8E4FF 100%)",
        "gradient-standart":
          "linear-gradient(135deg, #6B1A4A 0%, #3D1438 100%)",
        "gradient-extended":
          "linear-gradient(135deg, #2A2860 0%, #1A1840 100%)",
        "gradient-premium":
          "linear-gradient(135deg, #6B3520 0%, #2A1810 100%)",
        "gradient-bg":
          "radial-gradient(ellipse at 20% 30%, rgba(255,107,53,0.10) 0%, transparent 55%), radial-gradient(ellipse at 80% 70%, rgba(168,230,240,0.06) 0%, transparent 55%), linear-gradient(180deg, #0A0A0F 0%, #000000 100%)",
      },
      boxShadow: {
        "glow-magenta":
          "0 0 30px rgba(194, 24, 91, 0.5), 0 0 60px rgba(194, 24, 91, 0.25)",
        "glow-orange":
          "0 0 25px rgba(255, 107, 53, 0.45), 0 0 50px rgba(255, 107, 53, 0.2)",
        "glow-cta":
          "0 4px 20px rgba(194, 24, 91, 0.45), 0 0 40px rgba(255, 107, 53, 0.2)",
        "glow-holo":
          "0 0 20px rgba(168, 230, 240, 0.35)",
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        blink: "blink 1.4s ease-in-out infinite",
        shimmer: "shimmer 6s ease-in-out infinite",
        "holo-shift": "holoShift 8s ease-in-out infinite",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.2" },
        },
        shimmer: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        holoShift: {
          "0%, 100%": { filter: "hue-rotate(0deg)" },
          "50%": { filter: "hue-rotate(20deg)" },
        },
        glowPulse: {
          "0%, 100%": {
            textShadow:
              "0 0 10px rgba(255,255,255,0.7), 0 0 30px rgba(194,24,91,0.4)",
          },
          "50%": {
            textShadow:
              "0 0 20px rgba(255,255,255,0.9), 0 0 50px rgba(194,24,91,0.6), 0 0 80px rgba(255,107,53,0.3)",
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
