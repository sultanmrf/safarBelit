<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <div class="space-y-4">
      <h3 class="text-lg font-semibold">اطلاعات پایه</h3>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UFormField label="نام هتل" name="title">
          <UInput
            v-model="formData.title"
            placeholder="نام هتل را وارد کنید"
            required
            class="w-full"
          />
        </UFormField>

        <UFormField label="نوع هتل" name="types">
          <USelect
            v-model="formData.types"
            :items="hotelTypes"
            placeholder="نوع هتل را انتخاب کنید"
            class="w-full"
          />
        </UFormField>
      </div>

      <UFormField
        label="اسلاگ (Slug)"
        name="slug"
        hint="به صورت خودکار از نام هتل تولید می‌شود"
      >
        <UInput
          v-model="formData.slug"
          placeholder="hotel-name-slug"
          class="w-full"
          dir="ltr"
        />
      </UFormField>

      <UFormField label="توضیحات" name="description">
        <UTextarea
          v-model="formData.description"
          placeholder="توضیحات هتل را وارد کنید"
          :rows="4"
          required
          class="w-full"
        />
      </UFormField>
    </div>

    <USeparator />

    <div class="space-y-4">
      <h3 class="text-lg font-semibold">قیمت‌گذاری</h3>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UFormField label="قیمت اصلی" name="price">
          <UInput
            v-model.number="formData.price"
            type="number"
            placeholder="0"
            required
            class="w-full"
          />
        </UFormField>

        <UFormField label="قیمت تخفیف‌دار" name="discountPrice">
          <UInput
            v-model.number="formData.discountPrice"
            type="number"
            placeholder="اختیاری"
            class="w-full"
          />
        </UFormField>
      </div>

      <div class="text-mokamel">
        درصد تخفیف: {{ formData.discountPercentage }} %
      </div>
    </div>

    <USeparator />

    <div class="space-y-4">
      <h3 class="text-lg font-semibold">چزئیات هتل</h3>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <UFormField label="نوع منو غذایی" name="typeMenuFood">
          <USelect
            v-model="formData.foodMenuType"
            :items="typeMenuFood"
            placeholder="نوع منو غذایی را انتخاب کنید"
            class="w-full"
          />
        </UFormField>

        <UFormField label="تعدا اتاق های هتل" name="countRoom">
          <UInput
            v-model.number="formData.roomCount"
            type="number"
            placeholder="تعداد اتاق ها"
            class="w-full"
          />
        </UFormField>

        <UFormField label="تعداد طبقات هتل" name="countRoofs">
          <UInput
            v-model.number="formData.floorCount"
            type="number"
            placeholder="تعداد طبقات "
            class="w-full"
          />
        </UFormField>
      </div>
    </div>

    <USeparator />

    <div class="space-y-4">
      <h3 class="text-lg font-semibold">امتیاز و نظرات</h3>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UFormField label="امتیاز (Rating)" name="rating">
          <UInput
            v-model.number="formData.rating"
            type="number"
            min="0"
            max="5"
            step="0.1"
            placeholder="0"
            required
            class="w-full"
          />
        </UFormField>

        <UFormField label="تعداد نظرات" name="reviewCount">
          <UInput
            v-model.number="formData.reviewCount"
            type="number"
            min="0"
            placeholder="0"
            required
            class="w-full"
          />
        </UFormField>
      </div>
    </div>

    <USeparator />

    <div class="space-y-4">
      <h3 class="text-lg font-semibold">موقعیت و زمان</h3>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UFormField label="شهر" name="city">
          <USelect
            v-model="formData.city"
            :items="cities"
            placeholder="شهر را انتخاب کنید"
            class="w-full"
          />
        </UFormField>

        <UFormField label="ستاره‌های هتل" name="stars">
          <USelect v-model="formData.stars" :items="starItems" class="w-full" />
        </UFormField>

        <UFormField label="زمان ورود" name="checkInTime">
          <UInput
            v-model="formData.checkInTime"
            type="time"
            required
            class="w-full"
          />
        </UFormField>

        <UFormField label="زمان خروج" name="checkOutTime">
          <UInput
            v-model="formData.checkOutTime"
            type="time"
            required
            class="w-full"
          />
        </UFormField>
      </div>

      <UFormField label="آدرس" name="location.address">
        <UInput
          v-model="locationAddress"
          placeholder="آدرس هتل"
          required
          class="w-full"
        />
      </UFormField>

      <div class="space-y-2">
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

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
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

    <div class="space-y-4">
      <div class="flex justify-between items-center">
        <h3 class="text-lg font-semibold">فاصله‌ها</h3>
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
            <UFormField
              :label="`نام مکان ${index + 1}`"
              :name="`distances.${index}.landmark`"
            >
              <UInput
                v-model="distance.landmark"
                placeholder="مثال: میدان آزادی"
                class="w-full"
              />
            </UFormField>

            <UFormField
              :label="`نوع حمل و نقل ${index + 1}`"
              :name="`distances.${index}.transportType`"
            >
              <USelect
                v-model="distance.transportType"
                :items="transportTypes"
                class="w-full"
              />
            </UFormField>

            <UFormField
              :label="`فاصله ${index + 1}`"
              :name="`distances.${index}.distance`"
            >
              <div class="flex gap-2">
                <UInput
                  v-model.number="distance.distance"
                  type="number"
                  placeholder="0"
                  class="flex-1"
                />
                <USelect
                  v-model="distance.distanceUnit"
                  :items="distanceUnits"
                  class="w-32"
                />
              </div>
            </UFormField>

            <UFormField
              :label="`زمان ${index + 1}`"
              :name="`distances.${index}.time`"
            >
              <div class="flex gap-2">
                <UInput
                  v-model.number="distance.time"
                  type="number"
                  placeholder="0"
                  class="flex-1"
                />
                <USelect
                  v-model="distance.timeUnit"
                  :items="timeUnits"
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

    <USeparator />

    <div class="space-y-4">
      <h3 class="text-lg font-semibold">تصاویر</h3>

      <UFormField label="تصویر شاخص" name="thumbnail">
        <ImageUpload v-model="formData.thumbnail" />
      </UFormField>

      <UFormField label="گالری تصاویر" name="gallery">
        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div
              v-for="(image, index) in formData.gallery"
              :key="index"
              class="relative"
            >
              <ImageUpload
                :model-value="image"
                @update:model-value="
                  (value) => updateGalleryImage(index, value)
                "
              />
              <button
                type="button"
                class="absolute top-2 left-2 bg-red-500 text-white p-1.5 rounded-full hover:bg-red-600 transition-colors z-10"
                @click="removeGalleryImage(index)"
              >
                <UIcon name="i-heroicons-x-mark" class="w-4 h-4" />
              </button>
            </div>
          </div>

          <UButton
            v-if="formData.gallery.length < 100"
            type="button"
            color="neutral"
            variant="outline"
            icon="i-heroicons-plus"
            @click="addGallerySlot"
          >
            افزودن تصویر
          </UButton>

          <p class="text-sm text-gray-500">حداکثر 10 عکس</p>
        </div>
      </UFormField>
    </div>

    <div class="space-y-4">
      <h3 class="text-lg font-semibold">ویدیو معرفی</h3>

      <UFormField
        label="ویدیو هتل"
        name="video"
        hint="ویدیویی کوتاه برای معرفی هتل آپلود کنید (حداکثر 5 دقیقه)"
      >
        <VideoUpload
          v-model="formData.video"
          v-model:poster="formData.videoPoster"
        />
      </UFormField>
    </div>

    <USeparator />

    <div class="space-y-4">
      <div class="flex justify-between items-center">
        <h3 class="text-lg font-semibold">امکانات</h3>
        <UButton
          type="button"
          size="sm"
          color="primary"
          variant="soft"
          icon="i-heroicons-plus"
          @click="addAmenity"
        >
          افزودن امکان
        </UButton>
      </div>

      <div class="space-y-3">
        <div
          v-for="(amenity, index) in formData.amenities"
          :key="amenity.id"
          class="flex gap-3 items-end"
        >
          <div class="flex-1">
            <UInput
              v-model="amenity.title"
              placeholder="نام امکان"
              class="w-full"
            />
          </div>
          <USelect v-model="amenity.type" :items="amenityTypes" class="w-28" />
          <UButton
            type="button"
            color="error"
            variant="soft"
            icon="i-heroicons-trash"
            @click="formData.amenities.splice(index, 1)"
          />
        </div>
      </div>
    </div>

    <USeparator />

    <div class="space-y-4">
      <UCheckbox v-model="formData.isAvailable" label="هتل فعال است" />
    </div>

    <div class="flex gap-3 justify-end">
      <UButton
        type="button"
        color="neutral"
        variant="outline"
        @click="$emit('cancel')"
      >
        انصراف
      </UButton>
      <UButton type="submit" color="primary">
        {{ editingHotel ? "بروزرسانی هتل" : "افزودن هتل" }}
      </UButton>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, computed, watch } from "vue";
