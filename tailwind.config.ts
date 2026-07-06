import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./constants/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        night: "#05060B",
        ink: "#0B0E17",
        raise: "#10141F",
        line: "rgba(148, 163, 184, 0.12)",
        flux: {
          cyan: "#22D3EE",
          blue: "#5B7CFA",
          violet: "#A855F7",
        },
        body: "#8B93A7",
        bright: "#E7EAF2",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "flux-gradient":
          "linear-gradient(135deg, #22D3EE 0%, #5B7CFA 50%, #A855F7 100%)",
        "radial-fade":
          "radial-gradient(ellipse at center, rgba(91,124,250,0.15), transparent 70%)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        marquee: "marquee 36s linear infinite",
        "pulse-glow": "pulse-glow 3.5s ease-in-out infinite",
        "gradient-shift": "gradient-shift 8s ease infinite",
        "float-slow": "float-slow 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
