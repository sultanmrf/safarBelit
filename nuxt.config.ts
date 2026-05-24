import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  modules: ["@nuxt/ui", "@nuxt/image", "@pinia/nuxt"],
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
      apiBase: "http://localhost:8000/api",
    },
  },
});
