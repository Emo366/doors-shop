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
        background: "var(--background)",
        "card-background": "var(--card-background)",
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "gradient-from": "var(--gradient-from)",
        "gradient-to": "var(--gradient-to)",
        "border-color": "var(--border-color)",
        "input-background": "var(--input-background)",
        "input-placeholder": "var(--input-placeholder)",
        "accent-primary": "var(--accent-primary)",
        "accent-secondary": "var(--accent-secondary)",
      },
    },
  },
  plugins: [],
};

export default config; 