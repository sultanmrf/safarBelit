<template>
  <div
    class="group relative overflow-hidden rounded-2xl p-5 shadow-lg shadow-slate-900/5 ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10"
    :class="gradientClass"
  >
    <!-- Decorative blobs -->
    <div
      class="absolute -top-8 -left-8 w-28 h-28 rounded-full bg-white/15 blur-2xl transition-transform duration-500 group-hover:scale-150 group-hover:rotate-12"
    ></div>
    <div
      class="absolute -bottom-10 -right-4 w-32 h-32 rounded-full bg-black/10 blur-2xl transition-transform duration-500 group-hover:scale-125"
    ></div>

    <div class="relative flex items-start justify-between">
      <div class="flex-1 min-w-0">
        <p class="text-white/80 text-sm font-medium flex items-center gap-1.5">
          {{ title }}
        </p>
        <p class="text-3xl font-extrabold text-white mt-2.5 tracking-tight drop-shadow-sm">
          {{ value }}
        </p>
        <span
          class="inline-flex items-center gap-1 mt-3 text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/20 text-white backdrop-blur border border-white/25 shadow-inner"
        >
          <UIcon :name="trendIcon" class="w-3.5 h-3.5" />
          {{ change }}
        </span>
      </div>

      <div
        class="shrink-0 p-3.5 rounded-2xl bg-white/20 backdrop-blur border border-white/25 shadow-inner transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
      >
        <UIcon :name="icon" class="w-7 h-7 text-white drop-shadow" />
      </div>
    </div>

    <!-- Progress bar -->
    <div class="relative mt-5 h-1.5 rounded-full bg-white/20 overflow-hidden">
      <div
        class="h-full rounded-full bg-white/90 shadow transition-all duration-1000 ease-out"
        :style="{ width: `${progress}%` }"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    title?: string;
    value?: string;
    icon?: string;
    color?: string;
    change?: string;
    progress?: number;
    trendIcon?: string;
  }>(),
  {
    title: "",
    value: "",
    icon: "i-heroicons-sparkles",
    color: "blue",
    change: "",
    progress: 65,
    trendIcon: "i-heroicons-arrow-trending-up",
  }
);

const gradients: Record<string, string> = {
  blue: "bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-800",
  green: "bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-700",
  yellow: "bg-gradient-to-br from-amber-400 via-amber-500 to-orange-700",
  purple: "bg-gradient-to-br from-violet-500 via-purple-600 to-fuchsia-800",
  red: "bg-gradient-to-br from-rose-500 via-red-500 to-red-700",
};

const gradientClass = computed(() => gradients[props.color] || gradients.blue);
</script>