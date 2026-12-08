import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1a1d24",
        sub: "#6b7280",
        line: "#e9ebf0",
        gold: {
          DEFAULT: "#ffb020",
          dark: "#f08c00",
          soft: "#fff4dc",
        },
        mint: {
          DEFAULT: "#12b886",
          dark: "#0c966d",
          soft: "#e4f8f1",
        },
        coral: "#ff6b5e",
        grape: "#7048e8",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Apple SD Gothic Neo",
          "Pretendard",
          "Malgun Gothic",
          "맑은 고딕",
          "Noto Sans KR",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 2px 10px rgba(26, 29, 36, 0.06)",
        pop: "0 10px 30px rgba(26, 29, 36, 0.14)",
        coin: "0 6px 14px rgba(240, 140, 0, 0.35)",
      },
      keyframes: {
        shake: {
          "0%, 100%": { transform: "translate3d(0,0,0) rotate(0deg)" },
          "20%": { transform: "translate3d(-2px,-3px,0) rotate(-4deg)" },
          "40%": { transform: "translate3d(3px,-1px,0) rotate(4deg)" },
          "60%": { transform: "translate3d(-3px,2px,0) rotate(-3deg)" },
          "80%": { transform: "translate3d(2px,-2px,0) rotate(3deg)" },
        },
        bob: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        coinfly: {
          "0%": { opacity: "0", transform: "translate3d(0,0,0) scale(0.6)" },
          "20%": { opacity: "1", transform: "translate3d(0,-14px,0) scale(1.08)" },
          "100%": { opacity: "0", transform: "translate3d(var(--cx), -92px, 0) scale(0.9)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.9)", opacity: "0.55" },
          "100%": { transform: "scale(1.35)", opacity: "0" },
        },
        spinGlow: {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.85" },
        },
        toast: {
          "0%": { opacity: "0", transform: "translate(-50%, 12px)" },
          "12%, 88%": { opacity: "1", transform: "translate(-50%, 0)" },
          "100%": { opacity: "0", transform: "translate(-50%, -6px)" },
        },
        confetti: {
          "0%": { opacity: "0", transform: "translate3d(0,0,0) rotate(0deg)" },
          "25%": { opacity: "1" },
          "100%": { opacity: "0", transform: "translate3d(var(--cx), -70px, 0) rotate(var(--rot))" },
        },
      },
      animation: {
        shake: "shake 0.5s ease-in-out infinite",
        bob: "bob 2.6s ease-in-out infinite",
        coinfly: "coinfly 900ms ease-out forwards",
        rise: "rise 0.35s ease-out both",
        pulseRing: "pulseRing 1.8s ease-out infinite",
        spinGlow: "spinGlow 1.6s ease-in-out infinite",
        toast: "toast 2.2s ease-in-out forwards",
        confetti: "confetti 1s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
