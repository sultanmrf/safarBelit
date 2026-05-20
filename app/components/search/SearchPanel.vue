<script setup lang="ts">
import HotelSearch from "./forms/HotelSearch.vue";
import TourSearch from "./forms/TourSearch.vue";
import VillaSearch from "./forms/VillaSearch.vue";

const overlay = useOverlayManager();

const isVisible = computed({
  get: () => overlay.isOpen("searchPanel"),
  set: (val) => (val ? overlay.open("searchPanel") : overlay.close()),
});

let type = ref("villa");
</script>

<template>
  <USlideover v-model:open="isVisible" side="right">
    <template #content>
      <UCard class="flex flex-col flex-1">
        <template #header>
          <div class="flex items-center">
            <UButton
              variant="ghost"
              color="neutral"
              @click="isVisible = false"
              class="ps-0"
            >
              <IconsArrowRight size="md" icon-color="text-dark" />
            </UButton>

            <span class="font-bold text-md" v-if="type == 'hotel'"
              >رزرو هتل</span
            >
            <span class="font-bold text-md" v-if="type == 'tour'"
              >رزرو تور</span
            >
            <span class="font-bold text-md" v-if="type == 'villa'"
              >رزرو ویلا و باغ ویلا</span
            >

          </div>
        </template>

        <HotelSearch v-if="type == 'hotel'" />

        <TourSearch v-if="type == 'tour'" />

        <VillaSearch v-if="type == 'villa'" />

      </UCard>
    </template>
  </USlideover>
</template>
