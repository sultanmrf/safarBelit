<template>
  <div
    v-if="isMobile"
    class="absolute top-70 left-1/2 -translate-x-1/2 z-10 w-[130px] h-[60px] backdrop-blur-xs bg-transparent flex items-center justify-center touch-none select-none"
    :style="{ transform: `translateY(${panelTranslateY}px)` }"
    @mousedown="startMouseDrag"
    @touchstart.prevent="startTouchDrag"
  >
    <NuxtImg
      src="/images/icons/smile.webp"
      width="60"
      class="object-contain absolute top-[5px]"
    />
  </div>

  <div
    v-if="isMobile"
    class="fixed left-0 w-full h-screen bg-white rounded-t-[2.5rem] z-10 cut-ellipse before:content before:w-full before:h-[60px] before:bg-white before:top-0 before:left-0 before:z-[100] before:absolute"
    :style="{
      top: '282px',
      transform: `translateY(${panelTranslateY}px)`,
      transition: isDragging
        ? 'none'
        : 'transform 0.4s cubic-bezier(0.17, 0.67, 0.83, 0.67)',
    }"
  >
    <div
      class="h-full overflow-y-auto max-w-7xl mx-auto px-4 overflow-x-hidden pt-15 pb-[110px] lg:pb-0"
    >
      <SectionsBanner />
      <SectionsPopularCities />
      <SectionsShikarHotels />
      <SectionsServices />
      <SectionsDescriptionContent
        :title="content.title"
        :description="content.descrition"
      />

      <section
        class="section-help-banner flex flex-col lg:flex-row w-full gap-4 mb-6"
      >
        <NuxtImg
          src="/images/banners/banner-home1.webp"
          class="object-cover w-full md:w-[50%] h-full rounded-xl flex-1"
        />
        <NuxtImg
          src="/images/banners/banner-home2.webp"
          class="object-cover w-full md:w-[50%] h-full rounded-xl flex-1"
        />
      </section>

      <LayoutFooter />
    </div>
  </div>

  <div class="h-90" v-if="!isMobile">
    <SectionsHero />

    <SearchBox class="-top-28" />
  </div>

  <div
    v-if="!isMobile"
    class="main-content overflow-y-auto overflow-x-hidden px-12"
  >
    <SectionsBanner />

    <!-- <SectionsSelectionBasedOnPrice /> -->

    <SectionsPopularCities />

    <SectionsShikarHotels />

    <!-- <SectionsPopularTours /> -->

    <!-- <SectionsShikarTours /> -->

    <!-- <SectionsVilla /> -->

    <SectionsServices />

    <!-- <SectionsBlog /> -->

    <SectionsDescriptionContent
      :title="content.title"
      :description="content.descrition"
    />

    <section
      class="section-help-banner flex flex-col lg:flex-row w-full gap-4 mb-6"
    >
      <NuxtImg
        src="/images/banners/banner-home1.webp"
        class="object-cover w-full md:w-[50%] h-full rounded-xl flex-1"
      />
      <NuxtImg
        src="/images/banners/banner-home2.webp"
        class="object-cover w-full md:w-[50%] h-full rounded-xl flex-1"
      />
    </section>

    <!-- <SectionsLanding /> -->
  </div>
</template>

<script setup>
const { panelTranslateY, isDragging, startMouseDrag, startTouchDrag } =
  useDragPanel(167);

const { width } = useWindowSize();
const isMobile = computed(() => width.value < 996);

let content = {
  title: "اجاره ویلا، آنلاین و مطمئن در سفربلیط",
  descrition:
    "سفر همیشه با خودش یک «حال خوش» داره، با لبریز از انرژی هستی و دل به جاده می‌زنی یا سفر می‌کنی تا این «حال خوش» را در جایی دورتر و زیر آسمانی آبی‌تر پیدا کنی. اگر اینجایی، یعنی به دنبال همین «حال خوش سفر» آمده‌ای! اینجا دستت برای اجاره ویلا در هر جای ایران، از شمال تا جنوب، از شرق تا غرب ایران زیبا و با هر امکاناتی باز است؛ به فکر اجاره ویلا در شمال برای خوشگذرانی لب دریا هستی؟ یک کلبه جنگلی دنج یا ویلا استخردار برای سفر با دوستان می‌خواهی؟…",
};

useSeoMeta({
  title: "رزرو هتل، تور و اجاره ویلا در ایران",
  description: content.descrition,
  ogTitle: "سفربلیط | رزرو هتل، تور و اجاره ویلا در ایران",
  ogDescription: content.descrition,
  ogImage: "https://safarbelit.ir/images/banners/og-image.jpg",
  ogUrl: "https://safarbelit.ir/",
  ogType: "website",
  ogSiteName: "سفربلیط",
  ogLocale: "fa_IR",
  twitterCard: "summary_large_image",
  twitterTitle: "سفربلیط | رزرو هتل، تور و اجاره ویلا در ایران",
  twitterDescription: content.descrition,
  twitterImage: "https://safarbelit.ir/images/banners/og-image.jpg",
  robots: "index, follow",
});

useHead({
  link: [{ rel: "canonical", href: "https://safarbelit.ir/" }],
  meta: [
    {
      name: "keywords",
      content:
        "رزرو هتل، اجاره ویلا، تور، هتل مشهد، هتل تهران، هتل کیش، هتل شیراز، هتل قشم، سفربلیط",
    },
  ],
});
</script>
