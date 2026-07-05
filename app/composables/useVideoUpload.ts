import { ref } from "vue";

interface VideoUploadResult {
  url: string;
  posterUrl?: string;
}

export const useVideoUpload = () => {
  const isUploading = ref(false);
  const uploadProgress = ref(0);
  const error = ref("");
  const preview = ref("");
  const posterPreview = ref("");

  const validateVideo = async (file: File): Promise<boolean> => {
    const validTypes = ["video/mp4", "video/webm", "video/ogg"];
    const maxSize = 50 * 1024 * 1024;
    const maxDuration = 300;

    if (!validTypes.includes(file.type)) {
      error.value = "فرمت ویدیو پشتیبانی نمی‌شود";
      return false;
    }

    if (file.size > maxSize) {
      error.value = "حجم ویدیو بیش از 50MB است";
      return false;
    }

    const video = document.createElement("video");
    video.preload = "metadata";

    return new Promise((resolve) => {
      video.onloadedmetadata = () => {
        window.URL.revokeObjectURL(video.src);
        if (video.duration > maxDuration) {
          error.value = "مدت ویدیو بیش از 5 دقیقه است";
          resolve(false);
        } else {
          resolve(true);
        }
      };
      video.src = URL.createObjectURL(file);
    });
  };

  const generatePoster = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const video = document.createElement("video");
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      video.preload = "metadata";
      video.onloadeddata = () => {
        video.currentTime = 2;
      };

      video.onseeked = () => {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx?.drawImage(video, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(
          (blob) => {
            if (blob) {
              const posterUrl = URL.createObjectURL(blob);
              posterPreview.value = posterUrl;
              resolve(posterUrl);
            }
          },
          "image/jpeg",
          0.8,
        );
      };

      video.src = URL.createObjectURL(file);
    });
  };

  const uploadVideo = async (file: File): Promise<VideoUploadResult | null> => {
    error.value = "";
    const isValid = await validateVideo(file);

    if (!isValid) return null;

    isUploading.value = true;
    uploadProgress.value = 0;
    preview.value = URL.createObjectURL(file);

    const posterUrl = await generatePoster(file);

    const formData = new FormData();
    formData.append("video", file);

    try {
      const response = await $fetch<VideoUploadResult>(
        "/api/admin/upload/video",
        {
          method: "POST",
          body: formData,
          onUploadProgress: (event) => {
            if (event.total) {
              uploadProgress.value = Math.round(
                (event.loaded / event.total) * 100,
              );
            }
          },
        },
      );

      return {
        url: response.url,
        posterUrl: posterUrl,
      };
    } catch (err) {
      error.value = "خطا در آپلود ویدیو";
      return null;
    } finally {
      isUploading.value = false;
    }
  };

  const clearPreview = () => {
    if (preview.value) URL.revokeObjectURL(preview.value);
    if (posterPreview.value) URL.revokeObjectURL(posterPreview.value);
    preview.value = "";
    posterPreview.value = "";
    error.value = "";
  };

  return {
    isUploading,
    uploadProgress,
    error,
    preview,
    posterPreview,
    uploadVideo,
    clearPreview,
  };
};
