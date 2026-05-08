<template>
  <div class="relative h-screen w-full bg-primary overflow-hidden">
    <LayoutHeader class="fixed top-0 left-0 w-full z-0" />

     <div
      class="absolute top-[256px] left-1/2 -translate-x-1/2 z-10
             w-[85px] h-[85px] bg-transparent rounded-full flex items-center justify-center" 
             :style="{transform: `translateY(${panelTranslateY}px)`}"
    >
      <NuxtImg src="/images/icons/smile.webp" class="object-contain" />
    </div>

    <main
      class="fixed left-0 w-full h-screen bg-white rounded-t-[2.5rem] z-10 touch-none select-none cut-ellipse"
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
        class="h-full overflow-y-auto max-w-7xl mx-auto px-4 pb-50 overflow-x-hidden pt-15"
      >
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
