<template>
  <div class="space-y-6">
    <div class="flex items-center gap-4">
      <UButton icon="i-heroicons-arrow-right" color="neutral" variant="ghost" aria-label="بازگشت به لیست" :disabled="busy" @click="navigateTo(listUrl)" />
      <div>
        <h1 class="text-2xl font-bold text-gray-900">
          {{ editingId === null ? "ثبت آیتم استوری جدید" : "ویرایش آیتم استوری" }}
        </h1>
        <p class="mt-1 text-sm text-gray-500">نوع رسانه، لینک مقصد و ترتیب نمایش را مشخص کنید.</p>
      </div>
      
    </div>

    <form class="space-y-6" @submit.prevent="onSubmit">
      <UCard>
        <div class="space-y-6">
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <UFormField label="نوع رسانه" name="media_type" required :error="mediaTypeError">
              <USelect v-model="mediaType" :items="mediaTypeItems" :disabled="busy || hasMedia" class="w-full" />
            </UFormField>
            <UFormField label="مدت نمایش (ثانیه، اختیاری)" name="duration_seconds" :error="durationError">
              <UInput v-model.number="duration" type="number" min="1" dir="ltr" :disabled="busy" class="w-full" />
            </UFormField>
            <UFormField label="لینک مقصد (اختیاری)" name="link_url" :error="linkError" class="sm:col-span-2">
              <UInput v-model="linkUrl" dir="ltr" placeholder="https://..." :disabled="busy" class="w-full" />
            </UFormField>
            <p v-if="hasMedia" class="text-xs text-gray-500 sm:col-span-2">برای تغییر نوع رسانه، ابتدا رسانه موجود را حذف کنید.</p>
            <UFormField label="ترتیب نمایش" name="sort_order" required :error="sortOrderError">
              <UInput v-model.number="sortOrder" type="number" min="0" dir="ltr" :disabled="busy" class="w-full" />
            </UFormField>
          </div>

          <UFormField label="رسانه آیتم">
            <p v-if="savedMediaType === 'video'" class="mb-2 text-xs text-gray-500">MP4 یا WebM دارای جریان ویدیویی معتبر، حداکثر ۵۰ MiB</p>
            <VideoUpload
              v-if="savedMediaType === 'video'"
              :key="`video-${editingId ?? 'new'}`"
              v-model="mediaUrl"
              :loading="isUploadingMedia"
              :disabled="editingId === null || busy || mediaType !== savedMediaType"
              disabled-hint="ابتدا آیتم و نوع رسانه را ذخیره کنید"
              :allowed-mime-types="['video/mp4', 'application/mp4', 'video/webm']"
              :allowed-extensions="['.mp4', '.webm']"
              :max-size-bytes="50 * 1024 * 1024"
              :upload-file="handleUpload"
              :remove-file="handleRemove"
            />

            <ImageUpload
              v-else
              :key="`image-${editingId ?? 'new'}`"
              v-model="mediaUrl"
              :loading="isUploadingMedia"
              :disabled="editingId === null || busy || mediaType !== savedMediaType"
              disabled-hint="ابتدا آیتم استوری را ذخیره کنید"
              :allowed-mime-types="['image/jpeg', 'image/png', 'image/webp']"
              :max-size-bytes="4 * 1024 * 1024"
              :upload-file="handleUpload"
              :remove-file="handleRemove"
            />
            <p v-if="mediaType !== savedMediaType" class="mt-2 text-xs text-gray-500">برای بارگذاری رسانه با نوع جدید، ابتدا تغییرات آیتم را ذخیره کنید.</p>
          </UFormField>
        </div>
        <template #footer>
          <div class="flex justify-end gap-3">
            <UButton type="button" color="neutral" variant="outline" :disabled="busy" @click="navigateTo(listUrl)">انصراف</UButton>
            <UButton type="submit" :loading="isSubmitting" :disabled="busy">
              {{ editingId === null ? "ثبت آیتم استوری" : "ذخیره تغییرات" }}
            </UButton>
          </div>
        </template>
      </UCard>
    </form>
  </div>
