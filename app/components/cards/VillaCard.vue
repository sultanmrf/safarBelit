<template>
  <ULink :to="link" class="hotel-card block">
    <UCard
      :ui="{ body: 'sm:p-0 p-0' }"
      class="w-[279px] overflow-hidden bg-white ring-0 rounded-2xl"
    >
      <NuxtImg
        :src="src"
        :alt="title"
        format="webp"
        class="hotel-card__image w-[279px] h-[180px] object-cover rounded-2xl"
      />

      <div
        class="hotel-card__rating py-1 items-center justify-between flex text-xs text-gray-500 my-2"
      >
        <div class="flex gap-1">
          <IconsStar
            size="xs"
            icon-color="text-yellow-400"
            v-for="i in stars"
            :key="i"
          />

          {{ rate }} / {{ reviews }} (رضایت کاربران)
        </div>
      </div>

      <h3
        class="hotel-card__title font-bold text-lg text-gray-800 mb-2 truncate"
      >
        {{ title }}
      </h3>

      <p class="hotel-card__address text-sm text-gray-500 mb-2 truncate">
        {{ address }}, {{ roomCount }}. {{ descriptionAdd }}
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
type VillaProps = {
  link: string;
  src: string;
  title: string;
  address: string;
  price: string;
  descriptionAdd: string;
  rate: number;
  roomCount: string;
  reviews: number;
  stars: number;
};

const {
  link,
  src,
  title,
  address,
  price,
  roomCount,
  rate,
  reviews,
  stars,
  descriptionAdd,
} = defineProps<VillaProps>();
</script>
