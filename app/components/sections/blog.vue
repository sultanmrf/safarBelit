<template>
  <section class="section-blog flex flex-col gap-4 mb-8">
    <div class="flex items-center justify-between px-1">
      <h2 class="text-xl font-bold text-gray-900">مجله سفر بلیط</h2>
      <ULink to="/blogs" class="text-sm text-primary hover:underline">
        مشاهده همه
      </ULink>
    </div>

    <div v-if="pending" class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <BlogCardSkeleton v-for="n in 2" :key="n" />
    </div>

    <div v-else-if="blogs.length" class="section-blog__body">
      <SwiperBaseSlider
        :items="blogItems"
        :loop="blogItems.length > 1"
        :timer="true"
        :autoplay="{
          delay: 3000,
          disableOnInteraction: false,
        }"
        :pagination="{ clickable: true }"
        :breakpoints="{
          0: { slidesPerView: 1, spaceBetween: 12 },
          768: { slidesPerView: 2, spaceBetween: 12 },
        }"
      >
        <template #default="{ item }">
          <CardsBlogCard
            :title="item.title"
            :src="item.src"
            :link="item.link"
            :description="item.description"
            :category-label="item.categoryLabel"
            class="my-3"
          />
        </template>
      </SwiperBaseSlider>
    </div>
  </section>
</template>

<script setup lang="ts">
import { getBlogCategoryLabel, getBlogLink } from "~/utils/blog"
import BlogCardSkeleton from "~/components/skeleton/BlogCardSkeleton.vue"

const { blogs, pending, fetchFeaturedBlogs } = useBlogs()

onMounted(() => fetchFeaturedBlogs(4))

const blogItems = computed(() =>
  blogs.value.map((blog) => ({
    title: blog.title,
    src: blog.thumbnail,
    link: getBlogLink(blog.slug),
    description: blog.excerpt,
    categoryLabel: getBlogCategoryLabel(blog.category),
  })),
)
</script>

<style scoped>
@media (min-width: 768px) {
  :deep(.swiper-pagination) {
    display: none !important;
  }
}
</style>
