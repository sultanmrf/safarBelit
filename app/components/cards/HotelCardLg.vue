<template>
  <NuxtLink :to="`/hotels/${city}/${slug}`"
    class="hotel-card h-[479px] w-full self-start flex flex-col overflow-hidden rounded-2xl bg-gray-3 p-3 border border-gray-300 transition-all">
    <div class="hotel-card__media relative w-full aspect-[16/11] overflow-hidden rounded-2xl bg-gray-200">
      <NuxtImg :src="thumbnail" :alt="title" width="750" height="1000"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" format="webp"
        :loading="priority ? 'eager' : 'lazy'" :fetchpriority="priority ? 'high' : 'auto'"
        class="hotel-card__image absolute inset-0 h-full w-full aspect-[3/4] scale-110 object-cover" />
    </div>

    <div class="hotel-card__rating py-1 items-center justify-between flex text-xs text-gray-500 my-2">
      <div class="hotel-card__stars flex w-[50%]">
        <IconsStar size="xs" icon-color="text-yellow-400" v-for="i in stars" :key="i" />
      </div>
      <span class="hotel-card__review w-[50%] text-nowrap text-xs text-end">
        {{ rating }}/{{ reviewCount }} (رضایت کاربران)
      </span>
    </div>

    <h3 class="hotel-card__title text-lg font-bold text-gray-900">
      {{ title }}
    </h3>

    <p class="hotel-card__address text-xs text-gray-600 my-2 line-clamp-1">
      {{ address }}
    </p>

    <div class="hotel-card__features mt-3 flex flex-wrap gap-2 h-[32px]">
      <div v-for="(feat, index) in amenities" :key="feat">
        <span v-if="index < 3" class="hotel-card__feature rounded-full bg-gray-200 px-3 py-1 text-xs text-gray-700">
          {{ feat.title }}
        </span>
      </div>
    </div>

    <div class="hotel-card__discount flex my-1" v-if="discountPercentage">
      <span
        class="hotel-card__discount__content flex items-center gap-1 rounded-full bg-mokamel p-2 py-1 text-xs font-bold">
        ٪{{ discountPercentage }} تخفیف
        <IconsOffer size="sm" icon-color="text-dark-main" />
      </span>
    </div>

    <div class="hotel-card__footer mt-auto border-t border-gray-1 pt-4">
      <div class="flex items-center justify-between">
        <div class="hotel-card__capacity text-right">
          <p class="text-sm text-gray-500">1 شب، 2 نفر</p>
          <p class="text-xs text-gray-500 mt-4" v-if="discountPrice">
            مبلغ رزرو با تخفیف
          </p>
        </div>
        <div class="hotel-card__price-wrapper text-right">
          <p v-if="price" class="text-end ">
            <span :class="discountPrice ? 'line-through px-1' : 'font-bold px-1'">{{
              price.toLocaleString("fa-IR")
            }}</span>
            <span class="text-sm font-normal">تومان / هرشب</span>
          </p>
          <p v-if="discountPrice" class="hotel-card__price font-bold mt-2">
            {{ discountPrice.toLocaleString("fa-IR") }}
            <span class="text-sm font-normal">تومان / هرشب</span>
          </p>
        </div>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
export type HotelCardVm = {
  title: string;
  slug: string;
  city: string;
  thumbnail: string;
  stars: number;
  rating: number;
  reviewCount: number;
  address: string;
  amenities: string[];
  price: number;
  discountPrice?: number;
  discountPercentage?: number;
  priority?: number;
};

defineProps<HotelCardVm>();
</script>
