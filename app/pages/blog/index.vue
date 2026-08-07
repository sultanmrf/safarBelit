<script setup lang="ts">
import type { Blog } from "~~/types/blog";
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

const posts = [
  {
    slug: "best-villas-north",
    title: "بهترین ویلاهای شمال ایران برای سفر تابستانی",
    image: "/images/blogs/kish.jpg",
    category: "ویلا",
    date: "۱۴۰۵/۰۴/۱۵",
  },
  {
    slug: "cheap-hotels-mashhad",
    title: "ارزان‌ترین هتل‌های مشهد نزدیک حرم",
    image: "/images/blogs/kish.jpg",
    category: "هتل",
    date: "۱۴۰۵/۰۴/۱۰",
  },
  {
    slug: "kish-travel-guide",
    title: "راهنمای کامل سفر به کیش در فصل گرما",
    image: "/images/blogs/kish.jpg",
    category: "تور",
    date: "۱۴۰۵/۰۴/۰۵",
  },
  {
    slug: "isfahan-weekend",
    title: "سفر آخر هفته به اصفهان؛ چه ببینیم؟",
    image: "/images/blogs/kish.jpg",
    category: "گردشگری",
    date: "۱۴۰۵/۰۳/۲۸",
  },
  {
    slug: "shiraz-hotels",
    title: "بهترین هتل‌های شیراز با نزدیک‌ترین فاصله به جاذبه‌ها",
    image: "/images/blogs/kish.jpg",
    category: "هتل",
    date: "۱۴۰۵/۰۳/۲۰",
  },
];

const sliderBreakpoints = {
  0: { slidesPerView: 1.3 },
  480: { slidesPerView: 2.2 },
  768: { slidesPerView: 3 },
  1024: { slidesPerView: 5 },
};
</script>

<template>
  <div class="p-4 max-w-[1370px] mx-auto">
    <UBreadcrumb :items="breadcrumbItems" class="mb-6">
      <template #separator>
        <span class="mx-1 text-muted">/</span>
      </template>
    </UBreadcrumb>

    <SectionsBlogHero
      v-model:search-query="searchQuery"
      v-model:selected-category="selectedCategory"
      @search="runSearch"
    />

    <SectionsBlogIranology />

    <section
      class="blogs-latest w-full py-6 overflow-hidden"
      aria-label="جدیدترین نوشته‌ها"
    >
      <div
        class="blogs-latest__header flex items-center justify-between mb-4 px-1"
      >
        <h2 class="blogs-latest__title text-base font-semibold text-dark-main">
          جدیدترین نوشته‌ها
        </h2>
        <NuxtLink to="/blog" class="blogs-latest__more text-sm text-primary">
          مشاهده همه
        </NuxtLink>
      </div>

      <SwiperBaseSlider
        :items="posts"
        :space-between="12"
        :breakpoints="sliderBreakpoints"
        :timer="false"
      >
        <template #default="{ item }">
          <BlogCategoryCard :post="item" />
        </template>
      </SwiperBaseSlider>
    </section>

    <SectionsBlogCities />

    <!-- <div
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8 justify-start mt-5"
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
  -->
  </div> 
</template>
