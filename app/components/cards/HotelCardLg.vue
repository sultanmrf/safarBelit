<template>
  <div
    class="hotel-card w-full h-[33rem] flex flex-col overflow-hidden rounded-2xl justify-between bg-gray-3 p-4 border border-gray-300 transition-all"
  >
    <div class="hotel-card__media relative w-full aspect-[16/9] overflow-hidden rounded-xl bg-gray-200">
      <NuxtImg
        :src="thumbnail"
        :alt="title"
        format="webp"
        class="hotel-card__image absolute inset-0 h-full w-full object-cover"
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
        {{ rating }} / {{ reviewCount }} (رضایت کاربران)
      </span>
    </div>

    <h3 class="hotel-card__title mt-2 text-lg font-bold text-gray-900">
      {{ title }}
    </h3>

    <p class="hotel-card__address text-sm text-gray-600 my-2">{{ address }}</p>

    <!-- ✅ 2) amenities: محدودسازی ارتفاع تا کارت بهم نریزد -->
    <div class="hotel-card__features mt-3 max-h-16 overflow-auto flex flex-wrap gap-2">
      <span
        v-for="feat in amenities"
        :key="feat"
        class="hotel-card__feature rounded-full bg-gray-200 px-3 py-1 text-xs text-gray-700"
      >
        {{ feat.title }}
      </span>

      <span
        v-if="discountPrice"
        class="hotel-card__discount flex items-center gap-1 rounded-full bg-mokamel px-3 py-1 text-xs font-bold"
      >
        ٪{{ discountPrice }} تخفیف
        <IconsOffer size="sm" icon-color="text-dark-main" />
      </span>
    </div>

    <div class="hotel-card__footer mt-5 border-t border-gray-1 pt-4">
      <div class="flex items-end justify-between">
        <div class="hotel-card__capacity text-right">
          <p class="text-sm text-gray-500">1 شب، 2 نفر</p>
          <p class="text-sm text-gray-500 mt-2">مبلغ رزرو با تخفیف</p>
        </div>
        <div class="hotel-card__price-wrapper text-right">
          <p v-if="price" class="text-xs text-end text-gray-400">
            <span class="line-through">{{ price.toLocaleString("fa-IR") }}</span>
            <span class="text-sm font-normal">تومان / هرشب</span>
          </p>
          <p class="hotel-card__price text-lg font-bold mt-2">
            {{ price.toLocaleString("fa-IR") }}
            <span class="text-sm font-normal">تومان / هرشب</span>
          </p>
        </div>
      </div>
    </div>

    <UiBtnPrimary text="مشاهده اتاق ها و رزرو" :to="'/hotels/mashhad/' + slug" />
  </div>
</template>


<script setup lang="ts">
export type HotelCardVm = {
  title: string;
  slug: string;
  thumbnail: string;
  stars: number;
  rating: number;
  reviewCount: number;
  address: string;
  amenities: string[];
  price: number;
  discountPrice?: number; // درصد یا مبلغ؟ فعلاً همینی که خودت گذاشتی
};

defineProps<HotelCardVm>();
</script>
