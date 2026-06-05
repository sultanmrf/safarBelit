<template>
  <header class="header-root w-full bg-primary fixed z-10">
    <div
    v-if="route.path == '/'"
      class="header-container text-white mx-auto max-w-[1400px] px-4 flex flex-col items-center py-10"
    >
      <div class="header-logo-section flex items-center gap-2 mb-6">
        <div class="header-logo-image">
          <NuxtImg
            src="/images/logo/logo-white.png"
            alt="سفر بلیط"
            width="50"
            height="50"
            format="webp"
            class="object-contain"
          />
        </div>

        <div class="header-logo-caption flex flex-col">
          <span class="text-xl font-bold">سفر بلیط</span>
          <h1 class="text-xs md:text-md">رزرو هتل و تور در ایران</h1>
        </div>
      </div>

      <div
        class="w-full sm:w-[22.5rem] h-[8rem] bg-[#2d3df7] relative overflow-hidden rounded-[24px] px-7 py-6 flex flex-col justify-between gap-2 before:w-15 before:h-15 before:content before:absolute before:rounded-full before:bg-primary before:top-[34px] before:-right-[48px] after:w-15 after:h-15 after:content after:absolute after:rounded-full after:bg-primary after:top-[34px] after:-left-[48px]"
      >
        <div class="header-trip-tabs mb-2">
          <div class="grid grid-cols-3 gap-2">
            <UButton
              variant="solid"
              color="primary"
              class="rounded-lg justify-center"
              @click="openOptions('hotel')"
            >
              <IconsHotel
                size="sm"
                icon-color="text-white"
                text="هتل"
                text-class="text-base font-semibold"
              />
            </UButton>

            <UButton
              variant="solid"
              color="warning"
              class="rounded-lg justify-center"
              @click="openOptions('tour')"
            >
              <IconsSuitcase
                size="sm"
                icon-color="text-white"
                text="تور"
                text-class="text-base
 font-semibold"
              />
            </UButton>

            <UButton
              variant="solid"
              color="info"
              class="rounded-lg justify-center"
              @click="openOptions('villa')"
            >
              <IconsSuitcase
                size="sm"
                icon-color="text-white"
                text="ویلا"
                text-class="text-base
 font-semibold"
              />
            </UButton>
          </div>
        </div>

        <div class="header-search w-full max-w-xl">
          <UInput
            v-model="search"
            size="md"
            variant="solid"
            color="info"
            placeholder="دنبال چی می‌گردی؟"
            class="bg-sky-50/20 rounded-lg w-full text-md ps-5 h-[36px]"
            :ui="{
              base: 'placeholder:text-md placeholder:text-white/50',
            }"
          >
            <IconsMagnify
              size="sm"
              icon-color="text-white"
              class-custom="mx-2"
            />

            <IconsCircle
              size="sm"
              icon-color="text-white"
              class-custom="absolute right-[3px] top-[7.8px]"
            />
          </UInput>
        </div>
      </div>
    </div>

    <Navbar v-if="route.path !== '/'"/>
  </header>
</template>

<script setup lang="ts">
import { useUiStore } from "~~/stores/ui";
import Navbar from "./Navbar.vue";

const route = useRoute();
const overlay = useOverlayManager();
const storeUi = useUiStore();
let search = ref<string | null>("");
  
const openOptions = (type: string) => {
  storeUi.typeSearchOpen = type;
  overlay.open("searchPanel");
};
</script>
