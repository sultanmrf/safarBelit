<template>
  <UApp class="relative h-screen w-full bg-primary overflow-x-hidden" dir="rtl">
    <Loading v-if="isLoading" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
import { useUiStore } from "~~/stores/ui";

const { isLoading, start, stop } = useLoading();
const storeUi = useUiStore();
const router = useRouter();
const route = useRoute();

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
