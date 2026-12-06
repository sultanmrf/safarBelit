import tailwindcss from "@tailwindcss/vite";

const localApiBase = 'http://localhost:8000/api/v1';
const productionApiBase = 'api/v1';

export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: {
        lang: "fa",
        dir: "rtl",
      },

      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: "#192aea" },

        { name: "robots", content: "index, follow" },
        { name: "apple-mobile-web-app-title", content: "سفر بلیط" },
        { name: "application-name", content: "سفر بلیط" },
      ],

      link: [
        {
          rel: "icon",
          type: "image/x-icon",
          href: "/images/favicon/favicon.ico",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "32x32",
          href: "/images/favicon/favicon-32x32.png",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "16x16",
          href: "/images/favicon/favicon-16x16.png",
        },
        {
          rel: "apple-touch-icon",
          sizes: "180x180",
          href: "/images/favicon/apple-touch-icon.png",
        },
      ],
      titleTemplate: "%s | سفر بلیط",
    },
  },
  routeRules: {
    "/contact-us": {
      prerender: true,
    },
    "/_nuxt/**": {
      headers: { "cache-control": "max-age=31536000, immutable" },
    },
    "/images/**": { headers: { "cache-control": "max-age=2592000" } },
  },
  modules: [
    "@nuxt/ui",
    "@nuxt/image",
    "@pinia/nuxt",
    "@vueuse/nuxt",
    "@nuxtjs/leaflet",
    "@nuxtjs/device",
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
      apiBase: localApiBase,
    },
  },

  image: {
    provider: "none",
  },
});
