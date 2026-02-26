/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // wlaczamy dark mode poprzez klasę .dark
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        secondary: "hsl(var(--secondary))",
        "secondary-foreground": "hsl(var(--secondary-foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
      },
      boxShadow: {
        brutal: "var(--brutal-shadow)",
        "brutal-hover": "var(--brutal-shadow-hover)",
        "brutal-active": "var(--brutal-shadow-active)",
      },
      borderWidth: {
        brutal: "var(--brutal-border)",
      },
      borderRadius: {
        none: "var(--radius)", // jeśli potrzebujesz override radius
      },
      fontFamily: {
        fraunces: ["Fraunces", "serif"],
        roboto: ["Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};
