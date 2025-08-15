// tailwind.config.js
export default {
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: "hsl(var(--primary))",
        "primary-700": "hsl(var(--primary-700))",
        border: "hsl(var(--border))",
        "border-secondary": "hsl(var(--border-secondary))",
        secondary: "hsl(var(--secondary))",
        "secondary-foreground": "hsl(var(--secondary-foreground))",
        mute: "hsl(var(--mute))",
      },
    },
  },
};
