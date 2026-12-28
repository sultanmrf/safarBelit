<template>
  <div class="space-y-6">
    <div>
      <h3 class="mb-4 text-base font-semibold">آدرس و پذیرش</h3>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <UFormField label="زمان ورود" name="checkInTime" required>
          <UInput v-model="formData.checkInTime" type="time" class="w-full" />
        </UFormField>

        <UFormField label="زمان خروج" name="checkOutTime" required>
          <UInput v-model="formData.checkOutTime" type="time" class="w-full" />
        </UFormField>
      </div>

      <UFormField label="آدرس" name="address" class="mt-4" required>
        <UInput
          v-model="formData.address"
          placeholder="آدرس هتل"
          class="w-full"
        />
      </UFormField>

      <UFormField label="شناسه خیابان (اختیاری)" name="streetId" class="mt-4">
        <UInput
          v-model.number="formData.streetId"
          type="number"
          min="1"
          placeholder="درصورت وجود خیابان مرتبط"
          class="w-full"
        />
      </UFormField>
    </div>

    <div class="mt-6">
      <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-base font-semibold">مختصات جغرافیایی</h3>
        <UButton
          v-if="hasCoordinates"
          icon="i-heroicons-trash"
          size="xs"
          color="neutral"
          variant="soft"
          @click="clearCoordinates"
        >
          حذف مختصات
        </UButton>
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <UFormField
          label="عرض جغرافیایی (Lat)"
          name="latitude"
          hint="بین ۹۰- تا ۹۰"
        >
          <UInput
            v-model.number="formData.latitude"
            type="number"
            step="any"
            min="-90"
            max="90"
            placeholder="مثال: 35.6892"
            class="w-full"
            dir="ltr"
          />
        </UFormField>

        <UFormField
          label="طول جغرافیایی (Lng)"
          name="longitude"
          hint="بین ۱۸۰- تا ۱۸۰"
        >
          <UInput
            v-model.number="formData.longitude"
            type="number"
            step="any"
            min="-180"
            max="180"
            placeholder="مثال: 51.3890"
            class="w-full"
            dir="ltr"
          />
        </UFormField>
      </div>

      <p class="mt-2 text-xs text-gray-500">
        برای تعیین موقعیت روی نقشه کلیک کنید یا هر دو فیلد را پر نمایید.
      </p>

      <div class="mt-4 h-100 overflow-hidden rounded-lg border border-gray-200">
        <LazyClientOnly>
          <LMap
            :zoom="mapZoom"
            :center="mapCenter"
            :use-global-leaflet="false"
            class="w-full h-full z-1"
            @click="onMapClick"
          >
            <LTileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
              layer-type="base"
              name="OpenStreetMap"
            />
            <LMarker v-if="hasCoordinates" :lat-lng="markerLatLng" />
          </LMap>
        </LazyClientOnly>
      </div>
    </div>

    <USeparator />

    <div>
      <h3 class="mb-4 text-base font-semibold">عکس شاخص و ویدیو معرفی</h3>

      <div class="space-y-6 grid grid-cols-2 gap-10">
        <UFormField label="تصویر شاخص" name="featuredImage" required>
          <ImageUpload
            v-model="formData.featuredImageUrl"
            label="تصویر شاخص هتل"
            :loading="isUploadingImage"
            :disabled="!canUploadMedia"
            disabled-hint="پس از ثبت هتل، بارگذاری تصویر فعال می‌شود"
            preview-height-class="h-58"
            :upload-file="uploadFeaturedFile"
            :remove-file="removeFeaturedFile"
          />
        </UFormField>

        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <UFormField label="ویدیوی معرفی" name="introVideo">
            <VideoUpload
              v-model="formData.introVideoUrl"
              label="ویدیوی معرفی هتل"
              :loading="isUploadingVideo"
              :disabled="!canUploadMedia"
              disabled-hint="پس از ثبت هتل، بارگذاری ویدیو فعال می‌شود"
              :max-size-bytes="hotelIntroVideoMaxBytes"
              :allowed-mime-types="hotelIntroVideoMimeTypes"
              preview-height-class="h-58"
              :upload-file="uploadIntroVideoFile"
              :remove-file="removeIntroVideoFile"
            />
          </UFormField>

          <UFormField label="پوستر ویدیو" name="introVideoPoster">
            <ImageUpload
              v-model="formData.introVideoPosterUrl"
              label="پوستر ویدیوی معرفی"
              :loading="isUploadingVideoPoster"
              :disabled="!canUploadVideoPoster"
              :disabled-hint="videoPosterDisabledHint"
              :max-size-bytes="hotelIntroVideoPosterMaxBytes"
              preview-height-class="h-58"
              :upload-file="uploadIntroVideoPosterFile"
              :remove-file="removeIntroVideoPosterFile"
            />
          </UFormField>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AdminHotelFormData } from "~~/types/hotel/admin";
import ImageUpload from "~/components/dashboard/ImageUpload.vue";
import VideoUpload from "~/components/dashboard/VideoUpload.vue";
import { useHotelPresentationMedia } from "~/composables/dashboard/useHotelPresentationMedia";

const props = defineProps<{ formData: AdminHotelFormData }>();

const toast = useToast();

const {
  isUploadingImage,
  isUploadingVideo,
  isUploadingVideoPoster,
  mutationError,
  uploadFeaturedImage,
  removeFeaturedImage,
  uploadIntroVideo,
  removeIntroVideo,
  uploadIntroVideoPoster,
  removeIntroVideoPoster,
} = useHotelPresentationMedia();

