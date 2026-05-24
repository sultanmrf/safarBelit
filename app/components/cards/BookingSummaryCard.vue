<template>
  <div class="booking-card flex max-[420px]:flex-col items-center justify-between p-4 bg-gray-3 border border-gray-300 rounded-xl shadow-sm my-2">
    
    <div class="booking-card__info flex flex-col gap-1 max-[420px]:w-full">
      <h2 class="text-lg font-bold text-gray-900">
        رزرو هتل‌های مشهد
      </h2>
      <p class="text-sm text-gray-600">
        از ۲۹ فروردین به مدت ۱ شب (تا ۳۰ فروردین)
      </p>
    </div>

    <div class="booking-card__action max-[420px]:w-full">
      <UButton
        color="primary"
        variant="solid"
        class="flex items-center max-[420px]:justify-center max-[420px]:w-full max-[420px]:mt-2 gap-2 p-2 bg-indigo-200 text-indigo-700 hover:bg-indigo-300 rounded-lg transition-colors"
      >
      <span class="font-medium">تغییر تاریخ</span>
      <IconsDateEdit size="sm" icon-color="text-dark-main"/>
      </UButton>
    </div>
  </div>
</template>

<style scoped>

</style>
