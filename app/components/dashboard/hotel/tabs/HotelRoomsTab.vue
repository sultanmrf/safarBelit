<template>
  <div class="space-y-4">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex items-center gap-3">
        <div
          class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950 dark:text-violet-400"
        >
          <UIcon name="i-heroicons-home-modern" class="size-5" />
        </div>
        <div>
          <h3 class="text-base font-semibold text-gray-900">اتاق‌های هتل</h3>
          <p class="text-xs text-gray-500">
            فهرست و مدیریت اتاق‌های مرتبط با این هتل
          </p>
        </div>
      </div>

      <UButton
        icon="i-heroicons-plus"
        color="primary"
        variant="outline"
        disabled
      >
        افزودن اتاق
      </UButton>
    </div>

    <div
      class="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gray-200 bg-gray-50 py-16 text-center"
    >
      <UIcon name="i-heroicons-inbox" class="size-12 text-gray-300" />
      <p class="text-sm font-medium text-gray-600">اتاقی ثبت نشده</p>
      <p class="text-xs text-gray-500 max-w-md px-4">
        این بخش به‌زودی برای مدیریت اتاق‌های همین هتل در دسترس قرار
        می‌گیرد.
      </p>
    </div>
  </div>
</template>