</template>

<script setup lang="ts">
import { useField, useForm } from "vee-validate";
import type { AdminStoryItem, AdminStoryItemPayload, StoryMediaType } from "~~/types/story";
import ImageUpload from "~/components/dashboard/ImageUpload.vue";
import VideoUpload from "~/components/dashboard/VideoUpload.vue";
import { useAdminStoryItems } from "~/composables/dashboard/useAdminStories";
import { adminStoryItemSchema } from "~/validation/admin-story.schema";

const props = defineProps<{ groupId: number; item?: AdminStoryItem }>();
const toast = useToast();
const listUrl = computed(() => `/admin/story-groups/${props.groupId}/items`);
const { busy, mutationError, isSubmitting, isUploadingMedia, saveItem, uploadMedia, removeMedia } = useAdminStoryItems(props.groupId, false);

const editingId = computed(() => props.item?.id ?? null);
const mediaUrl = ref<string | null>(props.item?.media?.url ?? null);
const hasMedia = ref(!!props.item?.media);
const savedMediaType = computed<StoryMediaType>(() => props.item?.media_type ?? "image");
const mediaTypeItems: { label: string; value: StoryMediaType }[] = [
  { label: "تصویر", value: "image" },
  { label: "ویدیو", value: "video" },
];

const toFormValues = (item?: AdminStoryItem): AdminStoryItemPayload => ({
  media_type: item?.media_type ?? "image",
  link_url: item?.link_url ?? null,
  duration_seconds: item?.duration_seconds ?? null,
  sort_order: item?.sort_order ?? 0,
});

const { handleSubmit, resetForm } = useForm<AdminStoryItemPayload>({
  validationSchema: adminStoryItemSchema,
  initialValues: toFormValues(props.item),
});
const { value: mediaType, errorMessage: mediaTypeError } = useField<StoryMediaType>("media_type");
const { value: duration, errorMessage: durationError } = useField<number | null>("duration_seconds");
const { value: linkUrl, errorMessage: linkError } = useField<string | null>("link_url");
const { value: sortOrder, errorMessage: sortOrderError } = useField<number>("sort_order");

const onSubmit = handleSubmit(async (values) => {
  if (busy.value) return;
  if (hasMedia.value && values.media_type !== savedMediaType.value) return;
  const creating = editingId.value === null;
  const item = await saveItem(editingId.value, values);
  if (!item) {
    toast.add({ title: "خطا", description: mutationError.value ?? "ذخیره ناموفق بود", color: "error" });
    return;
  }
  toast.add({
    title: "موفقیت",
    description: creating ? "آیتم استوری ثبت شد؛ اکنون می‌توانید رسانه را بارگذاری کنید." : "تغییرات ذخیره شد",
    color: "success",
  });
  if (creating) {
    await navigateTo(`${listUrl.value}/${item.id}/edit`);
    return;
  }
  await navigateTo(listUrl.value);
});

const handleUpload = async (file: File): Promise<string | null> => {
  if (editingId.value === null || busy.value || mediaType.value !== savedMediaType.value) return null;
  const media = await uploadMedia(editingId.value, file);
  if (!media?.url) {
    toast.add({ title: "خطا", description: mutationError.value ?? "بارگذاری ناموفق بود", color: "error" });
    return null;
  }
  toast.add({ title: "موفقیت", description: "رسانه ذخیره شد", color: "success" });
  hasMedia.value = true;
  return media.url;
};

const handleRemove = async (): Promise<boolean> => {
  if (editingId.value === null || busy.value || !confirm("رسانه آیتم حذف شود؟")) return false;
  const success = await removeMedia(editingId.value);
  toast.add({ title: success ? "موفقیت" : "خطا", description: success ? "رسانه حذف شد" : mutationError.value ?? "حذف ناموفق بود", color: success ? "success" : "error" });
  if (success) hasMedia.value = false;
  return success;
};
</script>
