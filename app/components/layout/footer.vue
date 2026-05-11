<template>
  <footer class="section-footer bg-gray-1 rounded-t-2xl mt-6">
    <UContainer class="section-footer__container p-7 py-6 sm:py-8">
      <div
        class="section-footer__top grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-10"
      >
        <div class="section-footer__brand">
          <div class="section-footer__brand-row flex items-center gap-2">
            <div
              class="section-footer__brand-icon flex size-9 items-center justify-center rounded-lg"
            >
              <NuxtImg
                src="/images/logo/logo-blue.png"
                alt="سفر بلیط"
                width="50"
                height="50"
                format="webp"
                class="object-contain"
              />
            </div>
            <span class="section-footer__brand-title text-xl font-bold">
              سفر بلیط
            </span>
          </div>

          <p class="section-footer__brand-desc mt-4 text-sm leading-7">
            سفربلیط با هدف تسهیل سفر و به‌صرفه‌تر شدن آن، برای هر زمانی که تصمیم
            گرفتید سفر کنید، کارشناسان حرفه‌ای سفربلیط آماده‌اند تا شما را در
            تمام مراحل سفر همراهی کنند.
          </p>
        </div>

        <hr class="border-gray-300 mx-5" />

        <div class="section-footer__col grid grid-cols-3">
          <nav
            v-for="col in footerCols"
            :key="col.title"
            :aria-label="col.title"
          >
            <p class="section-footer__title mb-4 text-base font-bold">
              {{ col.title }}
            </p>
            <ul class="section-footer__list space-y-3">
              <li
                v-for="item in col.items"
                :key="item"
                class="section-footer__item"
              >
                <a
                  href="#"
                  class="section-footer__link inline-flex text-smtransition hover:text-primary text-xs sm:text-sm"
                >
                  {{ item }}
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div
        class="section-footer__social mt-10 border-t border-gray-200 pt-8 text-center"
      >
        <p class="section-footer__social-text mb-4 text-sm">
          سفربلیط را در شبکه‌های اجتماعی دنبال کنید:
        </p>

        <div class="flex justify-center items-center">
          <Logo :size="25" size-text="text-sm" />
           <span class="mx-2">|</span>
          <div class="section-footer__social-list flex justify-center">
            <UButton
              v-for="s in socialLinks"
              :key="s.label"
              :to="s.href"
              variant="ghost"
              color="primary"
              size="sm"
              class="section-footer__social-btn px-2"
              :aria-label="s.label"
            >
              <NuxtImg
                :src="s.src"
                class="section-footer__social-icon size-5"
              />
            </UButton>
          </div>
        </div>
      </div>

      <div
        class="section-footer__trust mt-8 flex flex-wrap justify-center gap-3 sm:gap-4"
      >
        <div
          v-for="b in trustBadges"
          :key="b.alt"
          class="section-footer__trust-item flex items-center justify-center rounded-xl border border-gray-200 bg-white p-2 shadow-sm"
        >
          <NuxtImg
            :src="b.src"
            :alt="b.alt"
            class="section-footer__trust-img h-12 w-12 object-contain sm:h-14 sm:w-14"
            loading="lazy"
          />
        </div>
      </div>

      <div class="section-footer__bottom mt-8 text-center text-xs sm:text-sm">
        کلیه حقوق وب‌سایت محفوظ و متعلق به شرکت سفربلیط می‌باشد.
      </div>
    </UContainer>
  </footer>
</template>

<script setup lang="ts">
import Logo from "../Logo.vue";

const footerCols = [
  {
    title: "سفر بلیط",
    items: ["درباره ما", "تماس با ما", "مجله سفر بلیط", "فرصت‌های شغلی"],
  },
  {
    title: "خدمات",
    items: ["رزرو هتل", "رزرو تور", "رزرو ویلا", "پشتیبانی"],
  },
  {
    title: "راهنمایی",
    items: [
      "چگونه رزرو کنیم؟",
      "چگونه به سفربلیط اعتماد کنیم؟",
      "سوالات متداول",
    ],
  },
];

const socialLinks = [
  { label: "Instagram", href: "#", src: "/images/icons/instagram.webp" },
  { label: "LinkedIn", href: "#", src: "/images/icons/linkedin.webp" },
  { label: "Aparat", href: "#", src: "/images/icons/aparat.webp" },
  { label: "Youtube", href: "#", src: "/images/icons/youtube.webp" },
];

const trustBadges = [
  { alt: "badge-1", src: "/images/etemad/etehadie.webp" },
  { alt: "badge-2", src: "/images/etemad/hoghoogh-mosafer.webp" },
  { alt: "badge-3", src: "/images/etemad/n-etemad.webp" },
  { alt: "badge-4", src: "/images/etemad/raja.webp" },
  { alt: "badge-5", src: "/images/etemad/s-havapeymaei.webp" },
];
</script>
