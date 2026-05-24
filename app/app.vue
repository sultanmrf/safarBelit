<template>
  <UApp class="relative h-screen w-full bg-primary overflow-hidden">
    <LayoutHeader class="fixed top-0 left-0 w-full" />
    <Loading v-if="loadingStore.isLoading" />

    <div
      class="absolute top-70 left-1/2 -translate-x-1/2 z-10 w-[130px] h-[60px] backdrop-blur-xs bg-transparent flex items-center justify-center"
      :style="{ transform: `translateY(${panelTranslateY}px)` }"
    >
      <NuxtImg
        src="/images/icons/smile.webp"
        width="60"
        class="object-contain absolute top-[5px]"
      />
    </div>

    <main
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
        class="h-full overflow-y-auto max-w-7xl mx-auto px-4 overflow-x-hidden pt-15 pb-[286px]"
      >
        <NuxtPage />
        <LayoutFooter />
      </div>
    </main>

    <SearchPanel />
  </UApp>
</template>

<script setup lang="ts">
import SearchPanel from "./components/search/SearchPanel.vue";
import { useUiStore } from "~~/stores/ui";

const loadingStore = useLoading();
const storeUi = useUiStore();
const { panelTranslateY, isDragging, startMouseDrag, startTouchDrag } =
  useDragPanel(167);

provide("typeSearchOpen", storeUi.typeSearchOpen);
</script>

<style scoped>
.select-none {
  user-select: none;
}
</style>
