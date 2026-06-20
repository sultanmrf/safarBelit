<template>
  <footer
    class="section-footer bg-[#f9f9f9] rounded-t-3xl border-gray-200 pt-10 pb-4 mt-10"
    dir="rtl"
  >
    <div class="container mx-auto max-w-[1400px] px-4">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-8 pb-2">
        <div
          class="md:col-span-5 flex flex-col items-start text-right lg:border-none border-b border-gray-200 pb-6 lg:pb-0"
        >
          <div class="flex items-center gap-2 mb-4">
            <NuxtImg
              src="/images/logo/logo-type.webp"
              alt="سفر بلیط"
              width="120"
              format="webp"
            />
          </div>
          <p class="text-md leading-8 font-medium">
            سفربلیط فعالیت خود را به عنوان سامانه ای آنلاین برای رزرو هتل، تور و
            ویلا آغاز کرده است؛ تیم کارشناسان حرفه ای سفربلیط آماده‌اند تا شما
            را در تمام مراحل سفر همراهی کنند.
          </p>
        </div>

        <div class="md:col-span-6 grid grid-cols-3 gap-4 lg:ms-6">
          <nav
            v-for="col in footerCols"
            :key="col.title"
            class="flex flex-col items-start"
          >
            <p class="text-md lg:text-lg font-bold text-gray-900 mb-4">
              {{ col.title }}
            </p>
            <ul class="space-y-3">
              <li v-for="item in col.items" :key="item.title">
                <NuxtLink
                  :to="item.link"
                  class="text-sm lg:text-md text-gray-600 hover:text-blue-600 transition-colors"
                  :class="item.class"
                >
                  {{ item.title }}
                </NuxtLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div
        class="border-y border-gray-200 py-6 my-4 flex flex-col md:flex-row items-center justify-around gap-6"
      >
        <div class="flex items-center gap-3 flex-wrap justify-center">
          <div
            v-for="b in trustBadges"
            :key="b.alt"
            class="flex items-center justify-center rounded-xl border border-gray-200 bg-white p-1 shadow-sm w-18 h-18"
          >
            <NuxtImg
              :src="b.src"
              :alt="b.alt"
              class="max-h-full max-w-full object-contain"
              loading="lazy"
            />
          </div>
        </div>

        <div class="flex flex-col md:flex-col items-center gap-4">
          <span class="text-md font-bold"
            >سفربلیط را در شبکه‌های اجتماعی دنبال کنید:</span
          >

          <div class="flex items-center gap-3">
            <div
              class="flex items-center gap-2 border-l-2 border-gray-300 pl-4 ml-2"
            >
              <NuxtImg
                src="/images/logo/logo-type.webp"
                alt="سفر بلیط"
                width="100"
                format="webp"
              />
            </div>

            <div class="flex items-center gap-3">
              <NuxtLink v-for="s in socialLinks" :key="s.label" :to="s.href">
                <NuxtImg
                  :src="s.src"
                  :alt="s.label"
                  class="w-6 h-6 object-contain"
                />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>

      <div class="text-center pt-2">
        <p class="text-[12px] text-gray-500">
          کلیه حقوق وب‌سایت محفوظ و متعلق به شرکت سفربلیط می‌باشد.
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
// داده ها دقیقا مطابق سورس شما
const footerCols = [
  {
    title: "سفر بلیط",
    items: [
      {
        title: "درباره ما",
        link: "/about-us",
        class: "opacity-50 pointer-events-none cursor-not-allowed",
      },
      {
        title: "تماس با ما",
        link: "/contact-us",
        class: "opacity-50 pointer-events-none cursor-not-allowed",
      },
      {
        title: "مجله سفر بلیط",
        link: "/blogs",
        class: "opacity-50 pointer-events-none cursor-not-allowed",
      },
      {
        title: "فرصت‌های شغلی",
        link: "/working",
        class: "opacity-50 pointer-events-none cursor-not-allowed",
      },
    ],
  },
  {
    title: "خدمات",
    items: [
      {
        title: "رزرو هتل",
        link: "/hotels",
        class: "",
      },
      {
        title: "رزرو تور",
        link: "/tours",
        class: "opacity-50 pointer-events-none cursor-not-allowed",
      },
      {
        title: "رزرو ویلا",
        link: "/villas",
        class: "opacity-50 pointer-events-none cursor-not-allowed",
      },
      {
        title: "پشتیبانی",
        link: "/support",
        class: "opacity-50 pointer-events-none cursor-not-allowed",
      },
    ],
  },
  {
    title: "راهنمایی",
    items: [
      {
        title: "چگونه رزرو کنیم؟",
        link: "/help/reserve",
        class: "opacity-50 pointer-events-none cursor-not-allowed",
      },
      {
        title: "چگونه به سفربلیط اعتماد کنیم؟",
        link: "/help/trust",
        class: "opacity-50 pointer-events-none cursor-not-allowed",
      },
      {
        title: "سوالات متداول",
        link: "/faq",
        class: "opacity-50 pointer-events-none cursor-not-allowed",
      },
    ],
  },
];

const socialLinks = [
  {
    label: "Youtube",
    href: "https://www.youtube.com/@SafarBelit",
    src: "/images/icons/youtube.webp",
  },
  {
    label: "Aparat",
    href: "https://www.aparat.com/safarbelit",
    src: "/images/icons/aparat.webp",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/safarbelit",
    src: "/images/icons/linkedin.webp",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/safarbelit",
    src: "/images/icons/instagram.webp",
  },
];

const trustBadges = [
  { alt: "badge-1", src: "/images/etemad/etehadie.webp" },
  { alt: "badge-2", src: "/images/etemad/hoghoogh-mosafer.webp" },
  { alt: "badge-3", src: "/images/etemad/n-etemad.webp" },
  { alt: "badge-4", src: "/images/etemad/raja.webp" },
  { alt: "badge-5", src: "/images/etemad/s-havapeymaei.webp" },
];
</script>
