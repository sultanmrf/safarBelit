<template>
  <div class="space-y-4">
    <div
      v-if="modelValue.length"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      <div
        v-for="(image, index) in modelValue"
        :key="image"
        class="relative group"
      >
        <img
          :src="image"
          :alt="`تصویر ${index + 1}`"
          class="w-full h-40 object-cover rounded-lg"
        />
        <div
          class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2"
        >
          <UButton
            icon="i-heroicons-arrow-path"
            color="neutral"
            size="sm"
            @click="triggerReplace(index)"
          >
            تغییر
          </UButton>
          <UButton
            icon="i-heroicons-trash"
            color="error"
            size="sm"
            @click="removeImage(index)"
          >
            حذف
          </UButton>
        </div>
      </div>
    </div>

    <div
      v-if="uploading.length"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      <div
        v-for="item in uploading"
        :key="item.name"
        class="h-40 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg flex flex-col items-center justify-center gap-2 p-3"
      >
        <UIcon
          name="i-heroicons-arrow-path"
          class="w-8 h-8 text-primary-500 animate-spin"
        />
        <p class="text-xs text-gray-500 truncate w-full text-center">
          {{ item.name }}
        </p>
      </div>
    </div>

    <div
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
        accept="image/jpeg,image/png,image/webp"
        multiple
        class="hidden"
        @change="handleFileChange"
      />
      <div class="flex flex-col items-center justify-center gap-3">
        <UIcon name="i-heroicons-photo" class="w-12 h-12 text-gray-400" />
        <div class="text-center">
          <p class="text-sm font-medium text-gray-700 dark:text-gray-300">
            کلیک کنید یا چند فایل را بکشید
          </p>
          <p class="text-xs text-gray-500 mt-1">
            {{ modelValue.length }}/{{ max }} عکس
          </p>
        </div>
      </div>
    </div>

    <p v-if="error" class="text-sm text-red-500">
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue: string[];
    max?: number;
  }>(),
  { max: 100 },
);

const emit = defineEmits<{
  "update:modelValue": [value: string[]];
}>();

const isDragging = ref(false);
const fileInput = ref<HTMLInputElement | null>(null);
const error = ref<string | null>(null);
const uploading = ref<{ name: string }[]>([]);
const replaceIndex = ref<number | null>(null);

const sessionUploaded = new Set<string>();

const triggerFileInput = (): void => {
  fileInput.value?.click();
};

const validateFile = (file: File): boolean => {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
  const maxSize = 5 * 1024 * 1024;

  if (!allowedTypes.includes(file.type)) {
    error.value = "فرمت فایل باید JPG، PNG یا WebP باشد";
    return false;
  }

  if (file.size > maxSize) {
    error.value = "حجم هر فایل نباید بیشتر از 5MB باشد";
    return false;
  }

  return true;
};

const uploadOne = async (file: File): Promise<string | null> => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("folder", "hotels");

  try {
    const response = await $fetch<{ url: string }>("/api/upload", {
      method: "POST",
      body: formData,
    });
    sessionUploaded.add(response.url);
    return response.url;
  } catch (err) {
    error.value = "خطا در آپلود فایل";
    console.error("Upload error:", err);
    return null;
  }
};

const removeFromUploading = (item: { name: string }): void => {
  const index = uploading.value.indexOf(item);
  if (index !== -1) {
    uploading.value.splice(index, 1);
  }
};

const uploadFiles = async (files: File[]): Promise<void> => {
  const validFiles = files.filter((file) => validateFile(file));
  if (!validFiles.length) {
    return;
  }

  const remaining = props.max - props.modelValue.length - uploading.value.length;
  debugger;
  if (remaining <= 0) {
    error.value = `حداکثر ${props.max} عکس مجاز است`;
    return;
  }

  const selected = validFiles.slice(0, remaining);
  const items = selected.map((file) => ({ name: file.name }));
  uploading.value.push(...items);
  
  error.value = null;

  const uploadedUrls: string[] = [];
  let failed = 0;

  await Promise.all(
    selected.map(async (file, i) => {
      const url = await uploadOne(file);
      if (url) {
        uploadedUrls.push(url);
      } else {
        failed++;
      }
      removeFromUploading(items[i]);
    }),
  );

  if (uploadedUrls.length) {
    emit("update:modelValue", [...props.modelValue, ...uploadedUrls]);
  }

  if (failed) {
    error.value = `${failed} فایل با خطا مواجه شد`;
  }
};

const replaceImage = async (index: number, file: File): Promise<void> => {
  if (!validateFile(file)) {
    return;
  }

  const oldUrl = props.modelValue[index];
  const item = { name: file.name };
  uploading.value.push(item);
  error.value = null;

  const url = await uploadOne(file);
  removeFromUploading(item);

  if (url) {
    const list = [...props.modelValue];
    list[index] = url;
    emit("update:modelValue", list);

    if (oldUrl && sessionUploaded.has(oldUrl)) {
      try {
        await $fetch("/api/upload", { method: "DELETE", body: { url: oldUrl } });
      } catch {
        console.error("Failed to delete old image:", oldUrl);
      }
    }
  }
};

const removeImage = async (index: number): Promise<void> => {
  const url = props.modelValue[index];
  const list = [...props.modelValue];
  list.splice(index, 1);
  emit("update:modelValue", list);

  if (url && sessionUploaded.has(url)) {
    try {
      await $fetch("/api/upload", { method: "DELETE", body: { url } });
    } catch {
      console.error("Failed to delete image:", url);
    }
  }
};

const handleFileChange = (event: Event): void => {
  const target = event.target as HTMLInputElement;
  const files = Array.from(target.files ?? []);
  target.value = "";

  if (replaceIndex.value !== null) {
    const index = replaceIndex.value;
    replaceIndex.value = null;
    if (files[0]) {
      replaceImage(index, files[0]);
    }
  } else {
    uploadFiles(files);
  }
};

const handleDrop = (event: DragEvent): void => {
  isDragging.value = false;
  const files = Array.from(event.dataTransfer?.files ?? []);
  if (files.length) {
    uploadFiles(files);
  }
};

const triggerReplace = (index: number): void => {
  replaceIndex.value = index;
  triggerFileInput();
};
</script>
