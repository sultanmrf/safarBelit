<template>
  <div
    class="w-full bg-white border-b border-gray-100 shadow-sm z-10 fixed top-0"
  >
    <div
      class="mx-auto max-w-[1400px] px-4 h-16 flex items-center justify-between"
    >
      <div class="flex lg:hidden items-center lg:gap-2 order-2 lg:order-1">
        <UButton
          variant="ghost"
          color="neutral"
          class="shadow-none"
          @click="isSearchOpen = true"
        >
          <IconsSearch size="lg" />
        </UButton>

        <UButton
          variant="ghost"
          color="neutral"
          class="shadow-none !px-0"
          @click="isMenuOpen = true"
        >
          <IconsMenu size="lg" />
        </UButton>
      </div>

      <div class="flex items-center gap-8 order-1 lg:order-2">
        <NuxtLink to="/">
          <NuxtImg
            src="/images/logo/logo-type.webp"
            alt="سفر بلیط"
            width="120"
            format="webp"
          />
        </NuxtLink>

        <UNavigationMenu
          :items="itemsMenuLg"
          orientation="horizontal"
          content-orientation="vertical"
          variant="link"
          :ui="{
            link: `${items?.class}`,
            linkLabel:
              'text-dark-main font-medium group-hover:text-primary transition-colors ',
            linkTrailingIcon: 'text-dark-main/70',
            content:
              'w-60 bg-white shadow-xl border border-gray-100 rounded-xl',
            childList: 'flex flex-col gap-0 p-1',
            childLinkLabel: 'text-dark-main hover:text-primary font-normal',
            childLink: 'px-4 py-2.5 hover:bg-gray-50 rounded-lg transition-all',
          }"
          dir="rtl"
        />
      </div>

      <div class="items-center gap-2 hidden lg:flex lg:order-3">
        <UButton
          variant="ghost"
          color="neutral"
          class="hidden lg:flex rounded-full shadow-none"
          @click="isSearchOpen = true"
        >
          <IconsSearch size="md" />
        </UButton>

        <div
          class="hidden lg:flex items-center gap-2 border-r ps-3 border-gray-3 h-8"
        >
          <ULink
            to="tel:09153934053"
            class="text-sm font-semibold text-dark-main flex flex-row-reverse items-center gap-2"
            dir="ltr"
            >
            <span class="h-5">0915 - 393 - 4053</span>
            <IconsPhoneAnimate size="sm"/>
            </ULink
          >
        </div>
      </div>
    </div>

    <!-- منوی موبایل -->
    <NavbarMobileMenu v-model:open="isMenuOpen" />

    <!-- سرچ دسکتاپ -->
    <NavbarSearchModal
      v-if="!isMobile"
      v-model:open="isSearchOpen"
      @select="onSelectResult"
    />

    <!-- سرچ موبایل -->
    <NavbarSearchDrawer
      v-if="isMobile"
      v-model:open="isSearchOpen"
      @select="onSelectResult"
    />
  </div>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";
import NavbarSearchDrawer from "./NavbarSearchDrawer.vue";
import NavbarSearchModal from "./NavbarSearchModal.vue";
import NavbarMobileMenu from "./NavbarMobileMenu.vue";
import { useGlobalSearch } from "~/composables/search/useGlobalSearch";

const overlay = useOverlayManager();
const isMenuOpen = computed({
  get: () => overlay.isOpen("menuNavbar"),
  set: (val) => (val ? overlay.open("menuNavbar") : overlay.close()),
});

const isSearchOpen = ref(false);
const { width } = useWindowSize();
const isMobile = computed(() => width.value < 1024);
const { goToResult, clearSearch } = useGlobalSearch();

function onSelectResult(item: any) {
  goToResult(item);
  isSearchOpen.value = false;
  clearSearch();
}

const itemsMenuLg = ref<NavigationMenuItem[]>([
  {
    label: "رزرو هتل",
    children: [
      { label: "هتل های مشهد", to: "/hotels/mashhad" },
      { label: "هتل های تهران", to: "/hotels/tehran" },
      { label: "هتل های شیراز", to: "/hotels/shiraz" },
      { label: "هتل های کیش", to: "/hotels/kish" },
    ],
    class: "border-l border-gray-3 hidden lg:flex",
  },
  {
    label: "رزرو تور",
    children: [
      { label: "تور مشهد", to: "/tours/mashhad" },
      { label: "تور تهران", to: "/tours/tehran" },
      { label: "تور شیراز", to: "/tours/shiraz" },
      { label: "تور کیش", to: "/tours/kish" },
    ],
    class:
      "border-l border-gray-3 hidden lg:flex opacity-40 pointer-events-none cursor-not-allowed",
  },
  {
    label: "رزرو ویلا",
    children: [
      { label: "ویلا شمال", to: "/villas/north" },
      { label: "ویلا تهران", to: "/villas/tehran" },
      { label: "ویلا شیراز", to: "/villas/shiraz" },
      { label: "ویلا کیش", to: "/villas/kish" },
    ],
    class:
      "border-l border-gray-3 hidden lg:flex opacity-40 pointer-events-none cursor-not-allowed",
  },
  // {
  //   label: "مجله سفر‌بلیط",
  //   to: "/blogs",
  //   class: "border-l border-gray-3 hidden lg:flex",
  // },
  // {
  //   label: "درباره ما",
  //   to: "/about-us",
  //   class: "border-l border-gray-3 hidden lg:flex",
  // },
  // { label: "تماس با ما", to: "/contact-us", class: "hidden lg:flex" },
]);
</script>
