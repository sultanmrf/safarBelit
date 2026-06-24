<template>
  <section id="similar">
    <div class="similar-hotels__container max-w-7xl mx-auto my-8">
      <div class="similar-hotels__header text-right mb-10">
        <h2 class="similar-hotels__title font-semibold text-gray-4 mb-2">
          هتل های مشابه
        </h2>
        <p class="similar-hotels__subtitle text-gray-500">
          پیشنهادهای با ویژگی‌های مشابه هتل الماس۲
        </p>
      </div>

      <div
        class="similar-hotels__list space-y-4 grid grid-cols-1 lg:grid-cols-2 gap-4"
      >
        <NuxtLink v-for="hotel in hotels" :to="hotel.href" :key="hotel.id">
          <div
            class="similar-hotels__item flex items-center justify-between gap-4 bg-white rounded-2xl p-4 shadow-sm border-gray-100 m-0"
          >
            <div
              class="similar-hotels__image-wrapper w-36 h-36 flex-shrink-0 rounded-xl overflow-hidden"
            >
              <NuxtImg
                :src="hotel.image"
                :alt="hotel.name"
                class="similar-hotels__image w-full h-full object-cover"
                width="144"
                height="144"
                loading="lazy"
              />
            </div>
            <div class="similar-hotels__info flex-1 text-right">
              <h3
                class="similar-hotels__name text-md md:text-lg font-bold text-gray-900 mb-1"
              >
                {{ hotel.name }}
              </h3>
              <p class="similar-hotels__stars text-base text-gray-700 mb-6">
                ★ {{ hotel.stars }} ستاره
              </p>
              <div class="similar-hotels__footer items-center justify-between">
                <div
                  class="similar-hotels__price flex flex-row-reverse items-baseline flex-wrap justify-between gap-1"
                >
                  <span
                    class="similar-hotels__price-amount text-2xl font-bold text-gray-900"
                  >
                    {{ hotel.price }}
                    <span
                      class="similar-hotels__price-unit text-sm text-gray-500"
                      >تومان</span
                    >
                  </span>

                  <span class="similar-hotels__meta text-sm text-gray-400">
                    {{ hotel.nights }} شب، {{ hotel.guests }} نفر
                  </span>
                </div>
              </div>
            </div>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Hotel {
  id: number;
  name: string;
  stars: number;
  price: string;
  nights: number;
  guests: number;
  image: string;
  href: string;
}

const hotels: Hotel[] = [
  {
    id: 1,
    name: "هتل آریا مشهد",
    stars: 5,
    price: "۱٬۲۰٬۰۰",
    nights: 1,
    guests: 2,
    image: "/images/hotels/hotel3.webp",
    href: "/hotels/mashhad/...",
  },
  {
    id: 2,
    name: "هتل الماس ۲ مشهد",
    stars: 5,
    price: "۱٬۴۸۰٬۰۰",
    nights: 1,
    guests: 2,
    image: "/images/hotels/hotel1.webp",
    href: "/hotels/mashhad/...",
  },
  {
    id: 2,
    name: "هتل الماس ۲ مشهد",
    stars: 5,
    price: "۱٬۴۸۰٬۰۰",
    nights: 1,
    guests: 2,
    image: "/images/hotels/hotel1.webp",
    href: "/hotels/mashhad/...",
  },
  {
    id: 2,
    name: "هتل الماس ۲ مشهد",
    stars: 5,
    price: "۱٬۴۸۰٬۰۰",
    nights: 1,
    guests: 2,
    image: "/images/hotels/hotel1.webp",
    href: "/hotels/mashhad/...",
  },
];
</script>
