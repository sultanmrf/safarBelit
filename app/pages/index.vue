<template>
  <SectionsBanner />

  <SectionsSelectionBasedOnPrice />

  <SectionsPopularCities />

  <SectionsShikarHotels />

  <SectionsPopularTours />

  <SectionsShikarTours />

  <SectionsVilla />

  <SectionsServices />

  <SectionsBlog />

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

  <SectionsLanding />
</template>

<script setup>
let content = {
  title: "اجاره ویلا، آنلاین و مطمئن در سفربلیط",
  descrition:
    "سفر همیشه با خودش یک «حال خوش» داره، با لبریز از انرژی هستی و دل به جاده می‌زنی یا سفر می‌کنی تا این «حال خوش» را در جایی دورتر و زیر آسمانی آبی‌تر پیدا کنی. اگر اینجایی، یعنی به دنبال همین «حال خوش سفر» آمده‌ای! اینجا دستت برای اجاره ویلا در هر جای ایران، از شمال تا جنوب، از شرق تا غرب ایران زیبا و با هر امکاناتی باز است؛ به فکر اجاره ویلا در شمال برای خوشگذرانی لب دریا هستی؟ یک کلبه جنگلی دنج یا ویلا استخردار برای سفر با دوستان می‌خواهی؟…",
};
</script>
