<template>
  <section class="mb-10">
    <h2 class="text-xl font-bold text-dark-main mb-6">ایران شناسی</h2>

    <div class="grid grid-cols-3 lg:grid-cols-9 gap-2 md:gap-4">
      <BlogIranologyCard
        v-for="item in items"
        :key="item.title"
        v-bind="item"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
const items = [
  { src: "/images/cities/tehran.jpg", title: "آداب و رسوم" },
  { src: "/images/cities/mashhad.jpg", title: "صنایع دستی" },
  { src: "/images/cities/shiraz.jpg", title: "غذاهای محلی" },
  { src: "/images/cities/kish.jpg", title: "موسیقی نواحی" },
  { src: "/images/cities/tehran.jpg", title: "لباس‌های محلی" },
  { src: "/images/cities/mashhad.jpg", title: "معماری سنتی" },
  { src: "/images/cities/shiraz.jpg", title: "جشن‌ها و آیین‌ها" },
  { src: "/images/cities/kish.jpg", title: "طبیعت و اقلیم" },
  { src: "/images/cities/tehran.jpg", title: "تاریخ و تمدن" },
];
</script>