import ImageUpload from "../ImageUpload.vue";
import type { Hotel, FoodMenuType } from "~~/types/hotel.js";
import VideoUpload from "~/components/VideoUpload.vue";

interface Amenity {
  id: number;
  title: string;
  icon: string;
  type: "hotel" | "room";
}

const props = defineProps<{
  hotel?: Hotel | null;
}>();

const emit = defineEmits<{
  submit: [hotel: Hotel];
  cancel: [];
}>();

const hotelTypes = [
  { label: "هتل ", value: "hotel" },
  { label: "هتل آپارتمان", value: "hotel-apartment" },
  { label: "سوئیت آپارتمان", value: "hotel-suit" },
  { label: "ویلا باغ", value: "hotel-bagh" },
];

const typeMenuFood = [
  { label: "انتخابی ", value: "انتخابی" },
  { label: "سلف سرویس", value: "سلف سرویس" },
  { label: "بوفه", value: "بوفه" },
  { label: "صبحانه", value: "صبحانه"}
];

const cities = [
  { label: "تهران", value: "tehran" },
  { label: "مشهد", value: "mashhad" },
  { label: "اصفهان", value: "isfahan" },
  { label: "شیراز", value: "shiraz" },
  { label: "کیش", value: "kish" },
];

const starItems = [
  { label: "بدون ستاره", value: 0 },
  { label: "۱ ستاره", value: 1 },
  { label: "۲ ستاره", value: 2 },
  { label: "۳ ستاره", value: 3 },
  { label: "۴ ستاره", value: 4 },
  { label: "۵ ستاره", value: 5 },
];

