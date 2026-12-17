/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Accesibilidad: ningún texto del sitio baja de 14 px (text-xs = text-sm).
      fontSize: {
        xs: ["0.875rem", { lineHeight: "1.25rem" }],
      },
      colors: {
        white: "rgb(var(--c-white) / <alpha-value>)",
        black: "rgb(var(--c-black) / <alpha-value>)",
        neutral: {
          50: "rgb(var(--n-50) / <alpha-value>)",
          100: "rgb(var(--n-100) / <alpha-value>)",
          200: "rgb(var(--n-200) / <alpha-value>)",
          300: "rgb(var(--n-300) / <alpha-value>)",
          400: "rgb(var(--n-400) / <alpha-value>)",
          500: "rgb(var(--n-500) / <alpha-value>)",
          600: "rgb(var(--n-600) / <alpha-value>)",
          700: "rgb(var(--n-700) / <alpha-value>)",
          800: "rgb(var(--n-800) / <alpha-value>)",
          900: "rgb(var(--n-900) / <alpha-value>)",
          950: "rgb(var(--n-950) / <alpha-value>)",
        },
        sky: { 200: "rgb(var(--sky-200) / <alpha-value>)", 300: "rgb(var(--sky-300) / <alpha-value>)", 400: "rgb(var(--sky-400) / <alpha-value>)" },
        // Paleta formal: todos los acentos de color (teal, cian, verde, violeta,
        // rosa) se unifican en azul, para un sitio negro + azul + blanco.
        teal: { 50: "rgb(239 246 255 / <alpha-value>)", 100: "rgb(219 234 254 / <alpha-value>)", 300: "rgb(var(--acc-300) / <alpha-value>)", 400: "rgb(var(--acc-400) / <alpha-value>)", 200: "rgb(191 219 254 / <alpha-value>)", 500: "rgb(59 130 246 / <alpha-value>)", 600: "rgb(37 99 235 / <alpha-value>)", 700: "rgb(29 78 216 / <alpha-value>)", 800: "rgb(30 64 175 / <alpha-value>)", 900: "rgb(30 58 138 / <alpha-value>)", 950: "rgb(23 37 84 / <alpha-value>)" },
        cyan: { 50: "rgb(239 246 255 / <alpha-value>)", 100: "rgb(219 234 254 / <alpha-value>)", 300: "rgb(var(--acc-300) / <alpha-value>)", 400: "rgb(var(--acc-400) / <alpha-value>)", 200: "rgb(191 219 254 / <alpha-value>)", 500: "rgb(59 130 246 / <alpha-value>)", 600: "rgb(37 99 235 / <alpha-value>)", 700: "rgb(29 78 216 / <alpha-value>)", 800: "rgb(30 64 175 / <alpha-value>)", 900: "rgb(30 58 138 / <alpha-value>)", 950: "rgb(23 37 84 / <alpha-value>)" },
        emerald: { 50: "rgb(239 246 255 / <alpha-value>)", 100: "rgb(219 234 254 / <alpha-value>)", 300: "rgb(var(--acc-300) / <alpha-value>)", 400: "rgb(var(--acc-400) / <alpha-value>)", 200: "rgb(191 219 254 / <alpha-value>)", 500: "rgb(59 130 246 / <alpha-value>)", 600: "rgb(37 99 235 / <alpha-value>)", 700: "rgb(29 78 216 / <alpha-value>)", 800: "rgb(30 64 175 / <alpha-value>)", 900: "rgb(30 58 138 / <alpha-value>)", 950: "rgb(23 37 84 / <alpha-value>)" },
        violet: { 50: "rgb(239 246 255 / <alpha-value>)", 100: "rgb(219 234 254 / <alpha-value>)", 300: "rgb(var(--acc-300) / <alpha-value>)", 400: "rgb(var(--acc-400) / <alpha-value>)", 200: "rgb(191 219 254 / <alpha-value>)", 500: "rgb(59 130 246 / <alpha-value>)", 600: "rgb(37 99 235 / <alpha-value>)", 700: "rgb(29 78 216 / <alpha-value>)", 800: "rgb(30 64 175 / <alpha-value>)", 900: "rgb(30 58 138 / <alpha-value>)", 950: "rgb(23 37 84 / <alpha-value>)" },
        purple: { 50: "rgb(239 246 255 / <alpha-value>)", 100: "rgb(219 234 254 / <alpha-value>)", 300: "rgb(var(--acc-300) / <alpha-value>)", 400: "rgb(var(--acc-400) / <alpha-value>)", 200: "rgb(191 219 254 / <alpha-value>)", 500: "rgb(59 130 246 / <alpha-value>)", 600: "rgb(37 99 235 / <alpha-value>)", 700: "rgb(29 78 216 / <alpha-value>)", 800: "rgb(30 64 175 / <alpha-value>)", 900: "rgb(30 58 138 / <alpha-value>)", 950: "rgb(23 37 84 / <alpha-value>)" },
        indigo: { 50: "rgb(239 246 255 / <alpha-value>)", 100: "rgb(219 234 254 / <alpha-value>)", 300: "rgb(var(--acc-300) / <alpha-value>)", 400: "rgb(var(--acc-400) / <alpha-value>)", 200: "rgb(191 219 254 / <alpha-value>)", 500: "rgb(59 130 246 / <alpha-value>)", 600: "rgb(37 99 235 / <alpha-value>)", 700: "rgb(29 78 216 / <alpha-value>)", 800: "rgb(30 64 175 / <alpha-value>)", 900: "rgb(30 58 138 / <alpha-value>)", 950: "rgb(23 37 84 / <alpha-value>)" },
        fuchsia: { 50: "rgb(239 246 255 / <alpha-value>)", 100: "rgb(219 234 254 / <alpha-value>)", 300: "rgb(var(--acc-300) / <alpha-value>)", 400: "rgb(var(--acc-400) / <alpha-value>)", 200: "rgb(191 219 254 / <alpha-value>)", 500: "rgb(59 130 246 / <alpha-value>)", 600: "rgb(37 99 235 / <alpha-value>)", 700: "rgb(29 78 216 / <alpha-value>)", 800: "rgb(30 64 175 / <alpha-value>)", 900: "rgb(30 58 138 / <alpha-value>)", 950: "rgb(23 37 84 / <alpha-value>)" },
        pink: { 50: "rgb(239 246 255 / <alpha-value>)", 100: "rgb(219 234 254 / <alpha-value>)", 300: "rgb(var(--acc-300) / <alpha-value>)", 400: "rgb(var(--acc-400) / <alpha-value>)", 200: "rgb(191 219 254 / <alpha-value>)", 500: "rgb(59 130 246 / <alpha-value>)", 600: "rgb(37 99 235 / <alpha-value>)", 700: "rgb(29 78 216 / <alpha-value>)", 800: "rgb(30 64 175 / <alpha-value>)", 900: "rgb(30 58 138 / <alpha-value>)", 950: "rgb(23 37 84 / <alpha-value>)" },
      },
      fontFamily: {
        sans: [
          "Roboto",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      animation: {
        "edge-run": "edge-run 6s ease-in-out infinite",
        marquee: "marquee var(--duration,40s) linear infinite",
        "marquee-vertical": "marquee-vertical var(--duration,40s) linear infinite",
        "spin-slow": "spin 20s linear infinite",
        "retro-grid": "retro-grid 25s linear infinite",
        "canvas-text-flow": "canvas-text-flow var(--ctf-duration,10s) linear infinite",
        "border-beam": "border-beam calc(var(--duration,6)*1s) infinite linear",
      },
      keyframes: {
        "edge-run": {
          "0%": { transform: "translateX(0)", opacity: "0" },
          "15%": { opacity: "1" },
          "85%": { opacity: "1" },
          "100%": { transform: "translateX(400%)", opacity: "0" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(calc(-100% - var(--gap,1rem)))" },
        },
        "marquee-vertical": {
          from: { transform: "translateY(0)" },
          to: { transform: "translateY(calc(-50% - var(--gap,1rem)))" },
        },
        "retro-grid": {
          from: { backgroundPosition: "0 0" },
          to: { backgroundPosition: "0 64px" },
        },
        "canvas-text-flow": {
          from: { backgroundPosition: "0 0" },
          to: { backgroundPosition: "var(--ctf-travel,240px) 0" },
        },
        "border-beam": {
          "100%": { offsetDistance: "100%" },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
