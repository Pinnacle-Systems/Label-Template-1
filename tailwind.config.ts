import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0F0D0A",
          light: "#1A1714",
        },
        charcoal: "#2E2C28",
        gold: {
          DEFAULT: "#C9A96E",
          light: "#E8D5B0",
          dark: "#7A5F23",
        },
        cream: {
          DEFAULT: "#F7F3EB",
          dark: "#EDE8DC",
        },
        ivory: "#FAF8F4",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-dm-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        soft: "0 4px 20px rgba(15, 13, 10, 0.06)",
        gold: "0 4px 16px rgba(201, 169, 110, 0.25)",
        "gold-hover": "0 8px 32px rgba(201, 169, 110, 0.35)",
        dark: "0 4px 12px rgba(15, 13, 10, 0.08)",
        "dark-hover": "0 8px 24px rgba(15, 13, 10, 0.14)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 36s linear infinite",
        "marquee-slow": "marquee 48s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
