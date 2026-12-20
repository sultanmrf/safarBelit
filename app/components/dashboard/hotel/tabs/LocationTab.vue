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

      <UFormField label="آدرس" name="address" required>
        <UInput
          v-model="formData.address"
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
                formData.extra.latitude || 36.2972,
                formData.extra.longitude || 59.6065,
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
                  formData.extra.latitude || 36.2972,
                  formData.extra.longitude || 59.6065,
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
        <UFormField label="عرض جغرافیایی" name="extra.latitude">
          <UInput
            v-model.number="formData.extra.latitude"
            type="number"
            step="0.000001"
            placeholder="مثال: 36.2972"
            class="w-full"
          />
        </UFormField>

        <UFormField label="طول جغرافیایی" name="extra.longitude">
          <UInput
            v-model.number="formData.extra.longitude"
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
          v-for="(distance, index) in formData.extra.distances"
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
          v-if="formData.extra.distances.length === 0"
          class="text-sm text-gray-500 text-center py-4"
        >
          هیچ فاصله‌ای ثبت نشده است
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AdminHotelFormData } from "~~/types/hotel/admin";
import {
  TRANSPORT_TYPES,
  DISTANCE_UNITS,
  TIME_UNITS,
} from "~/utils/dashboard/hotelOptions";

const props = defineProps<{ formData: AdminHotelFormData }>();

const onMapClick = (event: { latlng?: { lat: number; lng: number } }) => {
  if (event.latlng) {
    props.formData.extra.latitude = parseFloat(
      event.latlng.lat.toFixed(6),
    );
    props.formData.extra.longitude = parseFloat(
      event.latlng.lng.toFixed(6),
    );
  }
};

const onMarkerDrag = (latlng: { lat?: number; lng?: number } | [number, number]) => {
  if (latlng) {
    const lat = Array.isArray(latlng)
      ? latlng[0]
      : typeof latlng.lat === "number"
        ? latlng.lat
        : undefined;
    const lng = Array.isArray(latlng)
      ? latlng[1]
      : typeof latlng.lng === "number"
        ? latlng.lng
        : undefined;
    if (lat !== undefined && lng !== undefined) {
      props.formData.extra.latitude = parseFloat(lat.toFixed(6));
      props.formData.extra.longitude = parseFloat(lng.toFixed(6));
    }
  }
};

const addDistance = () => {
  props.formData.extra.distances.push({
    landmark: "",
    distance: 0,
    distanceUnit: "متر",
    time: 0,
    timeUnit: "دقیقه",
    transportType: "walking",
  });
};

const removeDistance = (index: number) => {
  props.formData.extra.distances.splice(index, 1);
};
</script>