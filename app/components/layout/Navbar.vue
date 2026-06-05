<template>
  <div
    class="w-full bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50"
  >
    <div
      class="mx-auto max-w-[1400px] px-4 h-16 flex items-center justify-between"
    >
      <div class="flex lg:hidden items-center lg:gap-2 order-2 lg:order-1">
        <UButton variant="ghost" color="neutral" class="shadow-none">
          <IconsSearch size="lg" />
        </UButton>

        <UButton
          variant="ghost"
          color="neutral"
          class="shadow-none !px-0"
          @click="isVisible = true"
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
              'text-dark-main font-medium group-hover:text-primary transition-colors',
            linkTrailingIcon: 'text-dark-main/70',
            content:
              'w-60 bg-white shadow-xl border border-gray-100 rounded-xl',
            childList: 'flex flex-col gap-0 p-1',
            childLinkLabel: 'text-dark-main hover:text-orange-600 font-normal',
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
        >
          <IconsSearch size="md" />
        </UButton>

        <div
          class="hidden lg:flex items-center gap-2 border-r ps-3 border-gray-3 h-8"
        >
          <span class="text-sm font-semibold" dir="ltr">0915 - 393 - 4053</span>
        </div>
      </div>
    </div>

    <USlideover
      v-model:open="isVisible"
      title="منوی سفر بلیط"
      dir="rtl"
      side="left"
    >
      <template #header>
        <div class="flex items-center w-full justify-between flex-row-reverse gap-2">
          <UButton
            variant="ghost"
            color="neutral"
            @click="isVisible = false"
            :ui="{
              base: '!p-0',
            }"
          >
            <IconsArrowLeft size="md" icon-color="text-dark" />
          </UButton>

          <span class="font-bold text-md"> لیست منو</span>
        </div>
      </template>
      <template #body>
          <UNavigationMenu
            :items="itemsMenuSm"
            orientation="vertical"
            class="w-full"
            dir="rtl"
            :ui="{
              link: 'py-3 border-b border-gray-50',
              linkLabel:
                'text-base font-medium text-dark-main ps-2 before:content before:bg-primary before:rounded-full before:top-[45%] before:w-2 before:h-2 before:absolute before:right-0',
            }"
          />
      </template>
    </USlideover>
  </div>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const overlay = useOverlayManager();
const isVisible = computed({
  get: () => overlay.isOpen("menuNavbar"),
  set: (val) => (val ? overlay.open("menuNavbar") : overlay.close()),
});

const itemsMenuSm = ref<NavigationMenuItem[]>([
  {
    label: "رزرو هتل",
    children: [
      { label: "هتل های مشهد", to: "/hotels/mashhad" },
      { label: "هتل های تهران", to: "/hotels/tehran" },
      { label: "هتل های شیراز", to: "/hotels/shiraz" },
      { label: "هتل های کیش", to: "/hotels/kish" },
    ],
  },
  {
    label: "رزرو تور",
    children: [
      { label: "تور مشهد", to: "/tours/mashhad" },
      { label: "تور تهران", to: "/tours/tehran" },
      { label: "تور شیراز", to: "/tours/shiraz" },
      { label: "تور کیش", to: "/tours/kish" },
    ],
  },
  {
    label: "رزرو ویلا",
    children: [
      { label: "ویلا شمال", to: "/villas/north" },
      { label: "ویلا تهران", to: "/villas/tehran" },
      { label: "ویلا شیراز", to: "/villas/shiraz" },
      { label: "ویلا کیش", to: "/villas/kish" },
    ],
  },
  {
    label: "مجله سفر‌بلیط",
    to: "/blogs",
  },
  {
    label: "درباره ما",
    to: "/about-us",
  },
  {
    label: "تماس با ما",
    to: "/contact-us",
  },
]);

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
    class: "border-l border-gray-3 hidden lg:flex",
  },
  {
    label: "رزرو ویلا",
    children: [
      { label: "ویلا شمال", to: "/villas/north" },
      { label: "ویلا تهران", to: "/villas/tehran" },
      { label: "ویلا شیراز", to: "/villas/shiraz" },
      { label: "ویلا کیش", to: "/villas/kish" },
    ],
    class: "border-l border-gray-3 hidden lg:flex",
  },
  {
    label: "مجله سفر‌بلیط",
    to: "/blogs",
    class: "border-l border-gray-3 hidden lg:flex",
  },
  {
    label: "درباره ما",
    to: "/about-us",
    class: "border-l border-gray-3 hidden lg:flex",
  },
  {
    label: "تماس با ما",
    to: "/contact-us",
    class: "hidden lg:flex",
  },
]);
</script>
