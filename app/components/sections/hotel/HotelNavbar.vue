<template>
  <div
    v-show="isVisible"
    ref="navbarEl"
    class="sticky z-5 h-11 bg-white top-16 shadow-sm"
  >
    <div class="flex items-center overflow-x-auto scrollbar-hide px-2">
      <button
        v-for="section in sections"
        :key="section.id"
        type="button"
        class="flex-shrink-0 px-4 py-3 text-sm font-medium transition-all relative whitespace-nowrap"
        :class="
          activeSection === section.id
            ? 'text-primary font-bold'
            : 'text-gray-500'
        "
        @click="scrollToSection(section.id)"
      >
        {{ section.label }}

        <span
          v-if="activeSection === section.id"
          class="absolute bottom-0 right-0 left-0 h-[3px] bg-primary rounded-full"
        />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
export interface NavSection {
  id: string;
  label: string;
}

const props = defineProps<{
  sections: NavSection[];
  galleryId: string;
}>();

const navbarEl = ref<HTMLElement | null>(null);
const activeSection = ref<string>(props.sections[0]?.id ?? "");
const isVisible = ref(false);

let observers: IntersectionObserver[] = [];

function initObservers() {
  cleanup();

  props.sections.forEach((section) => {
    const el = document.getElementById(section.id);
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          activeSection.value = section.id;
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      },
    );

    observer.observe(el);
    observers.push(observer);
  });
}

function cleanup() {
  observers.forEach((obs) => obs.disconnect());
  observers = [];
}

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  const headerHeight: number = document.querySelector("header div")?.offsetHeight ?? 0;
  const navHeight = navbarEl.value?.offsetHeight ?? 56;
  const top = el.getBoundingClientRect().top + window.scrollY - navHeight - (headerHeight + 10);

  window.scrollTo({ top, behavior: "smooth" });
  activeSection.value = id;
}

function handleScroll() {
  if (!process.client) return;

  const galleryEl = document.getElementById(props.galleryId);
  if (!galleryEl) return;

  const galleryBottom = galleryEl.offsetTop + galleryEl.offsetHeight;
  const isDesktop = window.innerWidth >= 996;

  if (isDesktop) {
    isVisible.value = window.scrollY > galleryBottom;
  } else {
    isVisible.value = true;
  }
}

onMounted(() => {
  nextTick(initObservers);

  if (process.client) {
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
  }
});

onBeforeUnmount(() => {
  cleanup();

  if (process.client) {
    window.removeEventListener("scroll", handleScroll);
    window.removeEventListener("resize", handleScroll);
  }
});
</script>
