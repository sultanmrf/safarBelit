<template>
  <div class="space-y-8">
    <div>
      <h3 class="text-base font-semibold mb-4">تصویر شاخص</h3>
      <ImageUpload
        v-model="formData.extra.thumbnail"
        :upload-file="uploadFile"
        :remove-file="removeFile"
      />
    </div>

    <USeparator />

    <div>
      <h3 class="text-base font-semibold mb-4">گالری تصاویر</h3>
      <GalleryUpload v-model="formData.extra.gallery" :max="100" />
    </div>

    <USeparator />

    <div>
      <h3 class="text-base font-semibold mb-4">ویدیو معرفی</h3>
      <UFormField
        label="ویدیو هتل"
        name="extra.video"
        hint="ویدیویی کوتاه برای معرفی هتل آپلود کنید (حداکثر ۵ دقیقه)"
      >
        <VideoUpload
          v-model="formData.extra.video"
          v-model:poster="formData.extra.videoPoster"
        />
      </UFormField>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AdminHotelFormData } from "~~/types/hotel/admin";
import ImageUpload from "~/components/dashboard/ImageUpload.vue";
import GalleryUpload from "~/components/dashboard/GalleryUpload.vue";
import VideoUpload from "~/components/VideoUpload.vue";
import { usePendingImageUploadHandlers } from "~/composables/dashboard/usePendingImageUploadHandlers";

defineProps<{ formData: AdminHotelFormData }>();

const { uploadFile, removeFile } =
  usePendingImageUploadHandlers("تصویر شاخص هتل");
</script>