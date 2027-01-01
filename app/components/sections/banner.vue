<template>
  <section v-if="loading || banners?.length" class="mx-auto mb-8 flex w-full flex-col gap-3" dir="rtl">
    <USkeleton v-if="loading && !banners.length" class="h-44 w-full rounded-3xl" />
    <div v-else class="section-banner__top-row w-full min-w-0 gap-3">
      <div class="section-banner__main relative w-full min-w-0 overflow-hidden rounded-2xl">
        <SwiperBaseSlider :items="banners" :pagination="{ clickable: true }" :autoplay="{
          delay: 2500,
          disableOnInteraction: false,
        }" :timer="false" :breakpoints="{
          0: { slidesPerView: 1, spaceBetween: 20 },
          768: { slidesPerView: 2, spaceBetween: 20 },
        }" class-swiper="h-[17.7rem]" >
          <template #default="{ item }">
            <ULink :to="item.link_url || undefined" class="block h-full w-full">
              <NuxtImg v-if="item.image" :src="item.image.url" :alt="item.image.name"
                height="170" loading="eager" decoding="async"
                class="h-full w-full max-h-100 rounded-3xl object-cover" />
            </ULink>
          </template>
        </SwiperBaseSlider>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { HomepageBanner } from "~~/types/homepage";

defineProps<{ banners: HomepageBanner[]; loading: boolean }>();
</script>
