<script setup lang="ts">
import type { Blog } from "~~/types/blog";
import { BLOG_CATEGORY_LABELS } from "~~/types/blog";
import { getBlogCategoryLabel, getBlogLink } from "~/utils/blog";
import { useBlogsSeo } from "~/composables/seo/useBlogsSeo";
import BlogCardSkeleton from "~/components/skeleton/BlogCardSkeleton.vue";

const { setupSeo, breadcrumbItems } = useBlogsSeo();
setupSeo();

const searchQuery = ref("");
const selectedCategory = ref<string | undefined>(undefined);

const { blogs, pending, error, fetchBlogs } = useBlogs();

const runSearch = async () => {
  await fetchBlogs({
    search: searchQuery.value.trim() || undefined,
    category: selectedCategory.value,
  });
};

onMounted(runSearch);
watch(selectedCategory, runSearch);

const mapBlogCard = (blog: Blog) => ({
  title: blog.title,
  src: blog.thumbnail,
  link: getBlogLink(blog.slug),
  description: blog.excerpt,
  categoryLabel: getBlogCategoryLabel(blog.category),
});

const slides = [
  {
    image: "/images/blogs/kish.jpg",
    title: "سفر به دل طبیعت ایران",
    subtitle: "کشف مناطق بکر و دیدنی سرزمین ما",
  },
  {
    image: "/images/blogs/kish.jpg",
    title: "معماری تاریخی ایران",
    subtitle: "نگاهی به شاهکارهای معماری کهن",
  },
  {
    image: "/images/blogs/kish.jpg",
    title: "غذاهای سنتی و اصیل",
    subtitle: "طعم‌های فراموش‌نشدنی از اقصی نقاط ایران",
  },
];

const currentSlide = ref(0);
let timer: ReturnType<typeof setInterval>;

onMounted(() => {
  timer = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % slides.length;
  }, 4000);
});

onUnmounted(() => clearInterval(timer));
</script>

<template>
  <div class="p-4 max-w-[1370px] mx-auto">
    <UBreadcrumb :items="breadcrumbItems" class="mb-6">
      <template #separator>
        <span class="mx-1 text-muted">/</span>
      </template>
    </UBreadcrumb>

    <!-- Hero Slider -->
    <section
      class="relative mb-8 rounded-2xl overflow-hidden h-[320px] md:h-[420px]"
    >
      <transition-group name="fade">
        <div
          v-for="(slide, i) in slides"
          v-show="currentSlide === i"
          :key="i"
          class="absolute inset-0"
        >
          <img
            :src="slide.image"
            :alt="slide.title"
            class="w-full h-full object-cover"
          />
          <div
            class="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center px-4 gap-4"
          >
            <!-- Search inside slider -->
            <div class="flex gap-2 w-full max-w-md mt-2">
              <UInput
                v-model="searchQuery"
                placeholder="جستجو در مقالات..."
                class="flex-1 h-10"
                :ui="{ base: 'h-10' }"
                @keyup.enter="runSearch"
              >
                <template #trailing>
                  <IconsMagnify size="md" />
                </template>
              </UInput>
            </div>

            <h2 class="text-white text-2xl md:text-4xl font-bold">
              {{ slide.title }}
            </h2>
            <p class="text-white/80 text-sm md:text-lg">{{ slide.subtitle }}</p>
          </div>
        </div>
      </transition-group>

      <!-- Dots -->
      <div class="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        <button
          v-for="(_, i) in slides"
          :key="i"
          class="w-2.5 h-2.5 rounded-full transition-all"
          :class="currentSlide === i ? 'bg-white scale-125' : 'bg-white/50'"
          @click="currentSlide = i"
        />
      </div>
    </section>

    <div
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8 justify-start"
    >
      <BlogCardSkeleton v-if="pending" v-for="n in 6" :key="n" />

      <div v-else-if="error" class="col-span-full text-red-500">
        {{ error }}
      </div>

      <div
        v-else-if="!blogs.length"
        class="col-span-full text-center text-gray-500 py-12"
      >
        مقاله‌ای یافت نشد.
      </div>

      <CardsBlogCard
        v-else
        v-for="blog in blogs"
        :key="blog.slug"
        v-bind="mapBlogCard(blog)"
      />
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.6s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
