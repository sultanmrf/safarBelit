<template>
  <div
    class="rounded-2xl border border-sky-200 bg-sky-50/60 p-4 sm:p-5"
  >
    <div class="flex flex-col gap-5 lg:flex-row lg:items-start">
      <div class="flex-1 min-w-0">
        <div
          class="relative flex min-h-40 cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-sky-300 bg-white/70 px-6 py-10 text-center transition-colors hover:border-sky-500 hover:bg-sky-50"
          :class="isDragging ? 'border-sky-500 bg-sky-100/80' : ''"
          @dragover.prevent="isDragging = true"
          @dragleave.prevent="isDragging = false"
          @drop.prevent="handleDrop"
          @click="triggerFileInput"
        >
          <input
            ref="fileInput"
            type="file"
            :accept="accept"
            multiple
            class="hidden"
            @change="handleFileChange"
          />

          <div
            class="flex size-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-600"
          >
            <UIcon
              :name="submitting ? 'i-heroicons-arrow-path' : 'i-heroicons-cloud-arrow-up'"
              class="size-7"
              :class="submitting ? 'animate-spin' : ''"
            />
          </div>

          <div class="space-y-1">
            <p class="text-sm font-semibold text-slate-800">
              عکس‌ها را اینجا بکشید و رها کنید یا برای انتخاب فایل کلیک کنید
            </p>
            <p class="text-xs text-slate-500">
              فرمت‌های مجاز: WebP — حداکثر {{ maxSizeMb.toLocaleString("fa-IR") }} مگابایت برای هر فایل
            </p>
            <p class="text-xs text-sky-700">
              {{ selectedFiles.length.toLocaleString("fa-IR") }} تصویر انتخاب شده
            </p>
          </div>
        </div>

        <p v-if="localError" class="mt-2 text-sm text-red-600">
          {{ localError }}
        </p>

        <div
          v-if="previewItems.length"
          class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4"
        >
          <div
            v-for="(item, index) in previewItems"
            :key="item.key"
            class="group relative overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <img
              :src="item.url"
              :alt="item.name"
              class="h-28 w-full object-cover"
            />
            <div
              class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/75 to-transparent px-2 pb-2 pt-8"
            >
              <p class="truncate text-[11px] text-white">{{ item.name }}</p>
            </div>
            <UButton
              icon="i-heroicons-x-mark"
              color="error"
              variant="solid"
              size="xs"
              class="absolute left-2 top-2 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
              aria-label="حذف تصویر"
              :disabled="submitting"
              @click.stop="removeSelected(index)"
            />
          </div>
        </div>
      </div>

      <div
        class="w-full rounded-xl lg:w-72 xl:w-80 lg:shrink-0 py-2"
      >
        <div class="space-y-4">
          <div>
            <p class="text-sm font-bold text-slate-900">دسته‌بندی عکس‌ها</p>
            <p class="mt-1 text-xs text-slate-500">
              برای ثبت، یک دسته‌بندی انتخاب کنید.
            </p>
          </div>

          <UFormField label="دسته‌بندی" name="gallery_category_id" required>
            <USelect
              v-model="selectedCategoryId"
              :items="categoryItems"
              :loading="categoriesLoading"
              :disabled="submitting"
              value-key="value"
              placeholder="انتخاب دسته‌بندی..."
              class="w-full"
              size="lg"
            />
          </UFormField>

          <p v-if="!categoriesLoading && !categoryItems.length" class="text-xs text-amber-700">
            دسته‌بندی‌ای ثبت نشده است. ابتدا از مدیریت دسته‌بندی گالری یک دسته ایجاد کنید.
          </p>

          <UButton
            icon="i-heroicons-plus"
            color="primary"
            block
            size="xl"
            :loading="submitting"
            :disabled="!canSubmit"
            @click="submit"
          >
            ثبت عکس ها و دسته بندی
          </UButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface CategorySelectItem {
  label: string;
  value: number;
}

