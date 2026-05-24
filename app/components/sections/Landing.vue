<template>
  <section class="section-landing flex flex-col gap-1 mb-8">
    <div class="section-landing__title">
      <h2>اگه به اینجا رسیدی؟ یعنی سردرگم شدی!</h2>
      <p>انتخابت قطعاً یکی از ایناست.</p>
    </div>

    <div
      class="section-landing__body grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4 max-[400px]:grid-cols-1 mt-3"
    >
      <NuxtLink
        v-for="landing in listLanding"
        :to="landing.link"
        class="w-auto h-10 bg-stone-100 text-sm flex items-center justify-between border-2 hover:bg-stone-200 border-gray-200 rounded-lg p-2"
        >
        <p class="truncate">{{ landing.title }}</p>
      <IconsAngleLeft size="sm" icon-color="text-gray-2"/>
      </NuxtLink>

    </div>
  </section>
</template>

<script setup lang="ts">
   
let listLanding = [
  {
    title: "رزرو هتل در مشهد",
    link: "landing/mashhad",
  },
  {
    title: "رزرو هتل نزدیک حرم",
    link: "landing/mashhad",
  },
  {
    title: "رزرو تور لحظه آخری مشهد",
    link: "landing/mashhad",
  },
  {
    title: "رزرو هتل در مشهد",
    link: "landing/mashhad",
  },
  {
    title: "رزرو هتل در مشهد",
    link: "landing/mashhad",
  },
  {
    title: "رزرو هتل در مشهد",
    link: "landing/mashhad",
  },
    {
    title: "رزرو هتل در مشهد",
    link: "landing/mashhad",
  },
  {
    title: "رزرو هتل در مشهد",
    link: "landing/mashhad",
  },
  {
    title: "رزرو تور لحظه آخری مشهد",
    link: "landing/mashhad",
  },
  {
    title: "رزرو تور لحظه آخری مشهد",
    link: "landing/mashhad",
  },
];
</script>
