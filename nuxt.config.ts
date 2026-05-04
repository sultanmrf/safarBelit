import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  modules: ["@nuxt/ui", "@nuxt/image"],
  css: [
    "~/assets/css/main.css",
    "swiper/css",
    "swiper/css/pagination",
    "swiper/css/autoplay",
  ],
  compatibilityDate: "2025-07-15",
  vite: {
    plugins: [tailwindcss()],
  },
  devtools: { enabled: true },
  ui: {
    theme: {
      colors: {
        primary: "#192aea",
        secondary: "#0077db",
        mokamel: "#ffb000",
      },
      defaultVariants: {
        color: "primary",
      },
    },
  },
});
