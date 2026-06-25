import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Mesh background colors
        mesh: {
          1: "#1A2F22", // Deep Forest
          2: "#2A4733", // Rich Pine
          3: "#8BAF8E", // Vibrant Sage
          4: "#C67D4A", // Warm Clay
        },
        // Legacy colors mapped to new system to avoid breaking existing classes before refactor
        ink: "#FFFFFF",
        canvas: "#1A2F22",
        paper: "rgba(255, 255, 255, 0.05)",
        cream: "#FAF7F2",
        sand: "rgba(255, 255, 255, 0.5)",
        clay: "#C67D4A",
        terracotta: "#C67D4A",
        sage: "#8BAF8E",
        bone: "rgba(255, 255, 255, 0.1)",
        charcoal: "#FFFFFF",
        forest: "#1A2F22",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0))',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
        'glass-hover': '0 16px 48px 0 rgba(0, 0, 0, 0.4)',
      },
      animation: {
        'mesh-shift': 'mesh-shift 20s ease-in-out infinite alternate',
      },
      keyframes: {
        'mesh-shift': {
          '0%': { transform: 'scale(1) translate(0, 0)' },
          '100%': { transform: 'scale(1.2) translate(5%, 5%)' },
        }
      }
    },
  },
  plugins: [],
} satisfies Config;
