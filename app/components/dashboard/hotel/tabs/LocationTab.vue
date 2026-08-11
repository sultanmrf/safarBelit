<template>
  <div class="space-y-6">
    <div>
      <h3 class="text-base font-semibold mb-4">زمان پذیرش</h3>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UFormField label="زمان ورود" name="checkInTime" required>
          <UInput v-model="formData.checkInTime" type="time" class="w-full" />
        </UFormField>

        <UFormField label="زمان خروج" name="checkOutTime" required>
          <UInput v-model="formData.checkOutTime" type="time" class="w-full" />
        </UFormField>
      </div>
    </div>

    <USeparator />

    <div>
      <h3 class="text-base font-semibold mb-4">موقعیت روی نقشه</h3>

      <UFormField label="آدرس" name="location.address" required>
        <UInput
          v-model="locationAddress"
          placeholder="آدرس هتل"
          class="w-full"
        />
      </UFormField>

      <div class="space-y-2 mt-4">
        <label class="text-sm font-medium text-gray-700"
          >انتخاب موقعیت روی نقشه</label
        >
        <div
          class="w-full h-80 rounded-xl overflow-hidden border border-gray-200 z-10 relative"
        >
          <ClientOnly>
            <LMap
              :zoom="14"
              :center="[
                locationLatitude || 36.2972,
                locationLongitude || 59.6065,
              ]"
              :use-global-leaflet="false"
              class="w-full h-full"
              @click="onMapClick"
            >
              <LTileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
                layer-type="base"
                name="OpenStreetMap"
              />
              <LMarker
                :lat-lng="[
                  locationLatitude || 36.2972,
                  locationLongitude || 59.6065,
                ]"
                draggable
                @update:lat-lng="onMarkerDrag"
              />
            </LMap>
            <template #fallback>
              <div
                class="flex items-center justify-center w-full h-full bg-gray-50 text-gray-400"
              >
                <span class="text-sm">در حال بارگذاری نقشه...</span>
              </div>
            </template>
          </ClientOnly>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <UFormField label="عرض جغرافیایی" name="location.latitude">
          <UInput
            v-model.number="locationLatitude"
            type="number"
            step="0.000001"
            placeholder="مثال: 36.2972"
            class="w-full"
          />
        </UFormField>

        <UFormField label="طول جغرافیایی" name="location.longitude">
          <UInput
            v-model.number="locationLongitude"
            type="number"
            step="0.000001"
            placeholder="مثال: 59.6065"
            class="w-full"
          />
        </UFormField>
      </div>
    </div>

    <USeparator />

    <div>
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-base font-semibold">فاصله‌ها</h3>
        <UButton
          type="button"
          size="sm"
          color="primary"
          variant="soft"
          icon="i-heroicons-plus"
          @click="addDistance"
        >
          افزودن فاصله
        </UButton>
      </div>

      <div class="space-y-4">
        <div
          v-for="(distance, index) in formData.location?.distances"
          :key="index"
          class="p-4 border border-gray-200 rounded-lg space-y-3"
        >
          <div class="flex justify-between items-start">
            <span class="text-sm font-medium text-gray-700"
              >فاصله {{ index + 1 }}</span
            >
            <UButton
              type="button"
              size="xs"
              color="error"
              variant="ghost"
              icon="i-heroicons-trash"
              @click="removeDistance(index)"
            />
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <UFormField :label="`نام مکان ${index + 1}`">
              <UInput
                v-model="distance.landmark"
                placeholder="مثال: میدان آزادی"
                class="w-full"
              />
            </UFormField>

            <UFormField :label="`نوع حمل و نقل ${index + 1}`">
              <USelect
                v-model="distance.transportType"
                :items="TRANSPORT_TYPES"
                class="w-full"
              />
            </UFormField>

            <UFormField :label="`فاصله ${index + 1}`">
              <div class="flex gap-2">
                <UInput
                  v-model.number="distance.distance"
                  type="number"
                  placeholder="0"
                  class="flex-1"
                />
                <USelect
                  v-model="distance.distanceUnit"
                  :items="DISTANCE_UNITS"
                  class="w-32"
                />
              </div>
            </UFormField>

            <UFormField :label="`زمان ${index + 1}`">
              <div class="flex gap-2">
                <UInput
                  v-model.number="distance.time"
                  type="number"
                  placeholder="0"
                  class="flex-1"
                />
                <USelect
                  v-model="distance.timeUnit"
                  :items="TIME_UNITS"
                  class="w-32"
                />
              </div>
            </UFormField>
          </div>
        </div>

        <p
          v-if="formData.location?.distances.length === 0"
          class="text-sm text-gray-500 text-center py-4"
        >
          هیچ فاصله‌ای ثبت نشده است
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Hotel } from "~~/types/hotel";
import {
  TRANSPORT_TYPES,
  DISTANCE_UNITS,
  TIME_UNITS,
} from "~/utils/dashboard/hotelOptions";

const props = defineProps<{ formData: Hotel }>();

const locationAddress = computed({
  get: () => props.formData.location?.address || "",
  set: (value: string) => {
    if (props.formData.location) {
      props.formData.location.address = value;
    }
  },
});

const locationLatitude = computed({
  get: () => props.formData.location?.latitude || 0,
  set: (value: number) => {
    if (props.formData.location) {
      props.formData.location.latitude = value;
    }
  },
});

const locationLongitude = computed({
  get: () => props.formData.location?.longitude || 0,
  set: (value: number) => {
    if (props.formData.location) {
      props.formData.location.longitude = value;
    }
  },
});

const onMapClick = (event: any) => {
  if (event.latlng) {
    locationLatitude.value = parseFloat(event.latlng.lat.toFixed(6));
    locationLongitude.value = parseFloat(event.latlng.lng.toFixed(6));
  }
};

const onMarkerDrag = (latlng: any) => {
  if (latlng) {
    const lat = typeof latlng.lat === "number" ? latlng.lat : latlng[0];
    const lng = typeof latlng.lng === "number" ? latlng.lng : latlng[1];
    locationLatitude.value = parseFloat(lat.toFixed(6));
    locationLongitude.value = parseFloat(lng.toFixed(6));
  }
};

const addDistance = () => {
  props.formData.location?.distances.push({
    landmark: "",
    distance: 0,
    distanceUnit: "متر",
    time: 0,
    timeUnit: "دقیقه",
    transportType: "walking",
  });
};

const removeDistance = (index: number) => {
  props.formData.location?.distances.splice(index, 1);
};
</script>
