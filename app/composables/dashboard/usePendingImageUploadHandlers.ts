export const usePendingImageUploadHandlers = (resourceLabel: string) => {
  const toast = useToast();

  const uploadFile = async (_file: File): Promise<string | null> => {
    toast.add({
      title: "در دسترس نیست",
      description: `آپلود ${resourceLabel} هنوز به API بک‌اند متصل نشده است.`,
      color: "warning",
      icon: "i-heroicons-exclamation-triangle",
    });
    return null;
  };

  const removeFile = async (): Promise<boolean> => true;

  return { uploadFile, removeFile };
};