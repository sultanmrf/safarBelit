<template>
  <div class="max-w-7xl mx-auto space-y-12">
    <section aria-labelledby="iran-section-title" class="grid grid-cols-12">
      <div class="col-span-5">
        <header class="flex flex-col gap-4 mb-6">
          <h2 id="iran-section-title" class="text-2xl font-bold text-gray-900">
            ایران شناسی
          </h2>
          <nav
            aria-label="دسته‌بندی شهرها"
            class="flex gap-3 overflow-x-auto pb-2"
          >
            <button
              v-for="cat in categories"
              :key="cat.slug"
              :aria-pressed="selectedCategory === cat.slug"
              :class="[
                'px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap border-none cursor-pointer transition-all duration-200',
                selectedCategory === cat.slug
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200',
              ]"
              @click="selectedCategory = cat.slug"
            >
              {{ cat.title }}
            </button>
          </nav>
        </header>

        <article
          class="grid grid-cols-1 md:grid-cols-[400px_1fr] gap-6 bg-white rounded-2xl overflow-hidden mb-5"
        >
          <NuxtImg
            src="/images/blogs/kish.jpg"
            alt="نقشه متروی تهران"
            class="w-full h-full object-cover rounded-xl aspect-video md:aspect-auto"
            loading="eager"
          />
          <div class="flex flex-col gap-4">
            <h3 class="text-xl font-bold leading-7 text-gray-900">
              <NuxtLink
                to="/blog/tehran-metro-map"
                class="hover:text-blue-600 transition-colors"
              >
                نقشه مترو تهران | آخرین آپدیت ساعت حرکت و راهنمای کامل تمام خطوط
              </NuxtLink>
            </h3>
            <div class="flex items-center gap-4 text-sm text-gray-500">
              <time datetime="2026-04-30">۱۰ اردیبهشت ۱۴۰۵</time>
              <address class="not-italic">تحریریه سفر بلیط</address>
            </div>
            <p class="text-[15px] leading-relaxed text-gray-700">
              خیابان‌های تهران به دلیل جمعیت زیادی که در خود جای داده و تعدد
              بسیار ماشین‌ها همواره...
            </p>
          </div>
        </article>
      </div>

      <ul
        class="col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 list-none"
      >
        <li v-for="post in cityPosts" :key="post.slug">
          <article
            class="flex bg-white rounded-xl overflow-hidden hover:-translate-y-1 hover:shadow-md transition-all duration-200"
          >
            <NuxtImg
              :src="post.thumbnail"
              :alt="post.title"
              class="w-28 h-20 object-cover rounded-xl"
              loading="lazy"
            />
            <div class="flex flex-col gap-3 p-4">
              <h3
                class="text-[15px] font-semibold leading-6 text-gray-900 line-clamp-2"
              >
                <NuxtLink
                  :to="`/blog/${post.slug}`"
                  class="hover:text-blue-600 transition-colors"
                >
                  {{ post.title }}
                </NuxtLink>
              </h3>
              <time
                :datetime="post.publishedAt"
                class="text-[13px] text-gray-400"
                >{{ post.readingTime }}</time
              >
            </div>
          </article>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { Blog, BlogCategory } from "~~/types/blog";

const selectedCategory = ref<string>("mashhad");

const categories: BlogCategory[] = [
  { id: 1, title: "مشهد", slug: "mashhad" },
  { id: 2, title: "تهران", slug: "tehran" },
  { id: 3, title: "کیش", slug: "kish" },
  { id: 4, title: "قشم", slug: "qeshm" },
  { id: 5, title: "شیراز", slug: "shiraz" },
];

const cityPosts: Blog[] = [
  {
    slug: "khorasan-museum",
    title: "موزه بزرگ خراسان | ساعت کاری و آدرس + قیمت بلیط",
    thumbnail: "/images/blogs/kish.jpg",
    readingTime: "۱۰ اردیبهشت ۱۴۰۵",
    publishedAt: "2026-04-30",
  },
  {
    slug: "mashhad-arghavan",
    title: "ده ارغوان مشهد یا جاذبه‌ها، تصاویر و آدرس",
    thumbnail: "/images/blogs/kish.jpg",
    readingTime: "۸ اردیبهشت ۱۴۰۵",
    publishedAt: "2026-04-28",
  },
  {
    slug: "ferdowsi-tomb",
    title: "آرامگاه فردوسی مشهد | آدرس، ساعت کاری و قیمت بلیط",
    thumbnail: "/images/blogs/kish.jpg",
    readingTime: "۴ اردیبهشت ۱۴۰۵",
    publishedAt: "2026-04-24",
  },
  {
    slug: "kish-dolphin-park",
    title: "پارک دلفین کیش کجاست | آدرس و قیمت بلیط + عکس",
    thumbnail: "/images/blogs/kish.jpg",
    readingTime: "۲ اردیبهشت ۱۴۰۵",
    publishedAt: "2026-04-22",
  },
];
</script>
