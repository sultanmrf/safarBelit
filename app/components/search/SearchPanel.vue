<script setup lang="ts">
import HotelSearch from "./forms/HotelSearch.vue";
import TourSearch from "./forms/TourSearch.vue";
import VillaSearch from "./forms/VillaSearch.vue";
import { useUiStore } from "~~/stores/ui";
const storeUi = useUiStore();
const overlay = useOverlayManager();

const isVisible = computed({
  get: () => overlay.isOpen("searchPanel"),
  set: (val) => (val ? overlay.open("searchPanel") : overlay.close()),
});

let typeSearchOpen = computed(() => storeUi.typeSearchOpen);
</script>

<template>
  <USlideover
    v-model:open="isVisible"
    side="right"
  >
    <template #content>
      <UCard class="flex flex-col flex-1 overflow-y-auto">
        <template #header>
          <div class="flex items-center gap-2">
            <UButton
              variant="ghost"
              color="neutral"
              @click="isVisible = false"
              :ui="{
                base: '!p-0',
              }"
            >
              <IconsArrowRight size="md" icon-color="text-dark" />
            </UButton>

            <span class="font-bold text-md" v-if="typeSearchOpen == 'hotel'"
              >رزرو هتل</span
            >
            <span class="font-bold text-md" v-if="typeSearchOpen == 'tour'"
              >رزرو تور</span
            >
            <span class="font-bold text-md" v-if="typeSearchOpen == 'villa'"
              >رزرو ویلا و باغ ویلا</span
            >
          </div>
        </template>

        <HotelSearch v-if="typeSearchOpen == 'hotel'" />

        <TourSearch v-if="typeSearchOpen == 'tour'" />

        <VillaSearch v-if="typeSearchOpen == 'villa'" />
      </UCard>
    </template>
  </USlideover>
</template>
