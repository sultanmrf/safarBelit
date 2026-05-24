<template>
  <div
    class="hotel-card flex flex-col overflow-hidden rounded-2xl justify-between bg-gray-3 p-4 border border-gray-300 transition-all"
  >
    <div
      class="hotel-card__media relative h-60 w-full overflow-hidden rounded-xl"
    >
      <NuxtImg
        :src="image"
        :alt="title"
        format="webp"
        class="hotel-card__image h-full w-full object-cover rounded-2xl"
      />
    </div>

    <div
      class="hotel-card__rating py-1 items-center justify-between flex text-xs text-gray-500 my-2"
    >
      <div class="hotel-card__stars flex w-[50%]">
        <IconsStar
          size="xs"
          icon-color="text-yellow-400"
          v-for="i in stars"
          :key="i"
        />
      </div>
      <span class="hotel-card__review w-[50%] text-nowrap text-xs text-end">
        {{ rating }} / {{ reviewsCount }} (رضایت کاربران)
      </span>
    </div>

    <h3 class="hotel-card__title mt-2 text-lg font-bold text-gray-900">
      {{ title }}
    </h3>
    
    <p class="hotel-card__address text-sm text-gray-600 my-2">{{ location }}</p>

    <div class="hotel-card__features mt-3 flex flex-wrap gap-2">
      <span
        v-for="feat in features"
        :key="feat"
        class="hotel-card__feature rounded-full bg-gray-200 px-3 py-1 text-xs text-gray-700"
      >
        {{ feat }}
      </span>
      <span
        v-if="discount"
        class="hotel-card__discount flex items-center gap-1 rounded-full bg-mokamel px-3 py-1 text-xs font-bold"
      >
        ٪{{ discount }} تخفیف
        <IconsOffer size="sm" icon-color="text-dark-main" />
      </span>
    </div>

    <div class="hotel-card__footer mt-5 border-t border-gray-1 pt-4">
      <div class="flex items-end justify-between">
        <div class="hotel-card__capacity text-right">
          <p class="text-sm text-gray-500">{{ capacity }}</p>
          <p class="text-sm text-gray-500 mt-2">مبلغ رزرو با تخفیف</p>
        </div>
        <div class="hotel-card__price-wrapper text-right">
          <p v-if="oldPrice" class="text-xs text-end text-gray-400">
            <span class="line-through">{{
              oldPrice.toLocaleString("fa-IR")
            }}</span>
            <span class="text-sm font-normal">تومان / هرشب</span>
          </p>
          <p class="hotel-card__price text-lg font-bold mt-2">
            {{ price.toLocaleString("fa-IR") }}
            <span class="text-sm font-normal">تومان / هرشب</span>
          </p>
        </div>
      </div>
    </div>

    <UiBtnPrimary text="مشاهده اتاق ها و رزرو" />
  </div>
</template>

<script setup lang="ts">
interface HotelCardProps {
  image: string;
  title: string;
  location: string;
  rating: number;
  reviewsCount: number;
  features: string[];
  discount?: number;
  oldPrice?: number;
  stars: number;
  price: number;
  capacity: string;
}

defineProps<HotelCardProps>();
</script>
