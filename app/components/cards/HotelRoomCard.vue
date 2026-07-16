<template>
  <div class="room-card bg-white rounded-2xl overflow-hidden border border-gray-300 p-3">
    <div
      class="room-card__media relative w-full aspect-[16/9] overflow-hidden rounded-xl bg-gray-200 p-3"
    >
      <NuxtImg
        :src="room.thumbnail"
        :alt="room.title"
        class="room-card__image absolute inset-0 h-full w-full object-cover scale-110"
        loading="lazy"
        sizes="(max-width: 768px) 100vw, 400px"
      />
    </div>

    <div class="room-card__body pt-3 flex flex-col gap-3">
      <h3 class="room-card__title text-sm font-bold text-gray-900 text-right">
        {{ room.title }}
      </h3>

      <div class="room-card__meta flex flex-col gap-2">
        <!-- <div
          class="room-card__capacity flex items-center gap-2 text-sm text-gray-600"
        >
          <IconsUsers size="sm" />
          <span class="room-card__capacity-label"
            >{{ room.capacity }}نفر (بدون نفر اضافه)</span
          >
        </div> -->

        <div
          class="room-card__meal flex items-center gap-2 text-sm text-gray-600"
          v-for="(amenit, index) in room?.amenities"
          :key="index"
        >
          <IconsCheck size="sm" />
          <span class="room-card__meal-label">{{ amenit }}</span>
        </div>
      </div>

      <hr class="room-card__divider border-gray-3" />

      <div class="room-card__footer flex flex-col gap-3 h-auto mt-auto">
        <div class="room-card__pricing flex flex-col gap-0.5">
          <span class="room-card__pricing-meta text-xs text-gray-400"
            >۱ شب، {{ room.capacity }} نفر</span
          >
          <div class="room-card__price-row flex items-baseline justify-end gap-1">
            <span class="room-card__price text-xl font-black">
              {{ getRoomPrice(room).toLocaleString("fa-IR") }}
            </span>
            <span class="room-card__currency text-xs text-gray-500">تومان</span>
          </div>
        </div>

       <div class="flex justify-between gap-3">
       
        <ULink
          to="tel:09153934053"
          block
          class="room-card__cta flex-1 bg-gray-200 hover:bg-gray-300 text-center active:bg-gray-300 hover:text-gray-800 text-gray-900 font-bold text-base rounded-xl py-3 cursor-pointer disabled:opacity-50"
        >
       رزرو اتاق + تور  
        </ULink>

        <ULink
          to="tel:09153934053"
          block
          class="room-card__cta flex-1 bg-mokamel hover:bg-amber-400 text-center active:bg-amber-400 text-gray-900 font-bold text-base rounded-xl py-3 cursor-pointer disabled:opacity-50"
        >
          تماس برای رزرو
        </ULink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Room } from "~~/types/room";

defineProps<{
  room: Room;
}>();
</script>
