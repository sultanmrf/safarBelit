<template>
  <div class="w-full">
    <div
      v-if="!modelValue"
      class="relative border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-6 hover:border-primary-500 transition-colors cursor-pointer"
      :class="{
        'border-primary-500 bg-primary-50 dark:bg-primary-950': isDragging,
      }"
      @dragover.prevent="isDragging = true"
      @dragleave.prevent="isDragging = false"
      @drop.prevent="handleDrop"
      @click="triggerFileInput"
    >
      <input
        ref="fileInput"
        type="file"
        accept="image/*"
        class="hidden"
        @change="handleFileChange"
      />
      <div class="flex flex-col items-center justify-center gap-3">
        <UIcon name="i-heroicons-photo" class="w-12 h-12 text-gray-400" />
        <div class="text-center">
          <p class="text-sm font-medium text-gray-700 dark:text-gray-300">
            کلیک کنید یا فایل را بکشید
          </p>
          <p class="text-xs text-gray-500 mt-1">حداکثر حجم: 5MB</p>
        </div>
      </div>
      <div
        v-if="isUploading"
        class="absolute inset-0 bg-white/80 dark:bg-gray-900/80 rounded-lg flex items-center justify-center"
      >
        <UIcon
          name="i-heroicons-arrow-path"
          class="w-8 h-8 text-primary-500 animate-spin"
        />
      </div>
    </div>

    <div v-else class="relative group">
      <img
        :src="modelValue"
        :alt="label"
        class="w-full h-48 object-cover rounded-lg"
      />
      <div
        class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2"
      >
        <UButton
          icon="i-heroicons-arrow-path"
          color="neutral"
          size="sm"
          @click="triggerFileInput"
        >
          تغییر
        </UButton>
        <UButton
          icon="i-heroicons-trash"
          color="error"
          size="sm"
          @click="handleRemove"
        >
          حذف
        </UButton>
      </div>
      <input
        ref="fileInput"
        type="file"
        accept="image/*"
        class="hidden"
        @change="handleFileChange"
      />
    </div>

    <p v-if="error" class="text-sm text-red-500 mt-2">
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: string | null;
  label?: string;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: string | null];
}>();

const isDragging = ref(false);
const isUploading = ref(false);
const error = ref<string | null>(null);
const fileInput = ref<HTMLInputElement | null>(null);

let fileSelected = ref<string | null>(null);

const triggerFileInput = (): void => {
  fileInput.value?.click();
};

const validateFile = (file: File): boolean => {
  const maxSize = 5 * 1024 * 1024;
  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];

  if (!allowedTypes.includes(file.type)) {
    error.value = "فرمت فایل باید JPG، PNG، WebP یا GIF باشد";
    return false;
  }

  if (file.size > maxSize) {
    error.value = "حجم فایل نباید بیشتر از 5MB باشد";
    return false;
  }

  error.value = null;
  return true;
};

const uploadToServer = async (file: File): Promise<string | null> => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("folder", "hotels");

  try {
    const response = await $fetch<{ url: string }>("/api/upload", {
      method: "POST",
      body: formData,
    });
    debugger;
    fileSelected.value = response.url;

    return response.url;
  } catch (err) {
    error.value = "خطا در آپلود فایل";
    console.error("Upload error:", err);
    return null;
  }
};

const handleFileChange = async (event: Event): Promise<void> => {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];

  if (file && validateFile(file)) {
    isUploading.value = true;
    const url = await uploadToServer(file);
    isUploading.value = false;

    if (url) {
      emit("update:modelValue", url);
    }
  }

  if (target) {
    target.value = "";
  }
};

const handleDrop = async (event: DragEvent): Promise<void> => {
  isDragging.value = false;
  const file = event.dataTransfer?.files[0];

  if (file && validateFile(file)) {
    isUploading.value = true;
    const url = await uploadToServer(file);
    isUploading.value = false;

    if (url) {
      emit("update:modelValue", url);
    }
  }
};

const handleRemove = async() => {
  
  let fdf = fileSelected.value;
      debugger;

    try {
    const response = await $fetch<{ url: string }>("/api/upload", {
      method: "DELETE",
      body: {url: fileSelected.value},
    });
  emit("update:modelValue", null);

  } catch (err) {
    error.value = "خطا در حذف فایل";
    return null;
  }


};
</script>
