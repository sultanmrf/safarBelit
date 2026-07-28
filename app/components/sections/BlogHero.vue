<template>
  <section
    class="section-hero relative mb-10 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/90 via-primary/70 to-secondary/60 min-h-[300px] md:min-h-[420px] flex items-center"
  >
    <NuxtImg
      src="/images/banners/site-main-banner.webp"
      alt="مجله سفربلیط"
      format="webp"
      class="absolute inset-0 w-full h-full object-cover opacity-20"
    />

    <div
      class="relative z-10 w-full flex flex-col items-center text-center px-5 py-12 md:py-16 gap-5 md:gap-7"
    >
      <div class="flex flex-col gap-2">
        <h1
          class="text-white text-2xl md:text-4xl lg:text-5xl font-bold leading-tight"
        >
          مجله سفربلیط
        </h1>
        <p class="text-white/80 text-sm md:text-base lg:text-lg max-w-lg">
          راهنمای سفر، جاذبه‌های گردشگری و نکات کاربردی برای برنامه‌ریزی یک سفر
          عالی
        </p>
      </div>

      <div class="w-full max-w-lg flex gap-2">
        <UInput
          v-model="searchQuery"
          placeholder="جستجو در مقالات..."
          class="flex-1"
          size="xl"
          color="white"
          :ui="{
            base: 'h-11 md:h-12',
            rounded: 'rounded-xl',
            leading: 'pr-4',
          }"
          @keyup.enter="emit('search')"
        >
          <template #leading>
            <IconsMagnify size="sm" class="text-gray-400" />
          </template>
        </UInput>
      </div>

      <div class="flex flex-wrap justify-center gap-2 md:gap-3">
        <button
          v-for="cat in categories"
          :key="cat.value"
          class="px-4 py-1.5 md:px-5 md:py-2 rounded-full text-xs md:text-sm font-medium transition-all cursor-pointer backdrop-blur-sm"
          :class="
            selectedCategory === cat.value
              ? 'bg-white text-primary shadow-lg'
              : 'bg-white/15 text-white hover:bg-white/25'
          "
          @click="selectCategory(cat.value)"
        >
          {{ cat.label }}
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const searchQuery = defineModel<string>("searchQuery", { required: true });
const selectedCategory = defineModel<string | undefined>("selectedCategory", {
  required: true,
});

const emit = defineEmits<{
  search: [];
}>();

const categories = [
  { label: "همه", value: undefined },
  { label: "سفر و گردشگری", value: "travel" },
  { label: "راهنمای سفر", value: "guide" },
  { label: "جاذبه‌ها", value: "attractions" },
  { label: "نکات سفر", value: "tips" },
];

const selectCategory = (value: string | undefined) => {
  selectedCategory.value = value;
};
</script>
