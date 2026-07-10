<template>
  <div class="w-full space-y-6">
    <div class="space-y-2">
      <label class="block text-sm font-medium text-gray-700">ویدیو</label>

      <div
        v-if="!localVideo"
        class="relative border-2 border-dashed rounded-lg transition-colors"
        :class="[
          isDragging
            ? 'border-primary-500 bg-primary-50'
            : 'border-gray-300 hover:border-gray-400',
          videoError ? 'border-red-500' : '',
        ]"
        @dragover.prevent="isDragging = true"
        @dragleave.prevent="isDragging = false"
        @drop.prevent="handleVideoDrop"
      >
        <input
          ref="videoInput"
          type="file"
          accept="video/mp4,video/webm,video/ogg"
          class="hidden"
          @change="handleVideoSelect"
        />

        <div
          class="p-8 text-center cursor-pointer"
          @click="$refs.videoInput?.click()"
        >
          <div class="flex flex-col items-center gap-3">
            <div
              class="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center"
            >
              <svg
                class="w-8 h-8 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
            </div>

            <div class="space-y-1">
              <p class="text-sm font-medium text-gray-700">
                ویدیو را بکشید و رها کنید یا کلیک کنید
              </p>
              <p class="text-xs text-gray-500">
                MP4, WebM یا OGG (حداکثر 50MB، تا 5 دقیقه)
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        v-if="isUploadingVideo"
        class="space-y-3 p-4 border rounded-lg bg-gray-50"
      >
        <div class="flex items-center justify-between text-sm">
          <span class="font-medium text-gray-700">در حال آپلود ویدیو...</span>
          <span class="text-gray-500">{{ uploadProgress }}%</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div
            class="h-full bg-primary-500 rounded-full transition-all duration-300"
            :style="{ width: `${uploadProgress}%` }"
          ></div>
        </div>
      </div>

      <div
        v-if="localVideo && !isUploadingVideo"
        class="relative rounded-lg overflow-hidden bg-black"
      >
        <video
          ref="videoPreview"
          :src="previewUrl || localVideo"
          controls
          class="w-full max-h-96"
        ></video>

        <button
          type="button"
          class="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center transition-colors"
          @click="handleRemoveVideo"
        >
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <p v-if="videoError" class="text-sm text-red-600">{{ videoError }}</p>
    </div>

    <div v-if="localVideo" class="space-y-2">
      <label class="block text-sm font-medium text-gray-700"
        >عکس پوستر ویدیو</label
      >
      <p class="text-xs text-gray-500 mb-2">
        عکسی که قبل از پخش ویدیو نمایش داده می‌شود
      </p>

      <div
        v-if="!localPoster"
        class="relative border-2 border-dashed rounded-lg transition-colors"
        :class="[
          isPosterDragging
            ? 'border-primary-500 bg-primary-50'
            : 'border-gray-300 hover:border-gray-400',
          posterError ? 'border-red-500' : '',
        ]"
        @dragover.prevent="isPosterDragging = true"
        @dragleave.prevent="isPosterDragging = false"
        @drop.prevent="handlePosterDrop"
      >
        <input
          ref="posterInput"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          class="hidden"
          @change="handlePosterSelect"
        />

        <div
          class="p-6 text-center cursor-pointer"
          @click="$refs.posterInput?.click()"
        >
          <div class="flex flex-col items-center gap-2">
            <div
              class="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center"
            >
              <svg
                class="w-6 h-6 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>

            <div class="space-y-1">
              <p class="text-sm font-medium text-gray-700">
                عکس پوستر را آپلود کنید
              </p>
              <p class="text-xs text-gray-500">JPG, PNG یا WebP (حداکثر 5MB)</p>
            </div>
          </div>
        </div>
      </div>

      <div
        v-if="isUploadingPoster"
        class="space-y-3 p-4 border rounded-lg bg-gray-50"
      >
        <div class="flex items-center justify-between text-sm">
          <span class="font-medium text-gray-700">در حال آپلود عکس...</span>
          <span class="text-gray-500">{{ posterUploadProgress }}%</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div
            class="h-full bg-primary-500 rounded-full transition-all duration-300"
            :style="{ width: `${posterUploadProgress}%` }"
          ></div>
        </div>
      </div>

      <div v-if="localPoster && !isUploadingPoster" class="relative">
        <div class="relative w-full max-w-md rounded-lg overflow-hidden border">
          <img
            :src="posterPreviewUrl || localPoster"
            alt="Video Poster"
            class="w-full h-auto object-cover"
          />

          <button
            type="button"
            class="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center transition-colors"
            @click="handleRemovePoster"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      <p v-if="posterError" class="text-sm text-red-600">{{ posterError }}</p>
    </div>
  </div>
