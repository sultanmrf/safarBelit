<template>
  <div class="space-y-6">
    <div class="flex items-center gap-4">
      <UButton icon="i-heroicons-arrow-right" color="neutral" variant="ghost" aria-label="بازگشت به لیست" :disabled="busy" @click="navigateTo(listUrl)" />
      <div>
        <h1 class="text-2xl font-bold text-gray-900">
          {{ editingId === null ? "ثبت گروه استوری جدید" : "ویرایش گروه استوری" }}
        </h1>
        <p class="mt-1 text-sm text-gray-500">اطلاعات گروه، زمان نمایش و کاور را مشخص کنید.</p>
      </div>
      <UButton v-if="editingId !== null" class="mr-auto" icon="i-heroicons-rectangle-stack" variant="soft" :disabled="busy" :to="`/admin/story-groups/${editingId}/items`">مدیریت آیتم‌ها</UButton>
    </div>

    <form class="space-y-6" @submit.prevent="onSubmit">
      <UCard>
        <div class="space-y-6">
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <UFormField label="عنوان گروه" name="title" required :error="titleError" class="sm:col-span-2">
              <UInput v-model="title" class="w-full" :disabled="busy" />
            </UFormField>
            <UFormField label="شروع نمایش (اختیاری)" name="starts_at" :error="startsAtError">
              <UInput v-model="startsAt" dir="ltr" placeholder="2027-01-01T00:00:00+03:30" class="w-full" :disabled="busy" />
            </UFormField>
            <UFormField label="پایان نمایش (اختیاری)" name="ends_at" :error="endsAtError">
              <UInput v-model="endsAt" dir="ltr" placeholder="2027-01-02T00:00:00+03:30" class="w-full" :disabled="busy" />
            </UFormField>
            <p class="text-xs text-gray-500 sm:col-span-2">تاریخ و ساعت به میلادی است؛ لحظه پایان در بازه نمایش محسوب نمی‌شود.</p>
            <UFormField name="is_active" class="sm:col-span-2">
              <UCheckbox v-model="isActive" label="گروه فعال باشد" :disabled="busy" />
            </UFormField>
            <UFormField label="ترتیب نمایش" name="sort_order" required :error="sortOrderError">
              <UInput v-model.number="sortOrder" type="number" min="0" dir="ltr" :disabled="busy" class="w-full" />
            </UFormField>
          </div>

          <UFormField label="کاور گروه">

            <ImageUpload

              :key="`image-${editingId ?? 'new'}`"
              v-model="mediaUrl"
              :loading="isUploadingMedia"
              :disabled="editingId === null || busy"
              disabled-hint="ابتدا گروه استوری را ذخیره کنید"
              :allowed-mime-types="['image/jpeg', 'image/png', 'image/webp']"
              :max-size-bytes="4 * 1024 * 1024"
              :upload-file="handleUpload"
              :remove-file="handleRemove"
            />
            <p class="mt-2 text-xs text-gray-500">برای نمایش عمومی، گروه باید فعال، دارای کاور و حداقل یک آیتم با رسانه معتبر باشد.</p>
          </UFormField>
        </div>
        <template #footer>
          <div class="flex justify-end gap-3">
            <UButton type="button" color="neutral" variant="outline" :disabled="busy" @click="navigateTo(listUrl)">انصراف</UButton>
            <UButton type="submit" :loading="isSubmitting" :disabled="busy">
              {{ editingId === null ? "ثبت گروه استوری" : "ذخیره تغییرات" }}
            </UButton>
          </div>
        </template>
      </UCard>
    </form>
  </div>
</template>

<script setup lang="ts">
import { useField, useForm } from "vee-validate";
import type { AdminStoryGroup, AdminStoryGroupPayload } from "~~/types/story";
import ImageUpload from "~/components/dashboard/ImageUpload.vue";
import { useAdminStoryGroups } from "~/composables/dashboard/useAdminStories";
import { adminStoryGroupSchema } from "~/validation/admin-story.schema";

const props = defineProps<{ item?: AdminStoryGroup }>();
const toast = useToast();
const listUrl = computed(() => "/admin/story-groups");
const { busy, mutationError, isSubmitting, isUploadingMedia, saveItem, uploadMedia, removeMedia } = useAdminStoryGroups(false);

const editingId = computed(() => props.item?.id ?? null);
const mediaUrl = ref<string | null>(props.item?.cover?.url ?? null);


const toFormValues = (item?: AdminStoryGroup): AdminStoryGroupPayload => ({
  title: item?.title ?? "",
  is_active: item?.is_active ?? false,
  starts_at: item?.starts_at ?? null,
  ends_at: item?.ends_at ?? null,
  sort_order: item?.sort_order ?? 0,
});

const { handleSubmit, resetForm } = useForm<AdminStoryGroupPayload>({
  validationSchema: adminStoryGroupSchema,
  initialValues: toFormValues(props.item),
});
const { value: title, errorMessage: titleError } = useField<string>("title");
const { value: isActive } = useField<boolean>("is_active");
const { value: startsAt, errorMessage: startsAtError } = useField<string | null>("starts_at");
const { value: endsAt, errorMessage: endsAtError } = useField<string | null>("ends_at");
const { value: sortOrder, errorMessage: sortOrderError } = useField<number>("sort_order");

const onSubmit = handleSubmit(async (values) => {
  if (busy.value) return;
  
  const creating = editingId.value === null;
  const item = await saveItem(editingId.value, values);
  if (!item) {
    toast.add({ title: "خطا", description: mutationError.value ?? "ذخیره ناموفق بود", color: "error" });
    return;
  }
  toast.add({
    title: "موفقیت",
    description: creating ? "گروه استوری ثبت شد؛ اکنون می‌توانید کاور را بارگذاری کنید." : "تغییرات ذخیره شد",
    color: "success",
  });
  if (creating) {
    await navigateTo(`${listUrl.value}/${item.id}/edit`);
    return;
  }
  await navigateTo(listUrl.value);
});

const handleUpload = async (file: File): Promise<string | null> => {
  if (editingId.value === null || busy.value) return null;
  const media = await uploadMedia(editingId.value, file);
  if (!media?.url) {
    toast.add({ title: "خطا", description: mutationError.value ?? "بارگذاری ناموفق بود", color: "error" });
    return null;
  }
  toast.add({ title: "موفقیت", description: "کاور ذخیره شد", color: "success" });
  return media.url;
};

const handleRemove = async (): Promise<boolean> => {
  if (editingId.value === null || busy.value || !confirm("کاور گروه حذف شود؟")) return false;
  const success = await removeMedia(editingId.value);
  toast.add({ title: success ? "موفقیت" : "خطا", description: success ? "کاور حذف شد" : mutationError.value ?? "حذف ناموفق بود", color: success ? "success" : "error" });
  return success;
};
</script>
