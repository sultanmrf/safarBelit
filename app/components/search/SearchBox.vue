<script setup lang="ts">
import { useVillaSearchForm } from "~/composables/search/useVillaSearch.js";
import IconSort from "../icons/hotel.vue";
import IconSuitcase from "../icons/suitcase.vue";
import { useHotelSearchForm } from "~/composables/search/useHotelSearch";
import { useTourSearchForm } from "~/composables/search/useTourSearch";

enum SearchType {
  HOTEL = "hotel",
  TOUR = "tour",
  VILLA = "villa",
}

const {
  city: hotelCity,
  checkin: hotelCheckin,
  checkout: hotelCheckout,
  guests: hotelGuests,
  cityError: hotelCityError,
  checkinError: hotelCheckinError,
  checkoutError: hotelCheckoutError,
  guestsError: hotelGuestsError,
  countGuests: hotelCountGuests,
  increaseGuests: increaseHotelGuests,
  decreaseGuests: decreaseHotelGuests,
  submit: submitHotelSearch,
} = useHotelSearchForm();

const {
  cityOrigin,
  cityDestination,
  checkin: tourCheckin,
  checkout: tourCheckout,
  guests: tourGuests,
  checkinError: tourCheckinError,
  checkoutError: tourCheckoutError,
  cityOriginError: tourcityOriginError,
  cityDestinationError: tourCityDestinationError,
  countGuests: tourCountGuests,
  increaseGuests: increaseTourGuests,
  decreaseGuests: decreaseTourGuests,
  swapCities,
  isRotating,
  submit: submitTourSearch,
} = useTourSearchForm();

const {
  city: villaCity,
  checkin: villaCheckin,
  checkout: villaCheckout,
  guests: villaGuests,
  cityError: villaCityError,
  checkinError: villaCheckinError,
  checkoutError: villaCheckoutError,
  guestsError: villaGuestsError,
  countGuests: villaCountGuests,
  increaseGuests: increaseVillaGuests,
  decreaseGuests: decreaseVillaGuests,
  submit: submitVillaSearch,
} = useVillaSearchForm();

const listIcons = {
  iconDateIn: "/images/icons/plane-land.webp",
  iconDateOut: "/images/icons/plane-takeoff.webp",
  iconUsers: "/images/icons/tedad-nafar.webp",
  iconVillaDateIn: "/images/icons/login.webp",
  iconVillaDateOut: "/images/icons/out.webp",
};

const activeTab = ref<SearchType>(SearchType.HOTEL);

const tabs = [
  {
    id: SearchType.HOTEL,
    label: "هتل",
    icon: IconSort,
    colorText: "text-white",
    color: "bg-blue-600",
    active: "shadow-blue-300 text-white border-b-2 border-white",
  },
  {
    id: SearchType.TOUR,
    label: "تور",
    icon: IconSuitcase,
    colorText: "text-main-dark",
    color: "bg-mokamel",
    active: "shadow-mokamel text-white border-b-2 border-white",
  },
  {
    id: SearchType.VILLA,
    label: "ویلا",
    icon: IconSuitcase,
    colorText: "text-main-dark",
    color: "bg-gray-1",
    active: "shadow-gray-1 !text-dark border-b-2 border-white",
  },
];

const formatDisplayDate = (date: string | undefined) => {
  if (!date) return "";

  if (date.includes("/")) return date;

  try {
    const gDate = new Date(date);
    return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      numberingSystem: "latn",
    }).format(gDate);
  } catch (e) {
    return date;
  }
};
</script>