</template>
<script setup lang="ts">
const props = defineProps<{
  modelValue?: string;
  poster?: string;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: string];
  "update:poster": [value: string];
}>();

const localVideo = ref(props.modelValue || "");
const localPoster = ref(props.poster || "");
const previewUrl = ref<string>("");
const posterPreviewUrl = ref<string>("");
const isDragging = ref(false);
const isPosterDragging = ref(false);
const isUploadingVideo = ref(false);
const isUploadingPoster = ref(false);
const uploadProgress = ref(0);
const posterUploadProgress = ref(0);
const videoError = ref("");
const posterError = ref("");
const videoInput = ref<HTMLInputElement>();
const posterInput = ref<HTMLInputElement>();
const videoPreview = ref<HTMLVideoElement>();

const MAX_VIDEO_SIZE = 50 * 1024 * 1024;
const MAX_POSTER_SIZE = 5 * 1024 * 1024;
const MAX_DURATION = 300;
const ALLOWED_VIDEO_FORMATS = ["video/mp4", "video/webm", "video/ogg"];
const ALLOWED_IMAGE_FORMATS = ["image/jpeg", "image/png", "image/webp"];

watch(
  () => props.modelValue,
  (newValue) => {
    localVideo.value = newValue || "";
  },
);

watch(
  () => props.poster,
  (newValue) => {
    localPoster.value = newValue || "";
  },
);

const validateVideo = (file: File): string | null => {
  if (!ALLOWED_VIDEO_FORMATS.includes(file.type)) {
    return "فرمت ویدیو باید MP4، WebM یا OGG باشد";
  }
  if (file.size > MAX_VIDEO_SIZE) {
    return `حجم ویدیو نباید بیشتر از ${MAX_VIDEO_SIZE / 1024 / 1024}MB باشد`;
  }
  return null;
};

const validatePoster = (file: File): string | null => {
  if (!ALLOWED_IMAGE_FORMATS.includes(file.type)) {
    return "فرمت عکس باید JPG، PNG یا WebP باشد";
  }
  if (file.size > MAX_POSTER_SIZE) {
    return `حجم عکس نباید بیشتر از ${MAX_POSTER_SIZE / 1024 / 1024}MB باشد`;
  }
  return null;
};

const validateDuration = (video: HTMLVideoElement): Promise<string | null> => {
  return new Promise((resolve) => {
    video.addEventListener(
      "loadedmetadata",
      () => {
        if (video.duration > MAX_DURATION) {
          resolve(
            `مدت زمان ویدیو نباید بیشتر از ${MAX_DURATION / 60} دقیقه باشد`,
          );
        } else {
          resolve(null);
        }
      },
      { once: true },
    );
  });
};

const uploadToServer = (
  file: File,
  folder: "videos" | "posters",
  onProgress: (percent: number) => void,
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    const xhr = new XMLHttpRequest();

    xhr.upload.addEventListener("progress", (event) => {
      if (event.lengthComputable) {
        const percent = Math.round((event.loaded / event.total) * 100);
        onProgress(percent);
      }
    });

    xhr.addEventListener("load", () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const response = JSON.parse(xhr.responseText);
          resolve(response.url as string);
        } catch {
          reject(new Error("پاسخ سرور نامعتبر است"));
        }
      } else {
        try {
          const err = JSON.parse(xhr.responseText);
          reject(new Error(err.message || "خطا در آپلود"));
        } catch {
          reject(new Error(`خطای سرور: ${xhr.status}`));
        }
      }
    });

    xhr.addEventListener("error", () =>
      reject(new Error("خطا در اتصال به سرور")),
    );
    xhr.addEventListener("abort", () => reject(new Error("آپلود لغو شد")));

    xhr.open("POST", "/api/upload");
    xhr.send(formData);
  });
};

