<script setup lang="ts">
import HotelSearch from "./forms/HotelSearch.vue";

const overlay = useOverlayManager();

const isVisible = computed({
  get: () => overlay.isOpen("searchPanel"),
  set: (val) => (val ? overlay.open("searchPanel") : overlay.close()),
});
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

            <span class="font-bold text-md">رزرو هتل</span>
          </div>
        </template>

        <HotelSearch />

        <section
          class="section-hotels-iran mt-10"
        >
          <h2 class="section-hotels-iran__title">هتل های ایران</h2>

          <div class="section-hotels-iran__body grid grid-cols-2 gap-4 mt-13 gap-y-13">
            <NuxtLink to="/hotels/mashhad">
              <UCard
                variant="outline"
                class="border border-gray-2 relative overflow-visible"
                :ui="{ header: 'pt-7 pb-3 sm:px-6' }"
              >
                <template #title>
                  <NuxtImg
                    src="/images/icons/azadi-tower.webp"
                    :quality="80"
                    class="w-15 h-15 absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white top-[-3px] object-cover z-1"
                  />
                  <h3 class="text-center text-nowrap">هتل های مشهد</h3>
                </template>
                <template #footer>
                  <div class="flex justify-between items-center">
                    <span class="text-sm">از 1980 هزار تومان</span>
                    <IconsAngleLeft size="sm" icon-color="text-dark-main" />
                  </div>
                </template>
              </UCard>
            </NuxtLink>

            <NuxtLink to="/hotels/tehran">
              <UCard
                variant="outline"
                class="border border-gray-2 relative overflow-visible"
                :ui="{ header: 'pt-7 pb-3 sm:px-6' }"
              >
                <template #title>
                  <NuxtImg
                    src="/images/icons/azadi-tower.webp"
                    :quality="80"
                    class="w-15 h-15 absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white top-[-3px] object-cover z-1"
                  />
                  <h3 class="text-center text-nowrap">هتل های تهران</h3>
                </template>
                <template #footer>
                  <div class="flex justify-between items-center">
                    <span class="text-sm">از 1980 هزار تومان</span>
                    <IconsAngleLeft size="sm" icon-color="text-dark-main" />
                  </div>
                </template>
              </UCard>
            </NuxtLink>

            <NuxtLink to="/hotels/kish">
              <UCard
                variant="outline"
                class="border border-gray-2 relative overflow-visible"
                :ui="{ header: 'pt-7 pb-3 sm:px-6' }"
              >
                <template #title>
                  <NuxtImg
                    src="/images/icons/azadi-tower.webp"
                    :quality="80"
                    class="w-15 h-15 absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white top-[-3px] object-cover z-1"
                  />
                  <h3 class="text-center text-nowrap">هتل های کیش</h3>
                </template>
                <template #footer>
                  <div class="flex justify-between items-center">
                    <span class="text-sm">از 1980 هزار تومان</span>
                    <IconsAngleLeft size="sm" icon-color="text-dark-main" />
                  </div>
                </template>
              </UCard>
            </NuxtLink>

            <NuxtLink to="/hotels/shiraz">
              <UCard
                variant="outline"
                class="border border-gray-2 relative overflow-visible"
                :ui="{ header: 'pt-7 pb-3 sm:px-6' }"
              >
                <template #title>
                  <NuxtImg
                    src="/images/icons/azadi-tower.webp"
                    :quality="80"
                    class="w-15 h-15 absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white top-[-3px] object-cover z-1"
                  />
                  <h3 class="text-center text-nowrap">هتل های شیراز</h3>
                </template>
                <template #footer>
                  <div class="flex justify-between items-center">
                    <span class="text-sm">از 1980 هزار تومان</span>
                    <IconsAngleLeft size="sm" icon-color="text-dark-main" />
                  </div>
                </template>
              </UCard>
            </NuxtLink>
          </div>
        </section>
      </UCard>
    </template>
  </USlideover>
</template>
