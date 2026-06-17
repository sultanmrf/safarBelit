<template>
  <section class="section-hotel-amenities flex flex-col gap-4 mb-8" id="amenities">
    <h2 class="text-lg font-semibold text-gray-2">امکانات و ویژگی‌ها</h2>

    <div class="amenities-wrapper bg-white rounded-lg border border-gray-200 p-4">
      <div
        class="overflow-hidden transition-all duration-1000 ease-in-out"
        :class="showMoreContent ? 'max-h-[1000px]' : 'max-h-[200px]'"
      >
        <div class="grid grid-cols-2 gap-6">
          <div class="amenities-column">
            <h3 class="text-base font-bold mb-4">امکانات هتل</h3>
            <ul class="flex flex-col gap-3">
              <li
                v-for="facility in hotelFacilities"
                :key="facility.id"
                class="amenity-item flex items-center gap-2"
              >
                <UIcon :name="facility.icon" class="text-gray-700 text-xl flex-shrink-0" />
                <span class="text-sm text-gray-800">{{ facility.title }}</span>
              </li>
            </ul>
          </div>

          <div class="amenities-column">
            <h3 class="text-base font-semibold mb-4">امکانات اتاق ها</h3>
            <ul class="flex flex-col gap-3">
              <li
                v-for="facility in roomFacilities"
                :key="facility.id"
                class="amenity-item flex items-center gap-2"
              >
                <UIcon :name="facility.icon" class="text-gray-700 text-xl flex-shrink-0" />
                <span class="text-sm text-gray-800">{{ facility.title }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <UButton
        variant="ghost"
        color="primary"
        class="w-full justify-center text-primary font-semibold cursor-pointer hover:bg-transparent focus:bg-transparent active:bg-transparent mt-4"
        @click="showMoreContent = !showMoreContent"
      >
        <span v-if="!showMoreContent" class="flex items-center gap-1">
          مشاهده بیشتر
          <IconsArrowDown size="sm" icon-color="primary" />
        </span>

        <span v-else class="flex items-center gap-1">
          مشاهده کمتر
          <IconsArrowUp size="sm" icon-color="primary" />
        </span>
      </UButton>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { HotelFacility } from '~~/types/hotel';

defineProps<{
  hotelFacilities: HotelFacility[];
  roomFacilities: HotelFacility[];
}>();

const showMoreContent = ref(false);
</script>
