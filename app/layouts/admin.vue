<template>
  <div class="min-h-screen bg-slate-100" dir="rtl">
    <!-- Mobile overlay -->
    <div
      v-if="sidebarOpen"
      class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
      @click="sidebarOpen = false"
    ></div>

    <!-- Sidebar -->
    <aside
      class="fixed inset-y-0 right-0 w-72 bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 text-white shadow-2xl z-50 flex flex-col overflow-hidden transition-transform duration-300 ease-in-out lg:translate-x-0"
      :class="sidebarOpen ? 'translate-x-0' : 'translate-x-full'"
    >
      <!-- Decorative glow -->
      <div
        class="absolute -top-24 -left-24 w-64 h-64 bg-primary/30 rounded-full blur-3xl"
      ></div>
      <div
        class="absolute bottom-10 -right-16 w-52 h-52 bg-secondary/25 rounded-full blur-3xl"
      ></div>

      <!-- Brand -->
      <div class="relative p-6 flex items-center gap-3 border-b border-white/10">
        <div
          class="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/40 shrink-0"
        >
          <UIcon
            name="i-heroicons-building-office-2"
            class="w-6 h-6 text-white"
          />
        </div>
        <div class="flex-1 min-w-0">
          <h1 class="text-lg font-extrabold truncate">سفر بلیط</h1>
          <p class="text-xs text-white/60 font-medium truncate">
            پنل مدیریت هتل
          </p>
        </div>
        <button
          class="lg:hidden w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center cursor-pointer"
          @click="sidebarOpen = false"
        >
          <UIcon name="i-heroicons-x-mark" class="w-5 h-5 text-white" />
        </button>
      </div>

      <!-- Menu Items -->
      <nav class="relative flex-1 p-4 space-y-1.5 overflow-y-auto">
        <p
          class="px-3 pt-2 pb-1 text-[11px] font-semibold text-white/40 tracking-wide"
        >
          منوی اصلی
        </p>
        <NuxtLink
          to="/admin/dashboard"
          class="flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 hover:bg-white/10 active:scale-[0.98] group text-sm"
          active-class="bg-gradient-to-l from-primary to-secondary text-white shadow-lg shadow-primary/30 font-semibold"
          @click="sidebarOpen = false"
        >
          <span
            class="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 group-hover:bg-white/20 transition-colors shrink-0"
          >
            <UIcon name="i-heroicons-chart-bar-square" class="w-5 h-5" />
          </span>
          <span>داشبورد</span>
        </NuxtLink>

        
        <NuxtLink
          to="/admin/amenity-categories"
          class="flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 hover:bg-white/10 active:scale-[0.98] group text-sm"
          active-class="bg-gradient-to-l from-primary to-secondary text-white shadow-lg shadow-primary/30 font-semibold"
          @click="sidebarOpen = false"
        >
          <span
            class="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 group-hover:bg-white/20 transition-colors shrink-0"
          >
            <UIcon name="carbon:container-services" class="w-5 h-5" />
          </span>
          <span>مدیریت دسته بندی امکانات</span>
        </NuxtLink>

         <NuxtLink
          to="/admin/amenities"
          class="flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 hover:bg-white/10 active:scale-[0.98] group text-sm"
          active-class="bg-gradient-to-l from-primary to-secondary text-white shadow-lg shadow-primary/30 font-semibold"
          @click="sidebarOpen = false"
        >
          <span
            class="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 group-hover:bg-white/20 transition-colors shrink-0"
          >
            <UIcon name="material-symbols-light:linked-services-outline" class="w-5 h-5 text-white" />
          </span>
          <span>مدیریت امکانات</span>
        </NuxtLink>

         <NuxtLink
          to="/admin/province"
          class="flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 hover:bg-white/10 active:scale-[0.98] group text-sm"
          active-class="bg-gradient-to-l from-primary to-secondary text-white shadow-lg shadow-primary/30 font-semibold"
          @click="sidebarOpen = false"
        >
          <span
            class="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 group-hover:bg-white/20 transition-colors shrink-0"
          >
            <UIcon name="i-heroicons-map-pin" class="w-5 h-5" />
          </span>
          <span>مدیریت استان ها</span>
        </NuxtLink>

         <NuxtLink
          to="/admin/cities"
          class="flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 hover:bg-white/10 active:scale-[0.98] group text-sm"
          active-class="bg-gradient-to-l from-primary to-secondary text-white shadow-lg shadow-primary/30 font-semibold"
          @click="sidebarOpen = false"
        >
          <span
            class="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 group-hover:bg-white/20 transition-colors shrink-0"
          >
            <UIcon name="i-heroicons-building-office-2" class="w-5 h-5" />
          </span>
          <span>مدیریت شهر ها</span>
        </NuxtLink>

        <NuxtLink
          to="/admin/hotels"
          class="flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 hover:bg-white/10 active:scale-[0.98] group text-sm"
          active-class="bg-gradient-to-l from-primary to-secondary text-white shadow-lg shadow-primary/30 font-semibold"
          @click="sidebarOpen = false"
        >
          <span
            class="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 group-hover:bg-white/20 transition-colors shrink-0"
          >
            <UIcon name="i-heroicons-building-library" class="w-5 h-5" />
          </span>
          <span>مدیریت هتل‌ها</span>
        </NuxtLink>

        <NuxtLink
          to="/admin/rooms"
          class="flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 hover:bg-white/10 active:scale-[0.98] group text-sm"
          active-class="bg-gradient-to-l from-primary to-secondary text-white shadow-lg shadow-primary/30 font-semibold"
          @click="sidebarOpen = false"
        >
          <span
            class="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 group-hover:bg-white/20 transition-colors shrink-0"
          >
            <UIcon name="i-heroicons-home-modern" class="w-5 h-5" />
          </span>
          <span>مدیریت اتاق‌ها</span>
        </NuxtLink>

        <NuxtLink
          to="/admin/blogs"
          class="flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 hover:bg-white/10 active:scale-[0.98] group text-sm"
          active-class="bg-gradient-to-l from-primary to-secondary text-white shadow-lg shadow-primary/30 font-semibold"
          @click="sidebarOpen = false"
        >
          <span
            class="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 group-hover:bg-white/20 transition-colors shrink-0"
          >
            <UIcon name="i-heroicons-newspaper" class="w-5 h-5" />
          </span>
          <span>مدیریت مقالات</span>
        </NuxtLink>

        <NuxtLink
          to="/admin/comments"
          class="flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 hover:bg-white/10 active:scale-[0.98] group text-sm"
          active-class="bg-gradient-to-l from-primary to-secondary text-white shadow-lg shadow-primary/30 font-semibold"
          @click="sidebarOpen = false"
        >
          <span
            class="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 group-hover:bg-white/20 transition-colors shrink-0"
          >
            <UIcon name="i-heroicons-newspaper" class="w-5 h-5" />
          </span>
          <span>مدیریت نظرات</span>
        </NuxtLink>

        <NuxtLink
          to="/admin/categories"
          class="flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 hover:bg-white/10 active:scale-[0.98] group text-sm"
          active-class="bg-gradient-to-l from-primary to-secondary text-white shadow-lg shadow-primary/30 font-semibold"
          @click="sidebarOpen = false"
        >
          <span
            class="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 group-hover:bg-white/20 transition-colors shrink-0"
          >
            <UIcon name="i-heroicons-tag" class="w-5 h-5 text-white" />
          </span>
          <span>مدیریت دسته بندی ها</span>
        </NuxtLink>

        <NuxtLink
          to="/admin/banners"
          class="flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 hover:bg-white/10 active:scale-[0.98] group text-sm"
          active-class="bg-gradient-to-l from-primary to-secondary text-white shadow-lg shadow-primary/30 font-semibold"
          @click="sidebarOpen = false"
        >
          <span
            class="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 group-hover:bg-white/20 transition-colors shrink-0"
          >
            <UIcon name="i-heroicons-photo" class="w-5 h-5 text-white" />
          </span>
          <span>مدیریت بنر ها</span>
        </NuxtLink>

        <NuxtLink
          to="/admin/cities"
          class="flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 hover:bg-white/10 active:scale-[0.98] group text-sm"
          active-class="bg-gradient-to-l from-primary to-secondary text-white shadow-lg shadow-primary/30 font-semibold"
          @click="sidebarOpen = false"
        >
          <span
            class="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 group-hover:bg-white/20 transition-colors shrink-0"
          >
            <UIcon name="i-heroicons-map-pin" class="w-5 h-5 text-white" />
          </span>
          <span>مدیریت شهر و استان ها</span>
        </NuxtLink>

        <div class="my-4 border-t border-white/10"></div>

        <p
          class="px-3 pt-2 pb-1 text-[11px] font-semibold text-white/40 tracking-wide"
        >
          تنظیمات
        </p>
        <button
          class="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 hover:bg-red-500/15 hover:text-red-300 active:scale-[0.98] group"
        >
          <span
            class="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 group-hover:bg-red-500/25 transition-colors shrink-0"
          >
            <UIcon
              name="i-heroicons-arrow-left-on-rectangle"
              class="w-5 h-5"
            />
          </span>
          <span>خروج</span>
        </button>
      </nav>

      <!-- Sidebar footer -->
      <div class="relative p-4 border-t border-white/10">
        <div
          class="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur"
        >
          <div
            class="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-slate-900 font-bold shrink-0"
          >
            م
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold truncate">مدیر هتل</p>
            <p class="text-xs text-white/50 truncate">admin@hotel.ir</p>
          </div>
          <UIcon
            name="i-heroicons-chevron-up-down"
            class="w-4 h-4 text-white/40 shrink-0"
          />
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="lg:mr-72 flex flex-col min-h-screen">
      <!-- Top Bar -->
      <header
        class="bg-white/80 backdrop-blur-lg border-b border-slate-200/70 sticky top-0 z-30"
      >
        <div
          class="px-4 sm:px-6 md:px-8 py-3.5 flex justify-between items-center gap-3"
        >
          <div class="flex items-center gap-2 md:gap-3 min-w-0">
            <button
              class="lg:hidden w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center cursor-pointer shrink-0"
              @click="sidebarOpen = true"
            >
              <UIcon name="i-heroicons-bars-3" class="w-5 h-5 text-slate-600" />
            </button>
            <div class="hidden md:block relative">
              <UIcon
                name="i-heroicons-magnifying-glass"
                class="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2"
              />
              <input
                type="text"
                placeholder="جستجو در پنل..."
                class="w-64 xl:w-72 bg-slate-100 rounded-xl pr-10 pl-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/40 focus:bg-white transition-all placeholder:text-slate-400"
              />
            </div>
            <button
              class="md:hidden w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center cursor-pointer shrink-0"
            >
              <UIcon
                name="i-heroicons-magnifying-glass"
                class="w-5 h-5 text-slate-600"
              />
            </button>
          </div>

          <div class="flex items-center gap-1.5 md:gap-2">
            <div
              class="relative w-9 h-9 md:w-10 md:h-10 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center cursor-pointer"
            >
              <UIcon name="i-heroicons-bell" class="w-5 h-5 text-slate-600" />
              <span
                class="absolute -top-1 -left-1 w-4.5 h-4.5 min-w-4.5 min-h-4.5 rounded-full bg-gradient-to-br from-red-500 to-rose-600 text-white text-[10px] font-bold flex items-center justify-center shadow"
              >
                3
              </span>
            </div>
            <button
              class="hidden sm:flex w-9 h-9 md:w-10 md:h-10 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors items-center justify-center cursor-pointer"
            >
              <UIcon
                name="i-heroicons-cog-6-tooth"
                class="w-5 h-5 text-slate-600"
              />
            </button>
            <div class="w-px h-7 md:h-8 bg-slate-200 mx-1 md:mx-2"></div>
            <button
              class="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-shadow cursor-pointer"
            >
              <UIcon
                name="i-heroicons-user-circle"
                class="w-6 h-6 text-white"
              />
            </button>
          </div>
        </div>
      </header>

      <!-- Page Content -->
      <main class="admin-panel-main flex-1 p-4 sm:p-6 md:p-8">
        <slot />
      </main>

      <!-- Footer -->
      <footer
        class="px-4 sm:px-8 py-4 text-center text-xs text-slate-400 border-t border-slate-200/70"
      >
        © ۱۴۰6 سفر بلیط — پنل مدیریت هتل
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
const sidebarOpen = ref(false);

 useSeoMeta({
      title: 'پنل مدیریت',
    });

const route = useRoute();
watch(
  () => route.fullPath,
  () => {
    sidebarOpen.value = false;
  }
);

watch(sidebarOpen, (open) => {
  if (import.meta.client) {
    document.body.style.overflow = open ? "hidden" : "";
  }
});
</script>

<style scoped>
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.15);
  border-radius: 4px;
}
</style>