<template>
  <UApp class="relative h-screen w-full bg-primary overflow-x-hidden">
    <LayoutHeader class="fixed top-0 left-0 w-full" />
    <Loading v-if="loadingStore.isLoading" />

    <main class="p-5">
      <NuxtPage />
    </main>

    <SearchPanel />
  </UApp>
</template>

<script setup lang="ts">
import SearchPanel from "./components/search/SearchPanel.vue";
import { useUiStore } from "~~/stores/ui";

const loadingStore = useLoading();
const storeUi = useUiStore();

provide("typeSearchOpen", storeUi.typeSearchOpen);

const route = useRoute()

watchEffect(() => {
  if (import.meta.client) {
    const isHome = route.path === '/'

    document.body.classList.remove('bg-home-body', 'bg-default-body')
    document.body.classList.add(isHome ? 'bg-home-body' : 'bg-default-body')
  }
})
</script>

<style scoped>
.select-none {
  user-select: none;
}
</style>
