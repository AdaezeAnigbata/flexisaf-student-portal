/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "indigo-600": "#0284C7",
        "brand-yellow": "#F59E0B",
        "brand-gray": "#F3F4F6",
        "brand-slate": "#1E293B",
        "brand-green": "#10B981",
        "brand-red": "#EF4444",
      },
    },
  },
  plugins: [],
};
