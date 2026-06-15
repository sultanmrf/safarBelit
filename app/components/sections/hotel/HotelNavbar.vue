<template>
  <div
    ref="navbarEl"
    class="sticky top-0 z-30 bg-white border-b border-gray-100 shadow-sm"
    dir="rtl"
  >
    <div class="flex items-center overflow-x-auto scrollbar-hide px-4">
      <button
        v-for="section in sections"
        :key="section.id"
        type="button"
        class="flex-shrink-0 px-4 py-3.5 text-sm font-medium transition-all relative whitespace-nowrap"
        :class="
          activeSection === section.id
            ? 'text-primary font-bold'
            : 'text-gray-500'
        "
        @click="scrollToSection(section.id)"
      >
        {{ section.label }}

        <!-- Active indicator -->
        <span
          v-if="activeSection === section.id"
          class="absolute bottom-0 right-0 left-0 h-0.5 bg-primary rounded-full"
        />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
export interface NavSection {
  id: string
  label: string
}

const props = defineProps<{
  sections: NavSection[]
}>()

const navbarEl = ref<HTMLElement | null>(null)
const activeSection = ref<string>(props.sections[0]?.id ?? '')

// ── Scroll spy via IntersectionObserver ──────────────────────────────────────
let observers: IntersectionObserver[] = []

function initObservers() {
  cleanup()

  props.sections.forEach((section) => {
    const el = document.getElementById(section.id)
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          activeSection.value = section.id
        }
      },
      {
        // Offset: trigger when section is in top 40% of viewport
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0,
      }
    )

    observer.observe(el)
    observers.push(observer)
  })
}

function cleanup() {
  observers.forEach((obs) => obs.disconnect())
  observers = []
}

// ── Scroll to section ─────────────────────────────────────────────────────────
function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return

  const navHeight = navbarEl.value?.offsetHeight ?? 56
  const top = el.getBoundingClientRect().top + window.scrollY - navHeight - 8

  window.scrollTo({ top, behavior: 'smooth' })
  activeSection.value = id
}

// ── Lifecycle ────────────────────────────────────────────────────────────────
onMounted(() => {
  // Wait for DOM sections to render
  nextTick(initObservers)
})

onBeforeUnmount(cleanup)
</script>
