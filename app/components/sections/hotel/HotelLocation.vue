<template>
  <section class="section-location space-y-4" v-if="location" id="location">
    <div class="section-location__header">
      <h2 class="text-xl font-semibold mb-3">
        موقعیت مکانی {{ title }}
      </h2>
      <p class="text-sm mb-4">
        {{ location.address }}
      </p>
    </div>

    <div class="section-locations__body grid grid-cols-12 gap-6">
      <div class="order-1 lg:order-2 col-span-12 lg:col-span-6">
        <LazyClientOnly>
          <div class="h-80">
            <LMap
              :zoom="15"
              :center="[
                location.latitude || 35.6892,
                location.longitude || 51.389,
              ]"
              :use-global-leaflet="false"
              class="w-full rounded-lg overflow-hidden z-1"
            >
              <LTileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
                layer-type="base"
                name="OpenStreetMap"
              />
              <LMarker
                :lat-lng="[
                  location.latitude || 35.6892,
                  location.longitude || 51.389,
                ]"
              />
            </LMap>
          </div>
        </LazyClientOnly>
      </div>

      <div class="order-2 lg:order-1 col-span-12 lg:col-span-6">
        <div class="grid grid-cols-2 gap-4 h-80 overflow-y-auto overflow-x-hidden">
          <div
            v-for="(distance, index) in location.distances"
            :key="index"
            class="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
          >
            <div class="flex-shrink-0">
              <component
                :is="getTransportIcon(distance.transportType)"
                class="w-5 h-5 text-gray-600"
              />
            </div>
            <div class="flex-1">
              <p class="text-md font-medium text-gray-900 dark:text-gray-100">
                {{ distance.landmark }}
              </p>
              <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {{ distance.time }}
                {{ distance.timeUnit || "دقیقه" }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { HotelLocation } from "~~/types/legacy-hotel";
import iconWalk from "~/components/icons/walk.vue";
import iconCar from "~/components/icons/car.vue";

interface Props {
  location?: HotelLocation;
  title?: string;
}

defineProps<Props>();

const getTransportIcon = (type: string) => {
  switch (type) {
    case "walking":
      return iconWalk;
    case "car":
      return iconCar;
    case "public_transport":
      return iconCar;
    case "taxi":
      return iconCar;
    default:
      return iconCar;
  }
};
const formatDistance = (distance: number): string => {
  if (distance >= 1000) {
    return `${(distance / 1000).toFixed(1)} کیلومتر`;
  }
  return `${distance} متر`;
};
</script>