const amenityTypes = [
  { label: "هتل", value: "hotel" },
  { label: "اتاق", value: "room" },
];

const transportTypes = [
  { label: "پیاده", value: "walking" },
  { label: "ماشین", value: "car" },
  { label: "تاکسی", value: "taxi" },
  { label: "مترو", value: "metro" },
  { label: "اتوبوس", value: "bus" },
];

const distanceUnits = [
  { label: "متر", value: "متر" },
  { label: "کیلومتر", value: "کیلومتر" },
];

const timeUnits = [{ label: "دقیقه", value: "دقیقه" }];

const editingHotel = computed(() => props.hotel);

const createDefaultFormData = (): Hotel => ({
  title: "",
  slug: "",
  description: "",
  thumbnail: "",
  types: "هتل",
  gallery: [],
  price: 0,
  discountPrice: 0,
  discountPercentage: 0,
  rating: 5,
  reviewCount: 0,
  city: "tehran",
  citySlug: "",
  stars: 3,
  foodMenuType: "انتخابی",
  roomCount: 1,
  floorCount: 1,
  amenities: [],
  checkInTime: "14:00",
  checkOutTime: "12:00",
  video: "",
  videoPoster: "",
  isAvailable: true,
  location: {
    address: "",
    latitude: 0,
    longitude: 0,
    mapLink: "",
    distances: [],
  },
});

const formData = ref<Hotel>(createDefaultFormData());

watchEffect(() => {
  if (
    formData.value &&
    formData.value.price &&
    formData.value.discountPrice &&
    formData.value.price > 0
  ) {
    const discountAmount = Math.abs(
      formData.value.discountPrice - formData.value.price,
    );
    const percentage = (discountAmount / formData.value.price) * 100;

    formData.value.discountPercentage = Number(Math.abs(percentage).toFixed(0));
  } else {
    formData.value.discountPercentage = 0;
  }
});

const locationAddress = computed({
  get: () => formData.value.location?.address || "",
  set: (value: string) => {
    if (formData.value.location) {
      formData.value.location.address = value;
    }
  },
});

const locationLatitude = computed({
  get: () => formData.value.location?.latitude || 0,
  set: (value: number) => {
    if (formData.value.location) {
      formData.value.location.latitude = value;
    }
  },
});

const locationLongitude = computed({
  get: () => formData.value.location?.longitude || 0,
  set: (value: number) => {
    if (formData.value.location) {
      formData.value.location.longitude = value;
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

const isSlugManuallyEdited = ref(false);

watch(
  () => props.hotel,
  (newHotel) => {
    isSlugManuallyEdited.value = false;
    formData.value = newHotel
      ? { ...createDefaultFormData(), ...newHotel }
      : createDefaultFormData();
  },
  { immediate: true },
);

const addGallerySlot = () => {
  if (formData.value.gallery.length < 100) {
    formData.value.gallery?.push("");
  }
};

const updateGalleryImage = (index: number, value: string) => {
  formData.value.gallery[index] = value;
};

const removeGalleryImage = (index: number) => {
  formData.value.gallery?.splice(index, 1);
};

const addAmenity = () => {
  formData.value.amenities.push({
    id: Date.now(),
    title: "",
    icon: "",
    type: "hotel",
  });
};

const addDistance = () => {
  formData.value.location?.distances.push({
    landmark: "",
    distance: 0,
    distanceUnit: "متر",
    time: 0,
    timeUnit: "دقیقه",
    transportType: "walking",
  });
};

const removeDistance = (index: number) => {
  formData.value.location?.distances.splice(index, 1);
};

const handleSubmit = () => {
  if (!formData.value.slug) {
    formData.value.slug = generateSlug(formData.value.title);
  }
  emit("submit", { ...formData.value });
};
</script>
