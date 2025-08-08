/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        superhero: {
          red: "#DC2626",
          blue: "#1E40AF",
          darkBlue: "#1E3A8A",
          lightBlue: "#3B82F6",
          webRed: "#E53E3E",
          webBlue: "#2B6CB0",
          spiderRed: "#C53030",
          spiderBlue: "#2C5282",
        },
      },
      backgroundImage: {
        "superhero-gradient":
          "linear-gradient(135deg, #DC2626 0%, #1E40AF 100%)",
        "hero-gradient":
          "linear-gradient(135deg, #1E3A8A 0%, #DC2626 50%, #1E40AF 100%)",
        "card-gradient": "linear-gradient(145deg, #1E40AF 0%, #DC2626 100%)",
        "skill-gradient":
          "linear-gradient(135deg, #DC2626 0%, #7C3AED 50%, #1E40AF 100%)",
        "web-pattern":
          "radial-gradient(circle at 25% 25%, #DC2626 2px, transparent 2px), radial-gradient(circle at 75% 75%, #1E40AF 2px, transparent 2px)",
        "spider-web":
          "conic-gradient(from 0deg at 50% 50%, #DC2626 0deg, transparent 60deg, #1E40AF 120deg, transparent 180deg, #DC2626 240deg, transparent 300deg)",
        "web-gradient":
          "linear-gradient(45deg, #DC2626 0%, #7C3AED 25%, #1E40AF 50%, #DC2626 75%, #1E40AF 100%)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
