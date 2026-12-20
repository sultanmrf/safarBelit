<template>
  <div class="space-y-6">
    <div class="flex items-center gap-4">
      <UButton icon="i-heroicons-arrow-right" color="neutral" variant="ghost" @click="navigateTo('/admin/blogs')" />
      <div>
        <h1 class="text-2xl font-bold text-gray-900">
          {{ isEditing ? "ویرایش مقاله" : "ثبت مقاله جدید" }}
        </h1>
        <p class="text-sm text-gray-500 mt-1">
          {{
            isEditing
              ? `ویرایش ${formData.title || "مقاله"}`
              : "اطلاعات مقاله جدید را وارد کنید"
          }}
        </p>
      </div>
    </div>

    <UCard>
      <div class="space-y-10 py-6">
        <section class="space-y-4">

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <UFormField label="عنوان مقاله" name="title" required>
              <UInput v-model="formData.title" placeholder="عنوان مقاله را وارد کنید" class="w-full" size="lg"/>
            </UFormField>

            <UFormField label="اسلاگ (Slug)" name="slug">
              <UInput v-model="formData.slug" placeholder="blog-post-slug" dir="ltr" class="w-full" size="lg"/>
            </UFormField>


            <UFormField label="نویسنده" name="author" required>
              <UInput v-model="formData.author" placeholder="نام نویسنده" class="w-full" size="lg"/>
            </UFormField>

          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <UFormField label="دسته‌بندی" name="category">
              <USelect v-model="formData.category" :items="BLOG_CATEGORIES" placeholder="انتخاب دسته..."
                class="w-full" size="lg"/>
            </UFormField>

            <UFormField label="زمان مطالعه" name="readingTime">
              <USelect v-model="readingTimeNum" :items="READING_TIME_OPTIONS" class="w-full" size="lg"/>
            </UFormField>

            <UFormField label="وضعیت انتشار " name="status">
              <URadioGroup v-model="formData.status" indicator="start" orientation="horizontal" variant="table" default-value="draft"                  
                :items="itemsStatusPublished"/>
            </UFormField>

          </div>

          <UFormField label="برچسب‌ها (Tags)" name="tags">
            <div class="flex flex-wrap gap-2 mb-2">
              <UBadge v-for="(tag, index) in formData.tags" :key="index" color="primary" variant="soft" size="sm"
                trailing-icon="i-heroicons-x-mark" class="cursor-pointer" @click="removeTag(index)">
                {{ tag }}
              </UBadge>
            </div>
            <UInput v-model="newTag" placeholder="برچسب جدید..." class="w-full" @keyup.enter="addTag" size="lg" />
          </UFormField>

          <ClientOnly>
            <div class="text-sm font-[500] mb-1">توضیح کوتاه <span class="text-red-500">*</span></div>
            <LazyDashboardEditorBlogEditor v-model="formData.excerpt" />
          </ClientOnly>

          <ClientOnly>
            <div class="text-sm font-[500] mb-1">توضیحات <span class="text-red-500">*</span></div>
            <LazyDashboardEditorBlogEditor v-model="formData.content" />
          </ClientOnly>
        </section>

        <USeparator />

        <section class="space-y-6">
          <div class="flex items-center gap-3">
            <div
              class="flex items-center justify-center w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950 text-violet-500">
              <UIcon name="i-heroicons-photo" class="w-5 h-5" />
            </div>
            <div>
              <h3 class="font-semibold">تصویر شاخص</h3>
              <p class="text-xs text-gray-500">تصویری که در لیست مقالات و شبکه‌های اجتماعی نمایش داده می‌شود</p>
            </div>
          </div>

          <ImageUpload
            v-model="formData.thumbnail"
            :upload-file="uploadFile"
            :remove-file="removeFile"
          />
        </section>

        <USeparator />

        <section class="space-y-6">
          <div class="flex items-center gap-3">
            <div
              class="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-500">
              <UIcon name="i-heroicons-magnifying-glass" class="w-5 h-5" />
            </div>
            <div>
              <h3 class="font-semibold">تنظیمات سئو</h3>
              <p class="text-xs text-gray-500">بهینه‌سازی برای موتورهای جستجو</p>
            </div>
          </div>

          <UFormField label="عنوان سئو" name="seo-title" hint="عنوانی که در نتایج جستجو نمایش داده می‌شود">
            <UInput v-model="formData.seo!.title" placeholder="عنوان سئو..." class="w-full" size="lg"/>
          </UFormField>

          <UFormField label="توضیحات سئو" name="seo-description" hint="توضیحات کوتاه برای موتورهای جستجو">
            <UTextarea v-model="formData.seo!.description" placeholder="توضیحات سئو..." :rows="3" class="w-full" size="lg"/>
          </UFormField>

          <UFormField label="کلمات کلیدی" name="seo-keywords" hint="هر کلمه را با Enter اضافه کنید">
            <div class="flex flex-wrap gap-2 mb-2">
              <UBadge v-for="(kw, index) in formData.seo!.keywords || []" :key="index" color="success" variant="soft"
                size="sm" trailing-icon="i-heroicons-x-mark" class="cursor-pointer" @click="removeKeyword(index)">
                {{ kw }}
              </UBadge>
            </div>
            <UInput v-model="newKeyword" placeholder="کلمه کلیدی جدید..." class="w-full" @keyup.enter="addKeyword" size="lg"/>
          </UFormField>

          <UFormField label="تصویر سئو" name="seo-image" hint="تصویری که در شبکه‌های اجتماعی نمایش داده می‌شود">
            <UInput v-model="formData.seo!.image" placeholder="/images/blog/seo-image.jpg" class="w-full" dir="ltr" size="lg" />
          </UFormField>
        </section>
      </div>

      <template #footer>
        <div class="flex items-center justify-end gap-3">
          <UButton color="neutral" variant="outline" @click="navigateTo('/admin/blogs')">
            انصراف
          </UButton>
          <UButton color="primary" :loading="isSubmitting" @click="submit">
            {{ isEditing ? "بروزرسانی مقاله" : "ثبت مقاله" }}
          </UButton>
        </div>
      </template>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import type { Blog } from "~~/types/blog";
