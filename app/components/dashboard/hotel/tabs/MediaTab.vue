<template>
  <div class="space-y-4">
    <div class="flex items-center gap-3">
      <div
        class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-950 dark:text-primary-400"
      >
        <UIcon name="i-heroicons-photo" class="size-5" />
      </div>
      <div>
        <h3 class="text-base font-semibold text-gray-900">گالری تصاویر</h3>
        <p class="text-xs text-gray-500">
          تصاویر نمایشی هتل در گالری عمومی
        </p>
      </div>
    </div>

    <div
      class="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gray-200 bg-gray-50 py-16 text-center"
    >
      <UIcon name="i-heroicons-photo" class="size-12 text-gray-300" />
      <p class="text-sm font-medium text-gray-600">تصویری ثبت نشده</p>
      <p class="text-xs text-gray-500 max-w-md px-4">
        مدیریت و آپلود گالری از طریق API بک‌اند انجام می‌شود و در این
        نسخهٔ فرم فقط نمایش داده می‌شود.
      </p>
    </div>
  </div>
</template>