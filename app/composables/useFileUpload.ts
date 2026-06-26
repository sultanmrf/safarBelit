interface UploadOptions {
  accept?: string;
  maxSize?: number;
  folder?: string;
}

interface UploadResult {
  url: string;
  name: string;
  size: number;
}

export const useFileUpload = (options: UploadOptions = {}) => {
  const {
    accept = "image/*",
    maxSize = 5 * 1024 * 1024,
    folder = "uploads/hotels",
  } = options;

  const isUploading = ref(false);
  const error = ref<string | null>(null);
  const preview = ref<string | null>(null);

  const validateFile = (file: File): boolean => {
    if (!file.type.startsWith("image/")) {
      error.value = "فقط فایل تصویری مجاز است";
      return false;
    }

    if (file.size > maxSize) {
      error.value = `حجم فایل نباید بیشتر از ${maxSize / 1024 / 1024}MB باشد`;
      return false;
    }

    error.value = null;
    return true;
  };

  const createPreview = (file: File): void => {
    const reader = new FileReader();
    reader.onload = (e) => {
      preview.value = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const uploadFile = async (file: File): Promise<UploadResult | null> => {
    if (!validateFile(file)) return null;

    isUploading.value = true;
    error.value = null;

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const response = await $fetch<UploadResult>("/api/upload", {
        method: "POST",
        body: formData,
      });

      createPreview(file);
      return response;
    } catch (err: any) {
      error.value = err?.message || "خطا در آپلود فایل";
      return null;
    } finally {
      isUploading.value = false;
    }
  };

  const clearPreview = (): void => {
    preview.value = null;
    error.value = null;
  };

  return {
    isUploading,
    error,
    preview,
    uploadFile,
    clearPreview,
  };
};
