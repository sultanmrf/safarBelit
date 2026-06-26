<template>
  <div class="min-h-screen bg-gray-50" dir="rtl">
    <!-- Sidebar -->
    <div
      class="fixed inset-y-0 right-0 w-64 bg-white border-l border-gray-200 shadow-lg"
    >
      <div class="p-6 border-b">
        <div class="flex items-center gap-3">
          <UIcon
            name="i-heroicons-building-office-2"
            class="w-8 h-8 text-blue-600"
          />
          <h1 class="text-xl font-bold text-gray-900">هتل داشبورد</h1>
        </div>
      </div>

      <!-- Menu Items -->
      <nav class="p-4 space-y-2">
        <NuxtLink
          to="/admin/dashboard"
          class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition"
          active-class="bg-blue-50 text-blue-600 font-semibold"
        >
          <UIcon name="i-heroicons-chart-bar-square" class="w-5 h-5" />
          <span>داشبورد</span>
        </NuxtLink>

        <NuxtLink
          to="/admin/reservations"
          class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition"
          active-class="bg-blue-50 text-blue-600 font-semibold"
        >
          <UIcon name="i-heroicons-calendar" class="w-5 h-5" />
          <span>رزروها</span>
        </NuxtLink>

        <NuxtLink
          to="/admin/hotels"
          class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition"
          active-class="bg-blue-50 text-blue-600 font-semibold"
        >
          <UIcon name="i-heroicons-building-library" class="w-5 h-5" />
          <span>هتل‌ها</span>
        </NuxtLink>

        <NuxtLink
          to="/admin/rooms"
          class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition"
          active-class="bg-blue-50 text-blue-600 font-semibold"
        >
          <UIcon name="i-heroicons-home" class="w-5 h-5" />
          <span>اتاق‌ها</span>
        </NuxtLink>

        <NuxtLink
          to="/admin/guests"
          class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition"
          active-class="bg-blue-50 text-blue-600 font-semibold"
        >
          <UIcon name="i-heroicons-users" class="w-5 h-5" />
          <span>میهمانان</span>
        </NuxtLink>

        <NuxtLink
          to="/admin/reports"
          class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition"
          active-class="bg-blue-50 text-blue-600 font-semibold"
        >
          <UIcon name="i-heroicons-document-chart-bar" class="w-5 h-5" />
          <span>گزارش‌ها</span>
        </NuxtLink>

        <UDivider class="my-4" />

        <button
          class="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition text-red-600"
        >
          <UIcon name="i-heroicons-arrow-left-on-rectangle" class="w-5 h-5" />
          <span>خروج</span>
        </button>
      </nav>
    </div>

    <!-- Main Content -->
    <div class="mr-64">
      <!-- Top Bar -->
      <div class="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div class="px-8 py-4 flex justify-between items-center">
          <h2 class="text-2xl font-bold text-gray-900">مدیریت هتل</h2>
          <div class="flex items-center gap-4">
            <UButton color="secondary" variant="ghost" icon="i-heroicons-bell" />
            <UButton
              color="secondary"
              variant="ghost"
              icon="i-heroicons-cog-6-tooth"
            />
            <UButton
              color="secondary"
              variant="ghost"
              icon="i-heroicons-user-circle"
              size="lg"
            />
          </div>
        </div>
      </div>

      <!-- Page Content -->
      <div class="p-8">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: #d1d5db;
  border-radius: 4px;
}
</style>
