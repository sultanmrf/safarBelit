<template>
  <div class="relative h-screen w-full bg-[#0033ff] overflow-hidden">
    <LayoutHeader class="fixed top-0 left-0 w-full z-0" />

    <main
      class="fixed left-0 w-full h-screen bg-white rounded-t-[2.5rem] z-10 touch-none select-none"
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
      <div class="w-full flex justify-center cursor-pointer">
        <div
          class="z-10 w-[100px] h-[50px] flex items-center justify-center rounded-b-full bg-primary pb-[23px] px-[16px]"
        >
          <NuxtImg src="/images/icons/smile.webp" />
        </div>
      </div>

      <div class="h-full overflow-y-auto max-w-7xl mx-auto px-4 pb-50 overflow-x-hidden">
        <NuxtPage />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
const { panelTranslateY, isDragging, startMouseDrag, startTouchDrag } =
  useDragPanel(282);
</script>

<style scoped>
.select-none {
  user-select: none;
}
</style>
