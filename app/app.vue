<template>
  <UApp class="relative h-screen w-full bg-primary overflow-x-hidden">
    <LayoutHeader class="mx-auto fixed top-0 left-0 w-full" />
    <Loading v-if="isLoading" />

    <main class="mx-auto max-w-[1400px] px-4 mt-20">
      <NuxtPage />
      <!-- <LayoutFooter class="mx-auto fixed bottom-0 left-0 w-full"/> -->
    </main>

    <SearchPanel />
  </UApp>
</template>

<script setup lang="ts">
import SearchPanel from "./components/search/SearchPanel.vue";
import { useUiStore } from "~~/stores/ui";

const { isLoading, start, stop } = useLoading(),
  storeUi = useUiStore(),
  router = useRouter(),
  route = useRoute();

provide("typeSearchOpen", storeUi.typeSearchOpen);

router.beforeEach(() => {
  start();
});

router.afterEach(() => {
  setTimeout(() => {
    stop();
  }, 300);
});

watchEffect(() => {
  if (import.meta.client) {
    const isHome = route.path === "/";

    document.body.classList.remove("bg-home-body", "bg-default-body");
    document.body.classList.add(isHome ? "bg-home-body" : "bg-default-body");
  }
});
</script>

<style scoped>
.select-none {
  user-select: none;
}
</style>
