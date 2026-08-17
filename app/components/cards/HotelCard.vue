<template>
  <ULink :to="link" class="hotel-card block text-start">
    <UCard
      :ui="{ body: 'sm:p-0 p-0' }"
      class="w-[279px] overflow-hidden bg-white ring-0 rounded-2xl"
    >    
        <div
      class="hotel-card__media relative w-full aspect-[16/9] overflow-hidden rounded-xl bg-gray-200"
    >
      <NuxtImg
        :src="src"
        :alt="title"
        format="webp"
        loading="lazy"
        decoding="async"
        class="hotel-card__image absolute inset-0 h-full w-full object-cover scale-110"
      />
    </div>

      <div
        class="hotel-card__rating py-1 items-center justify-between flex text-xs text-gray-500 my-2"
      >
        <div class="flex w-[50%]">
          <IconsStar
            size="xs"
            icon-color="text-yellow-400"
            v-for="i in stars"
            :key="i"
          />
        </div>

        <span class="w-[50%] text-nowrap text-[10px] text-end">
          {{ rate }} / {{ reviews }} (رضایت کاربران)
        </span>
      </div>

      <h3
        class="hotel-card__title font-bold text-lg text-gray-800 mb-2 truncate"
      >
        {{ title }}
      </h3>

      <p class="hotel-card__address text-sm text-gray-500 mb-2 truncate">
        {{ address }}
      </p>

      <div class="hotel-card__price flex items-center gap-2">
        <span class="font-bold text-lg text-gray-900">
          {{ price }}
        </span>
        <span class="text-sm text-gray-400"> تومان / هرشب </span>
      </div>
    </UCard>
  </ULink>
</template>

<script setup lang="ts">
type HotelProps = {
  link: string;
  src: string;
  title: string;
  address: string;
  price: string;
  rate: number;
  reviews: number;
  stars: number;
};

const { link, src, title, address, price, rate, reviews, stars } =
  defineProps<HotelProps>();
</script>
