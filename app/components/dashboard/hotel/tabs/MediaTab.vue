<template>
  <div class="space-y-8">
    <div>
      <h3 class="text-base font-semibold mb-4">تصویر شاخص</h3>
      <ImageUpload
        v-model="formData.thumbnail"
        :upload-file="uploadFile"
        :remove-file="removeFile"
      />
    </div>

    <USeparator />

    <div>
      <h3 class="text-base font-semibold mb-4">گالری تصاویر</h3>
      <GalleryUpload v-model="formData.gallery" :max="100" />
    </div>

    <USeparator />

    <div>
      <h3 class="text-base font-semibold mb-4">ویدیو معرفی</h3>
      <UFormField
        label="ویدیو هتل"
        name="video"
        hint="ویدیویی کوتاه برای معرفی هتل آپلود کنید (حداکثر ۵ دقیقه)"
      >
        <VideoUpload
          v-model="formData.video"
          v-model:poster="formData.videoPoster"
        />
      </UFormField>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Hotel } from "~~/types/hotel";
import ImageUpload from "~/components/dashboard/ImageUpload.vue";
import GalleryUpload from "~/components/dashboard/GalleryUpload.vue";
import VideoUpload from "~/components/VideoUpload.vue";

defineProps<{ formData: Hotel }>();

const { uploadFile, removeFile } =
  usePendingImageUploadHandlers("تصویر شاخص هتل");
</script>