interface PreviewItem {
  key: string;
  url: string;
  name: string;
}

const props = withDefaults(
  defineProps<{
    categoryItems: CategorySelectItem[];
    categoriesLoading?: boolean;
    submitting?: boolean;
    maxSizeMb?: number;
    accept?: string;
  }>(),
  {
    categoriesLoading: false,
    submitting: false,
    maxSizeMb: 1,
    accept: "image/webp",
  },
);

const emit = defineEmits<{
  submit: [payload: { galleryCategoryId: number; files: File[] }];
}>();

const fileInput = ref<HTMLInputElement | null>(null);
const isDragging = ref(false);
const localError = ref<string | null>(null);
const selectedFiles = ref<File[]>([]);
const selectedCategoryId = ref<number | undefined>(undefined);

const allowedTypes = ["image/webp"];
const maxSizeBytes = computed(() => props.maxSizeMb * 1024 * 1024);

const previewItems = computed<PreviewItem[]>(() =>
  selectedFiles.value.map((file, index) => ({
    key: `${file.name}-${file.size}-${file.lastModified}-${index}`,
    url: URL.createObjectURL(file),
    name: file.name,
  })),
);

watchEffect((onCleanup) => {
  const urls = previewItems.value.map((item) => item.url);
  onCleanup(() => {
    urls.forEach((url) => URL.revokeObjectURL(url));
  });
});

const canSubmit = computed(
  () =>
    !props.submitting &&
    !props.categoriesLoading &&
    selectedCategoryId.value !== undefined &&
    selectedFiles.value.length > 0,
);

const triggerFileInput = (): void => {
  if (props.submitting) return;
  fileInput.value?.click();
};

const validateFile = (file: File): string | null => {
  if (!allowedTypes.includes(file.type)) {
    return `فرمت فایل «${file.name}» مجاز نیست. فقط WebP پشتیبانی می‌شود.`;
  }

  if (file.size > maxSizeBytes.value) {
    return `حجم فایل «${file.name}» بیشتر از ${props.maxSizeMb.toLocaleString("fa-IR")} مگابایت است.`;
  }

  return null;
};

const addFiles = (files: File[]): void => {
  if (props.submitting || !files.length) return;

  localError.value = null;
  const accepted: File[] = [];

  for (const file of files) {
    const validationError = validateFile(file);
    if (validationError) {
      localError.value = validationError;
      continue;
    }
    accepted.push(file);
  }

  if (accepted.length) {
    selectedFiles.value = [...selectedFiles.value, ...accepted];
  }
};

const handleFileChange = (event: Event): void => {
  const target = event.target as HTMLInputElement;
  const files = Array.from(target.files ?? []);
  target.value = "";
  addFiles(files);
};

const handleDrop = (event: DragEvent): void => {
  isDragging.value = false;
  if (props.submitting) return;
  const files = Array.from(event.dataTransfer?.files ?? []);
  addFiles(files);
};

const removeSelected = (index: number): void => {
  if (props.submitting) return;
  const next = [...selectedFiles.value];
  next.splice(index, 1);
  selectedFiles.value = next;
};

const submit = (): void => {
  localError.value = null;

  if (selectedCategoryId.value === undefined) {
    localError.value = "انتخاب دسته‌بندی الزامی است.";
    return;
  }

  if (!selectedFiles.value.length) {
    localError.value = "حداقل یک تصویر انتخاب کنید.";
    return;
  }

  const invalid = selectedFiles.value.map(validateFile).find(Boolean);

  if (invalid) {
    localError.value = invalid;
    return;
  }

  emit("submit", {
    galleryCategoryId: selectedCategoryId.value,
    files: [...selectedFiles.value],
  });
};

const reset = (): void => {
  selectedFiles.value = [];
  selectedCategoryId.value = undefined;
  localError.value = null;
  isDragging.value = false;
  if (fileInput.value) {
    fileInput.value.value = "";
  }
};

defineExpose({ reset });
</script>