<template>
  <div
    class="relative w-full max-w-[79.5rem] mx-auto py-10 before:content search-mask before:border-[1px] before:w-[60px] before:h-[68px] before:top-[35.8%] before:border-gray-1 before:absolute before:left-[-2.6rem] before:rounded-full before:z-2 after:content after:border-[1px] after:border-gray-1 after:w-[60px] after:h-[68px] after:top-[35.8%] after:absolute after:right-[-2.6rem] after:rounded-full after:z-2"
  >
    <div class="flex items-center gap-2 absolute z-1 top-[17px] ms-10">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        @click="activeTab = tab.id"
        :class="[
          'flex items-center gap-2 px-6 py-2 rounded-xl transition-all duration-300 font-bold',
          activeTab === tab.id
            ? `${tab.color} shadow-md ${tab.active}`
            : `${tab.color} hover:${tab.color}/60`,
        ]"
      >
        <component :is="tab.icon" size="sm" :icon-color="tab.colorText" />
        <span>{{ tab.label }}</span>
      </button>
    </div>

    <div
      class="bg-white rounded-2xl border border-gray-1 p-10 pt-[50px] relative overflow-visible"
    >
      <Transition
        mode="out-in"
        enter-active-class="duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-2"
        leave-active-class="duration-150 ease-in"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div :key="activeTab">
          <form
            v-if="activeTab === SearchType.HOTEL"
            class="grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
            @submit.prevent="submitHotelSearch"
          >
            <div class="md:col-span-3">
              <UiInputsSearchField
                v-model="hotelCity"
                placeholder="شهر مقصد یا هتل"
                :error="hotelCityError"
                type="select"
              >
                <template #icon>
                  <IconsMap size="sm" icon-color="text-gray-2" />
                </template>
              </UiInputsSearchField>
            </div>

            <div class="md:col-span-2">
              <UiDatePicker
                v-model="hotelCheckin"
                custom-input=".input-hotel-checkin"
              />

              <UiInputsSearchField
                :model-value="formatDisplayDate(hotelCheckin)"
                placeholder="تاریخ ورود"
                :error="hotelCheckinError"
                input-class="input-hotel-checkin"
                readonly
                @update:model-value="hotelCheckin = $event"
              >
                <template #icon>
                  <NuxtImg :src="listIcons.iconDateIn" class="w-4 h-4.75" />
                </template>
              </UiInputsSearchField>
            </div>

            <div class="md:col-span-2">
              <UiDatePicker
                v-model="hotelCheckout"
                custom-input=".input-hotel-checkout"
              />

              <UiInputsSearchField
                :model-value="formatDisplayDate(hotelCheckout)"
                placeholder="تاریخ خروج"
                input-class="input-hotel-checkout"
                :error="hotelCheckoutError"
                readonly
                @update:model-value="hotelCheckout = $event"
              >
                <template #icon>
                  <NuxtImg :src="listIcons.iconDateOut" class="w-4 h-4.75" />
                </template>
              </UiInputsSearchField>
            </div>

            <div class="md:col-span-3">
              <UiInputsSearchField :disabled="true" :error="hotelGuestsError">
                <template #icon>
                  <NuxtImg :src="listIcons.iconUsers" class="w-4 h-4.75" />
                  <span
                    class="text-gray-2 absolute right-1 top-7 block text-nowrap"
                    >{{ hotelCountGuests }}</span
                  >
                </template>

                <template #inner>
                  <div class="flex items-center">
                    <button
                      type="button"
                      class="flex h-9 w-9 items-center justify-center border border-gray-2 rounded-r-lg bg-transparent"
                      @click="increaseHotelGuests"
                    >
                      +
                    </button>
                    <div
                      class="flex h-9 min-w-[60px] items-center justify-center border-gray-2 border-y bg-transparent"
                    >
                      {{ hotelGuests }}
                    </div>
                    <button
                      type="button"
                      class="flex h-9 w-9 items-center justify-center border border-gray-2 rounded-l-lg bg-transparent"
                      @click="decreaseHotelGuests"
                    >
                      −
                    </button>
                  </div>
                </template>
              </UiInputsSearchField>
            </div>

            <div class="md:col-span-2">
              <ULink to="/hotels">
                <UButton type="submit" size="xl" block class="h-14 rounded-xl">
                  جستجوی هتل
                </UButton>
              </ULink>
            </div>
          </form>

          <form
            v-if="activeTab === SearchType.TOUR"
            class="grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
            @submit.prevent="submitTourSearch"
          >
            <div class="md:col-span-4 flex relative">
              <UiInputsSearchField
                v-model="cityOrigin"
                placeholder="شهر مبدا"
                :error="tourcityOriginError"
                type="select"
              >
                <template #icon>
                  <IconsCircleFill size="sm" icon-color="text-gray-2" />
                </template>
              </UiInputsSearchField>

              <UButton
                type="button"
                variant="ghost"
                color="neutral"
                @click="swapCities"
                class="p-1 absolute left-[42.5%] top-[10px] z-1 mx-2 bg-white border border-gray-2 rounded-full hover:bg-white"
                :class="isRotating ? 'animate-rotate' : ''"
              >
                <IconsSortingVertical size="md" icon-color="text-dark" />
              </UButton>

              <UiInputsSearchField
                v-model="cityDestination"
                placeholder="شهر مقصد"
                :error="tourcityOriginError"
                type="select"
                input-class="pr-7"
              >
                <template #icon>
                  <IconsMap size="sm" icon-color="text-gray-2" />
                </template>
              </UiInputsSearchField>
            </div>

            <div class="md:col-span-2">
              <UiDatePicker
                v-model="tourCheckin"
                custom-input=".input-tour-checkin"
              />

              <UiInputsSearchField
                :model-value="formatDisplayDate(tourCheckin)"
                placeholder="تاریخ ورود"
                :error="tourCheckinError"
                input-class="input-tour-checkin"
                readonly
                @update:model-value="tourCheckin = $event"
              >
                <template #icon>
                  <NuxtImg :src="listIcons.iconDateIn" class="w-4 h-4.75" />
                </template>
              </UiInputsSearchField>
            </div>

            <div class="md:col-span-2">
              <UiDatePicker
                v-model="tourCheckout"
                custom-input=".input-tour-checkout"
              />

              <UiInputsSearchField
                :model-value="formatDisplayDate(tourCheckout)"
                placeholder="تاریخ خروج"
                input-class="input-tour-checkout"
                :error="tourCheckoutError"
                readonly
                @update:model-value="tourCheckout = $event"
              >
                <template #icon>
                  <NuxtImg :src="listIcons.iconDateOut" class="w-4 h-4.75" />
                </template>
              </UiInputsSearchField>
            </div>

            <div class="md:col-span-2">
              <UiInputsSearchField :disabled="true">
                <template #icon>
                  <NuxtImg :src="listIcons.iconUsers" class="w-4 h-4.75" />
                  <span
                    class="text-gray-2 absolute right-1 top-7 block text-nowrap"
                    >{{ tourCountGuests }}</span
                  >
                </template>

                <template #inner>
                  <div class="flex items-center">
                    <button
                      type="button"
                      class="flex h-8 w-7 items-center justify-center border border-gray-2 rounded-r-lg bg-transparent"
                      @click="increaseTourGuests"
                    >
                      +
                    </button>
                    <div
                      class="flex h-8 min-w-[30px] items-center justify-center border-gray-2 border-y bg-transparent"
                    >
                      {{ tourGuests }}
                    </div>
                    <button
                      type="button"
                      class="flex h-8 w-7 items-center justify-center border border-gray-2 rounded-l-lg bg-transparent"
                      @click="decreaseTourGuests"
                    >
                      −
                    </button>
                  </div>
                </template>
              </UiInputsSearchField>
            </div>

            <div class="md:col-span-2">
              <UButton type="submit" size="xl" block class="h-14 rounded-xl">
                جستجوی تور
              </UButton>
            </div>
          </form>

          <form
            v-if="activeTab === SearchType.VILLA"
            class="grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
            @submit.prevent="submitVillaSearch"
          >
            <div class="md:col-span-3">
              <UiInputsSearchField
                v-model="villaCity"
                placeholder="شهر مقصد یا هتل"
                :error="villaCityError"
                type="select"
              >
                <template #icon>
                  <IconsMap size="sm" icon-color="text-gray-2" />
                </template>
              </UiInputsSearchField>
            </div>

            <div class="md:col-span-2">
              <UiDatePicker
                v-model="villaCheckin"
                custom-input=".input-villa-checkin"
              />

              <UiInputsSearchField
                :model-value="formatDisplayDate(villaCheckin)"
                placeholder="تاریخ ورود"
                :error="villaCheckinError"
                input-class="input-villa-checkin"
                readonly
                @update:model-value="villaCheckin = $event"
              >
                <template #icon>
                  <NuxtImg
                    :src="listIcons.iconVillaDateIn"
                    class="w-4 h-4.75"
                  />
                </template>
              </UiInputsSearchField>
            </div>

            <div class="md:col-span-2">
              <UiDatePicker
                v-model="villaCheckout"
                custom-input=".input-villa-checkout"
              />

              <UiInputsSearchField
                :model-value="formatDisplayDate(villaCheckout)"
                placeholder="تاریخ خروج"
                input-class="input-villa-checkout"
                :error="villaCheckoutError"
                readonly
                @update:model-value="villaCheckout = $event"
              >
                <template #icon>
                  <NuxtImg
                    :src="listIcons.iconVillaDateOut"
                    class="w-4 h-4.75"
                  />
                </template>
              </UiInputsSearchField>
            </div>

            <div class="md:col-span-3">
              <UiInputsSearchField :disabled="true" :error="villaGuestsError">
                <template #icon>
                  <NuxtImg :src="listIcons.iconUsers" class="w-4 h-4.75" />
                  <span
                    class="text-gray-2 absolute right-1 top-7 block text-nowrap"
                    >{{ villaCountGuests }}</span
                  >
                </template>

                <template #inner>
                  <div class="flex items-center">
                    <button
                      type="button"
                      class="flex h-9 w-9 items-center justify-center border border-gray-2 rounded-r-lg bg-transparent"
                      @click="increaseVillaGuests"
                    >
                      +
                    </button>
                    <div
                      class="flex h-9 min-w-[60px] items-center justify-center border-gray-2 border-y bg-transparent"
                    >
                      {{ villaGuests }}
                    </div>
                    <button
                      type="button"
                      class="flex h-9 w-9 items-center justify-center border border-gray-2 rounded-l-lg bg-transparent"
                      @click="decreaseVillaGuests"
                    >
                      −
                    </button>
                  </div>
                </template>
              </UiInputsSearchField>
            </div>

            <div class="md:col-span-2">
              <UButton type="submit" size="xl" block class="h-14 rounded-xl">
                جستجوی ویلا
              </UButton>
            </div>
          </form>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.rounded-tr-none {
  border-top-right-radius: 0;
}
</style>
