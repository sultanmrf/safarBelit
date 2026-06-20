import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: {
        dir: "rtl",
        lang: "fa",
      },
    },
  },
  modules: [
    "@nuxt/ui",
    "@nuxt/image",
    "@pinia/nuxt",
    "@vueuse/nuxt",
    "@nuxtjs/leaflet",
  ],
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
  devtools: { enabled: false },
  ui: {
    colorMode: false,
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
    icons: {
      dynamic: false,
    },
  },
  typescript: {
    strict: true,
  },
  runtimeConfig: {
    public: {
      apiBase: "/api",
    },
  },
});