const processVideo = async (file: File) => {
  videoError.value = "";

  const validationError = validateVideo(file);
  if (validationError) {
    videoError.value = validationError;
    return;
  }

  const objectUrl = URL.createObjectURL(file);
  previewUrl.value = objectUrl;

  const tempVideo = document.createElement("video");
  tempVideo.src = objectUrl;
  tempVideo.load();

  const durationError = await validateDuration(tempVideo);
  if (durationError) {
    videoError.value = durationError;
    URL.revokeObjectURL(objectUrl);
    previewUrl.value = "";
    return;
  }

  isUploadingVideo.value = true;
  uploadProgress.value = 0;

  try {
    const serverUrl = await uploadToServer(
      file,
      "videos",
      (percent) => {
        uploadProgress.value = percent;
      },
    );

    localVideo.value = serverUrl;
    emit("update:modelValue", serverUrl);
  } catch (err) {
    videoError.value =
      err instanceof Error ? err.message : "خطا در آپلود ویدیو";
    URL.revokeObjectURL(objectUrl);
    previewUrl.value = "";
  } finally {
    isUploadingVideo.value = false;
  }
};

const processPoster = async (file: File) => {
  posterError.value = "";

  const validationError = validatePoster(file);
  if (validationError) {
    posterError.value = validationError;
    return;
  }

  const objectUrl = URL.createObjectURL(file);
  posterPreviewUrl.value = objectUrl;

  isUploadingPoster.value = true;
  posterUploadProgress.value = 0;

  try {
    const serverUrl = await uploadToServer(
      file,
      "posters",
      (percent) => {
        posterUploadProgress.value = percent;
      },
    );

    localPoster.value = serverUrl;
    emit("update:poster", serverUrl);
  } catch (err) {
    posterError.value = err instanceof Error ? err.message : "خطا در آپلود عکس";
    URL.revokeObjectURL(objectUrl);
    posterPreviewUrl.value = "";
  } finally {
    isUploadingPoster.value = false;
  }
};

const handleVideoSelect = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];
  if (file) processVideo(file);
};

const handleVideoDrop = (event: DragEvent) => {
  isDragging.value = false;
  const file = event.dataTransfer?.files[0];
  if (file) processVideo(file);
};

const handlePosterSelect = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];
  if (file) processPoster(file);
};

const handlePosterDrop = (event: DragEvent) => {
  isPosterDragging.value = false;
  const file = event.dataTransfer?.files[0];
  if (file) processPoster(file);
};

const handleRemoveVideo = async() => {
  if (previewUrl.value) URL.revokeObjectURL(previewUrl.value);
  

    try {
    const response = await $fetch<{ url: string }>("/api/upload", {
      method: "DELETE",
      body: {url: localVideo.value},
    });
    debugger;
    
  localVideo.value = "";
  previewUrl.value = "";
  videoError.value = "";
  uploadProgress.value = 0;
  emit("update:modelValue", "");
  if (videoInput.value) videoInput.value.value = "";
  handleRemovePoster();

  } catch (err) {
    error.value = "خطا در حذف فایل";
    return null;
  }


};

const handleRemovePoster = () => {
  if (posterPreviewUrl.value) URL.revokeObjectURL(posterPreviewUrl.value);
  localPoster.value = "";
  posterPreviewUrl.value = "";
  posterError.value = "";
  posterUploadProgress.value = 0;
  emit("update:poster", "");
  if (posterInput.value) posterInput.value.value = "";
};

onUnmounted(() => {
  if (previewUrl.value) URL.revokeObjectURL(previewUrl.value);
  if (posterPreviewUrl.value) URL.revokeObjectURL(posterPreviewUrl.value);
});
</script>
