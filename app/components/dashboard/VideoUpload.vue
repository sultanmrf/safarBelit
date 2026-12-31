<template>
  <div class="w-full">
    <div
      v-if="!modelValue"
      class="relative flex w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-6 transition-colors dark:border-gray-700"
      :class="[
        previewHeightClass,
        disabled
          ? 'cursor-not-allowed opacity-60 hover:border-gray-300 dark:hover:border-gray-700'
          : 'cursor-pointer hover:border-primary-500',
        {
          'border-primary-500 bg-primary-50 dark:bg-primary-950':
            isDragging && !disabled,
        },
      ]"
      @dragover.prevent="onDragOver"
      @dragleave.prevent="onDragLeave"
      @drop.prevent="handleDrop"
      @click="triggerFileInput"
    >
      <input
        ref="fileInput"
        type="file"
        :accept="acceptAttribute"
        class="hidden"
        @change="handleFileChange"
      />
      <div class="flex flex-col items-center justify-center gap-3">
        <UIcon
          name="i-heroicons-video-camera"
          class="h-12 w-12 text-gray-400"
        />
        <div class="text-center">
          <p class="text-sm font-medium text-gray-700 dark:text-gray-300">
            {{
              disabled
                ? (disabledHint ?? "پس از ثبت هتل، بارگذاری ویدیو فعال می‌شود")
                : "کلیک کنید یا فایل را بکشید"
            }}
          </p>
          <p v-if="!disabled" class="mt-1 text-xs text-gray-500">
            {{ formatHint }} — حداکثر حجم: {{ maxSizeLabel }}
          </p>
        </div>
      </div>
      <div
        v-if="showLoadingOverlay"
        class="absolute inset-0 flex items-center justify-center rounded-lg bg-white/80 dark:bg-gray-900/80"
      >
        <UIcon
          name="i-heroicons-arrow-path"
          class="h-8 w-8 animate-spin text-primary-500"
        />
      </div>
    </div>

    <div v-else class="group relative">
      <video
        :src="modelValue"
        controls
        class="w-full rounded-lg bg-black object-contain"
        :class="previewHeightClass"
      />
      <div
        class="absolute inset-0 flex items-center justify-center gap-2 rounded-lg bg-black/50 opacity-0 transition-opacity group-hover:opacity-100"
      >
        <UButton
          icon="i-heroicons-arrow-path"
          color="neutral"
          size="sm"
          :disabled="disabled"
          @click="triggerFileInput"
        >
          تغییر
        </UButton>
        <UButton
          icon="i-heroicons-trash"
          color="error"
          size="sm"
          :disabled="disabled"
          @click="handleRemove"
        >
          حذف
        </UButton>
      </div>
      <input
        ref="fileInput"
        type="file"
        :accept="acceptAttribute"
        class="hidden"
        @change="handleFileChange"
      />
    </div>

    <p v-if="error" class="mt-2 text-sm text-red-500">
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue: string | null;
    label?: string;
    loading?: boolean;
    maxSizeBytes?: number;
    allowedMimeTypes?: string[];
    allowedExtensions?: string[];
    previewHeightClass?: string;
    uploadFile: (file: File) => Promise<string | null>;
    removeFile: () => Promise<boolean>;
    disabled?: boolean;
    disabledHint?: string;
  }>(),
  {
    loading: false,
    disabled: false,
    maxSizeBytes: 20 * 1024 * 1024,
    allowedMimeTypes: () => ["video/mp4", "video/webm", "video/ogg"],
    previewHeightClass: "max-h-64 min-h-48",
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: string | null];
}>();

const isDragging = ref(false);
const isUploading = ref(false);
const error = ref<string | null>(null);
const fileInput = ref<HTMLInputElement | null>(null);

const showLoadingOverlay = computed(
  () => isUploading.value || props.loading,
);

const acceptAttribute = computed(() =>
  [...props.allowedMimeTypes, ...(props.allowedExtensions ?? [])].join(","),
);

const maxSizeLabel = computed(() => {
  const kb = props.maxSizeBytes / 1024;

  if (kb < 1024) {
    return Number.isInteger(kb) ? `${kb}KB` : `${kb.toFixed(1)}KB`;
  }

  const mb = kb / 1024;
  return Number.isInteger(mb) ? `${mb}MB` : `${mb.toFixed(1)}MB`;
});

const formatHint = computed(() => {
  const types = props.allowedMimeTypes;
  const labels: string[] = [];
  if (types.includes("video/mp4") || types.includes("application/mp4")) labels.push("MP4");
  if (types.includes("video/webm")) labels.push("WebM");
  if (types.includes("video/ogg")) labels.push("OGG");
  return labels.length ? labels.join("، ") : "ویدیو";
});

const triggerFileInput = (): void => {
  if (props.disabled || showLoadingOverlay.value) return;
  fileInput.value?.click();
};

const onDragOver = (): void => {
  if (props.disabled) return;
  isDragging.value = true;
};

const onDragLeave = (): void => {
  if (props.disabled) return;
  isDragging.value = false;
};

const validateFile = (file: File): boolean => {
  const extensionAllowed = props.allowedExtensions?.some((extension) =>
    file.name.toLowerCase().endsWith(extension),
  );
  const mimeAllowed = props.allowedMimeTypes.includes(file.type.toLowerCase());
  const unknownMime = !file.type || file.type.toLowerCase() === "application/octet-stream";

  if (
    (props.allowedExtensions && !extensionAllowed) ||
    (!mimeAllowed && !(extensionAllowed && unknownMime))
  ) {
    error.value = `فرمت فایل باید ${formatHint.value} باشد`;
    return false;
  }

  if (file.size > props.maxSizeBytes) {
    error.value = `حجم فایل نباید بیشتر از ${maxSizeLabel.value} باشد`;
    return false;
  }

  error.value = null;
  return true;
};

const processFile = async (file: File): Promise<void> => {
  if (props.disabled || showLoadingOverlay.value || !validateFile(file)) return;

  isUploading.value = true;
  try {
    const url = await props.uploadFile(file);
    if (url) {
      emit("update:modelValue", url);
    }
  } finally {
    isUploading.value = false;
  }
};

const handleFileChange = async (event: Event): Promise<void> => {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];

  if (file) {
    await processFile(file);
  }

  if (target) {
    target.value = "";
  }
};

const handleDrop = async (event: DragEvent): Promise<void> => {
  isDragging.value = false;
  if (props.disabled) return;

  const file = event.dataTransfer?.files[0];

  if (file) {
    await processFile(file);
  }
};

const handleRemove = async (): Promise<void> => {
  if (props.disabled || showLoadingOverlay.value) return;

  const removed = await props.removeFile();
  if (removed) {
    emit("update:modelValue", null);
  }
};
</script>