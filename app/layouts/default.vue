<template>
  <div class="layout-default">
    <header>
      <LayoutHeader
        class="mx-auto fixed top-0 left-0 w-full"
        v-if="isMobile && route.path == '/'"
      />
      <LazyLayoutNavbar
        v-if="(!isMobile && route.path == '/') || route.path !== '/'"
      />
    </header>


    <slot name="hero" />


    <main class="mx-auto max-w-[1370px] mb-5 mt-17.5 lg:mt-0">
      <slot />
    </main>

    <LayoutFooter
      v-if="(!isMobile && route.path == '/') || route.path !== '/'"
    />
    <SearchPanel />
  </div>
</template>

<script setup lang="ts">
import SearchPanel from "~/components/search/SearchPanel.vue";

const route = useRoute();
const { isMobileOrTablet } = useDevice();
const { width } = useWindowSize();

const isMobile = computed(() => {
  if (import.meta.server) return isMobileOrTablet;
  return width.value < 1024;
});
</script>
