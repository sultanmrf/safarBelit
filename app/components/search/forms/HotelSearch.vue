<script setup lang="ts">
import { useHotelSearchForm } from "~/composables/forms/useHotelSearch";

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

const cities = ['تهران', 'مشهد', 'اصفهان', 'شیراز', 'کیش']
const selectedCity = ref('')
</script>

<template>
  <form class="space-y-5" @submit.prevent="submit">
 
    <USelectMenu
    v-model="selectedCity"
    :options="cities"
    searchable
    placeholder="انتخاب شهر"
    class="w-full"
  />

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
      <UiInputsSearchField
        v-model="checkin"
        placeholder="تاریخ ورود"
        :error="checkinError"
      >
        <template #icon>
          <NuxtImg :src="listIcons.iconDateIn" class="w-[16px] h-[19px]" />
        </template>
      </UiInputsSearchField>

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
</template>
