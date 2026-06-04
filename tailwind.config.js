/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // Fluid display scale — a real type jump (clamp) is available out of the box so the
      // build never falls back to a flat text-4xl/text-base hierarchy. The builder adds
      // `colors` and `fontFamily` here from the design brief.
      colors: {
        bg: "#0B0D0F",
        surface: "#14171A",
        text: "#EDEFF1",
        muted: "#8A9097",
        border: "#262B30",
        accent: "#7DDFA6",
        "accent-2": "#5B6CFF",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        body: ['"Inter Tight"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      fontSize: {
        "fluid-base": "clamp(1rem, 0.95rem + 0.3vw, 1.125rem)",
        "fluid-lg": "clamp(1.25rem, 1.1rem + 0.8vw, 1.5rem)",
        "fluid-xl": "clamp(1.5rem, 1.2rem + 1.6vw, 2.25rem)",
        "fluid-2xl": "clamp(2rem, 1.4rem + 3vw, 3.5rem)",
        "fluid-3xl": "clamp(2.5rem, 1.4rem + 5.5vw, 5rem)",
        "fluid-4xl": "clamp(3rem, 1rem + 9vw, 8rem)",
        "fluid-5xl": "clamp(3.5rem, 0.5rem + 13vw, 11rem)",
      },
      maxWidth: {
        measure: "65ch",
      },
    },
  },
  plugins: [],
};