import ImageUpload from "~/components/dashboard/ImageUpload.vue";
import {
  BLOG_CATEGORIES,
  READING_TIME_OPTIONS,
  STATUS_PUBLISHED,
} from "~/utils/dashboard/blogOptions";
import { useBlogForm } from "~/composables/dashboard/blog/useBlogForm";
import { usePendingImageUploadHandlers } from "~/composables/dashboard/usePendingImageUploadHandlers";

const props = defineProps<{ blog?: Blog | null }>();

const isEditing = computed(() => !!props.blog?.id);
const { formData, isSubmitting, buildPayload } = useBlogForm(
  () => props.blog,
);
const toast = useToast();

const { uploadFile, removeFile } =
  usePendingImageUploadHandlers("تصویر شاخص مقاله");

const newTag = ref("");
const newKeyword = ref("");

const readingTimeNum = computed({
  get: () => Number(formData.value.readingTime) || 5,
  set: (val: number) => {
    formData.value.readingTime = String(val);
  },
});

const addTag = () => {
  const tag = newTag.value.trim();
  if (tag && !formData.value.tags.includes(tag)) {
    formData.value.tags.push(tag);
  }
  newTag.value = "";
};

const removeTag = (index: number) => {
  formData.value.tags.splice(index, 1);
};

const addKeyword = () => {
  const kw = newKeyword.value.trim();
  if (!formData.value.seo) {
    formData.value.seo = {};
  }
  if (!formData.value.seo.keywords) {
    formData.value.seo.keywords = [];
  }
  if (kw && !formData.value.seo.keywords.includes(kw)) {
    formData.value.seo.keywords.push(kw);
  }
  newKeyword.value = "";
};

const itemsStatusPublished = ref([
  {
    label: 'پیش نویس',
    value: 'draft',
    class: 'w-30 h-10 p-2'
  },
  {
    label: 'منتشر شده',
    value: 'published',
    class: 'w-30 h-10 p-2'
  },
])


const removeKeyword = (index: number) => {
  formData.value.seo?.keywords?.splice(index, 1);
};

const submit = async () => {
  if (isSubmitting.value) return;
  isSubmitting.value = true;

  try {
    const payload = buildPayload();

    if (isEditing.value) {
      await $fetch(`/api/dashboard/blog/${props.blog!.id}`, {
        method: "PUT",
        body: payload,
      });
    } else {
      await $fetch("/api/dashboard/blog", {
        method: "POST",
        body: payload,
      });
    }

    toast.add({
      title: "موفقیت",
      description: isEditing.value
        ? "مقاله با موفقیت ویرایش شد"
        : "مقاله با موفقیت ثبت شد",
      color: "success",
      icon: "i-heroicons-check-circle",
    });

    navigateTo("/admin/blogs");
  } catch (err) {
    toast.add({
      title: "خطا",
      description: "خطا در ذخیره اطلاعات مقاله",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
  } finally {
    isSubmitting.value = false;
  }
};
</script>
