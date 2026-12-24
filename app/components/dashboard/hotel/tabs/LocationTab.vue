<template>
  <div class="space-y-6">
    <div>
      <h3 class="mb-4 text-base font-semibold">آدرس و پذیرش</h3>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <UFormField label="زمان ورود" name="checkInTime">
          <UInput v-model="formData.checkInTime" type="time" class="w-full" />
        </UFormField>

        <UFormField label="زمان خروج" name="checkOutTime">
          <UInput v-model="formData.checkOutTime" type="time" class="w-full" />
        </UFormField>
      </div>

      <UFormField label="آدرس" name="address" class="mt-4">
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

    <USeparator />

    <div>
      <h3 class="mb-4 text-base font-semibold">عکس شاخص و ویدیو معرفی</h3>

      <div class="space-y-6">
        <UFormField label="تصویر شاخص" name="featuredImage">
          <ImageUpload
            v-model="formData.featuredImageUrl"
            label="تصویر شاخص هتل"
            :loading="isUploadingImage"
            :disabled="!canUploadMedia"
            disabled-hint="پس از ثبت هتل، بارگذاری تصویر فعال می‌شود"
            preview-height-class="h-48"
            :max-size-bytes="hotelFeaturedMaxBytes"
            :allowed-mime-types="hotelFeaturedMimeTypes"
            :upload-file="uploadFeaturedFile"
            :remove-file="removeFeaturedFile"
          />
        </UFormField>

        <UFormField label="ویدیوی معرفی" name="introVideo">
          <VideoUpload
            v-model="formData.introVideoUrl"
            label="ویدیوی معرفی هتل"
            :loading="isUploadingVideo"
            :disabled="!canUploadMedia"
            disabled-hint="پس از ثبت هتل، بارگذاری ویدیو فعال می‌شود"
            :max-size-bytes="hotelIntroVideoMaxBytes"
            :allowed-mime-types="hotelIntroVideoMimeTypes"
            :upload-file="uploadIntroVideoFile"
            :remove-file="removeIntroVideoFile"
          />
        </UFormField>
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
  mutationError,
  uploadFeaturedImage,
  removeFeaturedImage,
  uploadIntroVideo,
  removeIntroVideo,
} = useHotelPresentationMedia();

const hotelId = computed(() => props.formData.id);

const canUploadMedia = computed(() => typeof hotelId.value === "number" && hotelId.value > 0);

const hotelFeaturedMaxBytes = 4 * 1024 * 1024;
const hotelFeaturedMimeTypes = ["image/jpeg", "image/png", "image/webp"];

const hotelIntroVideoMaxBytes = 20 * 1024 * 1024;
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

  toast.add({
    title: "موفقیت",
    description: "ویدیوی معرفی حذف شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  return true;
};
</script>