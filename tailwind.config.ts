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
        luxury: {
          primary: "#0C0702",
          espresso: "#482D09",
          gold: "#A3947C",
          tan: "#D7BFA4",
          accent: "#944F1C",
          "accent-hover": "#A85A24",
          neutral: "#F9F6F2",
          "neutral-warm": "#F5F1EC",
          "neutral-muted": "#8B7D6B",
          "neutral-dark": "#2A2018",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display": ["3rem", { lineHeight: "1.15" }],
        "subheading": ["2rem", { lineHeight: "1.25" }],
        "body": ["1.125rem", { lineHeight: "1.6" }],
      },
      spacing: {
        "section": "96px",
        "card": "24px",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        heroReveal: {
          "0%": { opacity: "0", transform: "scale(1.02) translateY(8px)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(100%)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.7s ease-out forwards",
        "hero-reveal": "heroReveal 1s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "slide-in-right": "slideInRight 0.3s ease-out",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-card-overlay": "linear-gradient(to top, rgba(12,7,2,0.5) 0%, transparent 50%)",
        "gradient-hero": "linear-gradient(to bottom, rgba(12,7,2,0.35) 0%, transparent 45%, rgba(12,7,2,0.2) 100%)",
      },
      boxShadow: {
        soft: "0 2px 24px rgba(12,7,2,0.06)",
        "soft-lg": "0 8px 48px rgba(12,7,2,0.08)",
        card: "0 2px 12px rgba(12,7,2,0.06)",
        "card-hover": "0 12px 40px rgba(12,7,2,0.1)",
      },
      transitionDuration: {
        smooth: "400ms",
      },
    },
  },
  plugins: [],
};

export default config;
