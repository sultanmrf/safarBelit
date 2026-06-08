<script setup lang="ts">
import { useHotelSearchForm } from "~/composables/search/useHotelSearch";

const {
  city,
  checkin,
  checkout,
  guests,
  cityError,
  checkinError,
  checkoutError,
  guestsError,
  increaseGuests,
  decreaseGuests,
  submit,
} = useHotelSearchForm();

const listIcons = {
  iconDateIn: "/images/icons/plane-land.webp",
  iconDateOut: "/images/icons/plane-takeoff.webp",
  iconUsers: "/images/icons/tedad-nafar.webp",
};

const countGuests = computed(() => {
  return guests.value + " نفر ";
});

const people = [
  { label: "Wade Cooper", value: "wade" },
  { label: "Arlene Mccoy", value: "arlene" },
  { label: "Devon Webb", value: "devon" },
];

const checkIn = ref("");

const DatePicker = defineAsyncComponent(
  () => import("vue3-persian-datetime-picker"),
);
const today = new Date().toISOString().split("T")[0];
</script>

<template>
  <form class="space-y-5" @submit.prevent="submit">
    <ClientOnly>
      <PersianDatePicker v-model="checkIn" format="jYYYY/jMM/jDD" />
    </ClientOnly>
    <UiInputsSearchField
      v-model="city"
      placeholder="شهر مقصد یا هتل"
      :error="cityError"
    >
      <template #icon>
        <IconsMap size="sm" icon-color="text-gray-2" />
      </template>
    </UiInputsSearchField>

    <div class="grid grid-cols-2 gap-3">
      <!-- <UiInputsSearchField
        v-model="checkin"
        placeholder="تاریخ ورود"
        :error="checkinError"
      >
        <template #icon>
          <NuxtImg :src="listIcons.iconDateIn" class="w-[16px] h-[19px]" />
        </template>
      </UiInputsSearchField> -->

      <ClientOnly>
        <DatePicker
          v-model="checkIn"
          placeholder="تاریخ ورود"
          :min="today"
          format="jYYYY jMMMM jDD"
          display-format="jYYYY/jMM/jDD"
          class="w-4 h-4.75"
        >
        <div slot="label">
    <span style="font-size: 20px">«</span>
    <span>END</span>
    <span style="font-size: 20px">»</span>
  </div>
      </DatePicker>
      </ClientOnly>

      <UiInputsSearchField
        v-model="checkout"
        placeholder="تاریخ خروج"
        :error="checkoutError"
      >
        <template #icon>
          <NuxtImg :src="listIcons.iconDateOut" class="w-[16px] h-[19px]" />
        </template>
      </UiInputsSearchField>
    </div>

    <UiInputsSearchField :error="guestsError" :disabled="true">
      <template #icon>
        <NuxtImg :src="listIcons.iconUsers" class="w-[16px] h-[19px]" />
        <span class="text-gray-2 absolute right-1 top-7 block text-nowrap">{{
          countGuests
        }}</span>
      </template>

      <template #inner>
        <div class="flex items-center">
          <button
            type="button"
            class="flex h-9 w-9 items-center justify-center border border-gray-2 rounded-r-lg bg-transparent"
            @click="increaseGuests"
          >
            +
          </button>
          <div
            class="flex h-9 min-w-[60px] items-center justify-center border-gray-2 border-y bg-transparent"
          >
            {{ guests }}
          </div>
          <button
            type="button"
            class="flex h-9 w-9 items-center justify-center border border-gray-2 rounded-l-lg bg-transparent"
            @click="decreaseGuests"
          >
            −
          </button>
        </div>
      </template>
    </UiInputsSearchField>

    <UButton type="submit" size="xl" block class="h-14 rounded-xl">
      جستجوی هتل
    </UButton>
  </form>

  <section class="section-hotels-iran mt-10">
    <h2 class="section-hotels-iran__title">هتل های ایران</h2>

    <div
      class="section-hotels-iran__body grid grid-cols-2 gap-4 mt-13 gap-y-13"
    >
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
</template>

<style>
.u-popover-container {
  z-index: 9999 !important;
}
</style>
