<template>
  <div
    v-if="isMobile"
    class="absolute top-70 left-1/2 -translate-x-1/2 z-10 w-[130px] h-[60px] backdrop-blur-xs bg-transparent flex items-center justify-center"
    :style="{ transform: `translateY(${panelTranslateY}px)` }"
  >
    <NuxtImg
      src="/images/icons/smile.webp"
      width="60"
      loading="eager"
      class="object-contain absolute top-[5px]"
    />
  </div>

  <div
    v-if="isMobile"
    class="fixed left-0 w-full h-screen bg-white rounded-t-[2.5rem] z-10 touch-none select-none cut-ellipse before:content before:w-full before:h-[60px] before:bg-white before:top-0 before:left-0 before:z-[100] before:absolute"
    :style="{
      top: '282px',
      transform: `translateY(${panelTranslateY}px)`,
      transition: isDragging
        ? 'none'
        : 'transform 0.4s cubic-bezier(0.17, 0.67, 0.83, 0.67)',
    }"
    @mousedown="startMouseDrag"
    @touchstart="startTouchDrag"
  >
    <div
      class="h-full overflow-y-auto max-w-7xl mx-auto px-4 overflow-x-hidden pt-15 pb-[120px] lg:pb-0"
      ref="contentRef"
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
import { useHomeSeo } from "~/composables/seo/useHomeSeo";

const {
  panelTranslateY,
  isDragging,
  contentRef,
  startMouseDrag,
  startTouchDrag,
} = useDragPanel(167);

const { isMobileOrTablet } = useDevice();
const { width } = useWindowSize();

const isMobile = computed(() => {
  if (import.meta.server) return isMobileOrTablet;
  return width.value < 1024;
});

let content = {
  title: "اجاره ویلا، آنلاین و مطمئن در سفربلیط",
  descrition:
    "سفر همیشه با خودش یک «حال خوش» داره، با لبریز از انرژی هستی و دل به جاده می‌زنی یا سفر می‌کنی تا این «حال خوش» را در جایی دورتر و زیر آسمانی آبی‌تر پیدا کنی. اگر اینجایی، یعنی به دنبال همین «حال خوش سفر» آمده‌ای! اینجا دستت برای اجاره ویلا در هر جای ایران، از شمال تا جنوب، از شرق تا غرب ایران زیبا و با هر امکاناتی باز است؛ به فکر اجاره ویلا در شمال برای خوشگذرانی لب دریا هستی؟ یک کلبه جنگلی دنج یا ویلا استخردار برای سفر با دوستان می‌خواهی؟…",
};

const { setupSeo } = useHomeSeo();
setupSeo();
</script>
