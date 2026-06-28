<script setup lang="ts">
import { useVillaSearchForm } from "~/composables/search/useVillaSearch";

const {
  city,
  checkin,
  checkout,
  guests,
  cityError,
  checkinError,
  checkoutError,
  guestsError,
  countGuests,
  increaseGuests,
  decreaseGuests,
  submit,
} = useVillaSearchForm();

const listIcons = {
  iconDateIn: "/images/icons/login.webp",
  iconDateOut: "/images/icons/out.webp",
  iconUsers: "/images/icons/tedad-nafar.webp",
};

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

const overlay = useOverlayManager();

const isVisible = computed({
  get: () => overlay.isOpen("searchPanel"),
  set: (val) => (val ? overlay.open("searchPanel") : overlay.close()),
});
</script>

<template>
  <form class="form-section-search-hotel space-y-5" @submit.prevent="submit">
    <UiInputsSearchField
      v-model="city"
      placeholder="انتخاب ویلا یا اقامتگاه"
      :error="cityError"
      type="select"
    >
      <template #icon>
        <IconsMap size="sm" icon-color="text-gray-2" />
      </template>
    </UiInputsSearchField>

    <div class="form-section-hotel__date grid grid-cols-2 gap-3">
      <div class="form-section-hotel__date__in">
        <UiInputsSearchField
          :model-value="formatDisplayDate(checkin)"
          placeholder="تاریخ ورود"
          :error="checkinError"
          input-class="input-villa-checkin"
          readonly
          @update:model-value="checkin = $event"
        >
          <template #icon>
            <NuxtImg :src="listIcons.iconDateIn" class="w-4 h-4.75" />
          </template>
        </UiInputsSearchField>

        <UiDatePicker v-model="checkin" custom-input=".input-villa-checkin" />
      </div>

      <div class="form-section-hotel__date__out">
        <UiDatePicker v-model="checkout" custom-input=".input-villa-checkout" />

        <UiInputsSearchField
          placeholder="تاریخ خروج"
          input-class="input-villa-checkout"
          :error="checkoutError"
          :model-value="formatDisplayDate(checkout)"
          readonly
          @update:model-value="checkout = $event"
        >
          <template #icon>
            <NuxtImg :src="listIcons.iconDateOut" class="w-4 h-4.75" />
          </template>
        </UiInputsSearchField>
      </div>
    </div>

    <UiInputsSearchField :error="guestsError" :disabled="true">
      <template #icon>
        <NuxtImg :src="listIcons.iconUsers" class="w-4 h-4.75" />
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

    <ULink to="/hotels">
      <UButton
        type="submit"
        size="xl"
        block
        class="h-14 rounded-xl"
        @click="isVisible = false"
      >
        جستجوی هتل
      </UButton>
    </ULink>
  </form>

  <section class="section-hotels-iran mt-10">
    <h2 class="section-hotels-iran__title">ویلا های ایران</h2>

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
            <h3 class="text-center text-nowrap">ویلا های مشهد</h3>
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
            <h3 class="text-center text-nowrap">ویلا های تهران</h3>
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
            <h3 class="text-center text-nowrap">ویلا های کیش</h3>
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
            <h3 class="text-center text-nowrap">ویلا های شیراز</h3>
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
