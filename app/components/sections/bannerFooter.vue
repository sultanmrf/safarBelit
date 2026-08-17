<template>
  <section
    class="section-help-banner flex flex-col lg:flex-row w-full gap-4 mb-6"
  >
    <NuxtImg
      src="/images/banners/left-banner.webp"
      class="object-cover w-full md:w-[50%] h-full rounded-xl flex-1"
      format="webp"
      loading="lazy"
      decoding="async"
    />
    <NuxtLink to="tel:05191099913" class="w-full md:w-[50%]">
      <NuxtImg
        src="/images/banners/right-banner.webp"
        class="object-cover w-full h-full rounded-xl flex-1"
        format="webp"
        loading="lazy"
        decoding="async"
      />
    </NuxtLink>
  </section>
</template>