const defaultCenter: [number, number] = [35.6892, 51.389];

const isLatitudeValid = (value: unknown): value is number =>
  typeof value === "number" &&
  Number.isFinite(value) &&
  value >= -90 &&
  value <= 90;

const isLongitudeValid = (value: unknown): value is number =>
  typeof value === "number" &&
  Number.isFinite(value) &&
  value >= -180 &&
  value <= 180;

watch(
  () => props.formData.latitude,
  (value) => {
    if (value !== null && typeof value !== "number") {
      props.formData.latitude = null;
    }
  },
);

watch(
  () => props.formData.longitude,
  (value) => {
    if (value !== null && typeof value !== "number") {
      props.formData.longitude = null;
    }
  },
);

const hasCoordinates = computed(
  () =>
    isLatitudeValid(props.formData.latitude) &&
    isLongitudeValid(props.formData.longitude),
);

const mapCenter = computed<[number, number]>(() =>
  hasCoordinates.value
    ? [props.formData.latitude!, props.formData.longitude!]
    : defaultCenter,
);

const mapZoom = computed(() => (hasCoordinates.value ? 15 : 12));
const markerLatLng = computed<[number, number]>(() => mapCenter.value);

const clearCoordinates = () => {
  props.formData.latitude = null;
  props.formData.longitude = null;
};

const onMapClick = (event: { latlng: { lat: number; lng: number } }) => {
  props.formData.latitude = Number(event.latlng.lat.toFixed(6));
  props.formData.longitude = Number(event.latlng.lng.toFixed(6));
};

const hotelId = computed(() => props.formData.id);

const canUploadMedia = computed(
  () => typeof hotelId.value === "number" && hotelId.value > 0,
);

const hasIntroVideo = computed(() => !!props.formData.introVideoUrl?.trim());

const canUploadVideoPoster = computed(
  () => canUploadMedia.value && hasIntroVideo.value,
);

const videoPosterDisabledHint = computed(() => {
  if (!canUploadMedia.value) {
    return "پس از ثبت هتل، بارگذاری پوستر فعال می‌شود";
  }
  if (!hasIntroVideo.value) {
    return "ابتدا ویدیوی معرفی را بارگذاری کنید";
  }
  return undefined;
});

const hotelIntroVideoMaxBytes = 20 * 1024 * 1024;
const hotelIntroVideoPosterMaxBytes = 4 * 1024 * 1024;
const hotelIntroVideoMimeTypes = ["video/mp4", "video/webm", "video/ogg"];

const getMutationMessage = (): string =>
  mutationError.value || "عملیات ناموفق بود. دوباره تلاش کنید.";

const uploadFeaturedFile = async (file: File): Promise<string | null> => {
  const id = hotelId.value;
  if (!id) return null;

  const media = await uploadFeaturedImage(id, file);

  if (!media) {
    toast.add({
      title: "خطا",
      description: getMutationMessage(),
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return null;
  }

  toast.add({
    title: "موفقیت",
    description: "تصویر شاخص با موفقیت بارگذاری شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  return media.url;
};

const removeFeaturedFile = async (): Promise<boolean> => {
  const id = hotelId.value;
  if (!id) return false;

  const ok = await removeFeaturedImage(id);

  if (!ok) {
    toast.add({
      title: "خطا",
      description: getMutationMessage(),
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return false;
  }

  toast.add({
    title: "موفقیت",
    description: "تصویر شاخص حذف شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  return true;
};

const uploadIntroVideoFile = async (file: File): Promise<string | null> => {
  const id = hotelId.value;
  if (!id) return null;

  const media = await uploadIntroVideo(id, file);

  if (!media) {
    toast.add({
      title: "خطا",
      description: getMutationMessage(),
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return null;
  }

  props.formData.introVideoPosterUrl = null;

  toast.add({
    title: "موفقیت",
    description: "ویدیوی معرفی با موفقیت بارگذاری شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  return media.url;
};

const removeIntroVideoFile = async (): Promise<boolean> => {
  const id = hotelId.value;
  if (!id) return false;

  const ok = await removeIntroVideo(id);

  if (!ok) {
    toast.add({
      title: "خطا",
      description: getMutationMessage(),
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return false;
  }

  props.formData.introVideoUrl = null;
  props.formData.introVideoPosterUrl = null;

  toast.add({
    title: "موفقیت",
    description: "ویدیوی معرفی حذف شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  return true;
};

const uploadIntroVideoPosterFile = async (file: File): Promise<string | null> => {
  const id = hotelId.value;
  if (!id || !hasIntroVideo.value) return null;

  const media = await uploadIntroVideoPoster(id, file);

  if (!media) {
    toast.add({
      title: "خطا",
      description: getMutationMessage(),
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return null;
  }

  toast.add({
    title: "موفقیت",
    description: "پوستر ویدیو با موفقیت بارگذاری شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  return media.url;
};

const removeIntroVideoPosterFile = async (): Promise<boolean> => {
  const id = hotelId.value;
  if (!id) return false;

  const ok = await removeIntroVideoPoster(id);

  if (!ok) {
    toast.add({
      title: "خطا",
      description: getMutationMessage(),
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return false;
  }

  toast.add({
    title: "موفقیت",
    description: "پوستر ویدیو حذف شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  return true;
};
</script>