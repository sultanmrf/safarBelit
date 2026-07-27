<script setup lang="ts">
import { useBlogSeo } from "~/composables/seo/useBlogSeo"
import BlogCardSkeleton from "~/components/skeleton/BlogCardSkeleton.vue"

const route = useRoute()
const slug = computed(() => route.params.slug as string)

const { selectedBlog, blogs, pending, error, fetchBlogBySlug, fetchBlogs } =
  useBlogs()

const slugRef = computed(() => slug.value)
const blogRef = computed(() => selectedBlog.value)

const { setupSeo, breadcrumbItems } = useBlogSeo(blogRef, slugRef)

watch(
  selectedBlog,
  (blog) => {
    if (blog) setupSeo()
  },
  { immediate: true },
)

const relatedBlogs = computed(() => {
  if (!selectedBlog.value) return []

  return blogs.value
    .filter(
      (b) =>
        b.slug !== selectedBlog.value?.slug &&
        (b.category === selectedBlog.value?.category ||
          b.tags.some((tag) => selectedBlog.value?.tags.includes(tag))),
    )
    .slice(0, 3)
})

const loadBlog = async () => {
  await fetchBlogBySlug(slug.value)

  if (selectedBlog.value) {
    await fetchBlogs({ category: selectedBlog.value.category, limit: 4 })
  }
}

onMounted(loadBlog)

watch(slug, loadBlog)

const retry = () => loadBlog()
</script>

<template>
  <div v-if="pending" class="min-h-screen px-4 py-6 max-w-4xl mx-auto">
    <BlogCardSkeleton />
  </div>

  <div
    v-else-if="error"
    class="flex min-h-screen flex-col items-center justify-center gap-4 px-4"
  >
    <p class="text-lg text-red-500">{{ error }}</p>
    <UButton variant="outline" @click="retry">تلاش مجدد</UButton>
  </div>

  <article v-else-if="selectedBlog" class="px-4 py-6 max-w-4xl mx-auto">
    <UBreadcrumb :items="breadcrumbItems" class="mb-6">
      <template #separator>
        <span class="mx-1 text-muted">/</span>
      </template>
    </UBreadcrumb>

    <header class="mb-6">
      <h1 class="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
        {{ selectedBlog.title }}
      </h1>

      <BlogMeta
        :author="selectedBlog.author"
        :published-at="selectedBlog.publishedAt"
        :reading-time="selectedBlog.readingTime"
        :category="selectedBlog.category"
      />
    </header>

    <NuxtImg
      :src="selectedBlog.thumbnail"
      :alt="selectedBlog.title"
      format="webp"
      class="w-full h-[280px] md:h-[420px] object-cover rounded-2xl mb-8"
    />

    <p class="text-lg text-gray-600 leading-8 mb-8 font-medium">
      {{ selectedBlog.excerpt }}
    </p>

    <BlogContent :content="selectedBlog.content" />

    <div v-if="selectedBlog.tags?.length" class="flex flex-wrap gap-2 mt-8">
      <UBadge
        v-for="tag in selectedBlog.tags"
        :key="tag"
        color="neutral"
        variant="soft"
      >
        {{ tag }}
      </UBadge>
    </div>

    <BlogRelated :items="relatedBlogs" />
  </article>
</template>
