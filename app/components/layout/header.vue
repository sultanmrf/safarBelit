<template>
  <div class="header-root w-full bg-primary fixed z-100">
    <div
      class="header-container text-white mx-auto max-w-[1400px] px-4 flex flex-col items-center py-10"
    >
      <h1 class="header-logo-section flex item-center flex-col gap-1 mb-6">
        <div class="header-logo-image flex gap-2">
          <img
            src="/images/logo/logo-white.png"
            alt="سفر بلیط"
            width="30"
            height="30"
            class="object-contain"
          />
          <span class="text-2xl font-bold">سفر بلیط</span>
        </div>

        <div class="header-logo-caption flex flex-col">
          <span class="text-sm md:text-md">رزرو هتل و تور در ایران</span>
        </div>
      </h1>

      <div
        class="w-full sm:w-[22.5rem] h-[8rem] bg-[#2d3df7] relative overflow-hidden rounded-[24px] px-7 py-6 flex flex-col justify-between gap-2 before:w-15 before:h-15 before:content before:absolute before:rounded-full before:bg-primary before:top-[34px] before:-right-[48px] after:w-15 after:h-15 after:content after:absolute after:rounded-full after:bg-primary after:top-[34px] after:-left-[48px]"
      >
        <div class="header-trip-tabs">
          <div class="grid grid-cols-3 gap-2">
            <UButton
              variant="solid"
              color="info"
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
              class="rounded-lg !text-dark-main justify-center"
              @click="openOptions('tour')"
            >
              <IconsSuitcase
                size="sm"
                icon-color="text-dark-main"
                text="تور"
                text-class="text-base
 font-semibold !text-dark-main"
              />
            </UButton>

            <UButton
              variant="solid"
              class="rounded-lg  bg-white hover:bg-gray-200 justify-center"
              @click="openOptions('villa')"
            >
              <IconsSuitcase
                size="sm"
                icon-color="text-dark-main"
                text="ویلا"
                text-class="text-base !text-dark-main font-semibold"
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
            class="bg-sky-50/20 rounded-lg w-full text-md h-[36px]"
            :ui="{
              base: 'placeholder:text-md placeholder:text-white/50',
            }"
          >
            <IconsMagnify
              size="sm"
              icon-color="text-white"
              class-custom="mx-2"
            />
          </UInput>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useUiStore } from "~~/stores/ui";

const route = useRoute();
const overlay = useOverlayManager();
const storeUi = useUiStore();
let search = ref<string | null>("");
const openOptions = (type: string) => {
  storeUi.typeSearchOpen = type;
  overlay.open("searchPanel");
};
</script>
