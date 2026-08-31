<template>
  <section
    class="blog-toc w-full overflow-hidden rounded-xl border border-gray-200 bg-white my-4"
    aria-labelledby="blog-toc-title"
  >
    <button
      type="button"
      class="blog-toc__trigger flex w-full items-center bg-gray-100 justify-between gap-4 px-5 py-5 text-right transition-colors duration-200 hover:bg-gray-50 sm:px-7"
      :aria-expanded="isOpen"
      aria-controls="blog-toc-panel"
      @click="toggleToc"
    >
      <span
        id="blog-toc-title"
        class="blog-toc__title text-md font-bold leading-8 text-gray-950 sm:text-lg"
      >
        سرفصل‌های این مقاله
      </span>

      <span
        class="blog-toc__action flex shrink-0 items-center gap-2 text-lg font-medium text-primary"
      >
        <span class="blog-toc__action-text">
          {{ isOpen ? 'بستن' : 'نمایش' }}
        </span>

        <svg
          class="blog-toc__chevron h-6 w-6 transition-transform duration-200"
          :class="{ 'rotate-180': isOpen }"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 9L12 15L18 9"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
    </button>

    <nav
      v-show="isOpen"
      id="blog-toc-panel"
      class="blog-toc__panel border-t border-gray-100 px-5 py-5 sm:px-7"
      aria-label="فهرست مطالب مقاله"
    >
      <ol class="blog-toc__list space-y-3">
        <li
          v-for="(item, index) in items"
          :key="item.id"
          class="blog-toc__item"
        >
          <a
            :href="`#${item.id}`"
            class="blog-toc__link group flex items-center gap-3 text-sm leading-7 text-gray-600 transition-colors duration-200 hover:text-primary sm:text-base"
            @click.prevent="scrollToHeading(item.id)"
          >
            <span
              class="blog-toc__number flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary"
            >
              {{ index + 1 }}
            </span>

            <span class="blog-toc__label">
              {{ item.label }}
            </span>
          </a>
        </li>
      </ol>
    </nav>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'

type TocItem = {
  id: string
  label: string
}

const props = defineProps<{
  defaultOpen?: boolean
}>()

const isOpen = ref(props.defaultOpen ?? false)
const items = ref<TocItem[]>([])

const toggleToc = () => {
  isOpen.value = !isOpen.value
}

const generateToc = () => {
  const article = document.querySelector('.blog-content')

  if (!article) return

  const headings = article.querySelectorAll('h2')

  items.value = Array.from(headings).map((heading, index) => {
    let id = heading.id

    if (!id) {
      id = `section-${index + 1}`
      heading.id = id
    }

    return {
      id,
      label: heading.textContent?.trim() || `بخش ${index + 1}`
    }
  })
}

const scrollToHeading = (id: string) => {
  const headingElement = document.getElementById(id)

  if (!headingElement) return

  headingElement.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
}

onMounted(() => {
  generateToc()
})
</script>
