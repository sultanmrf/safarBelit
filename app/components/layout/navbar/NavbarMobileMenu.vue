<template>
  <USlideover v-model:open="open" dir="rtl" side="left">
    <template #header>
      <div
        class="flex items-center w-full justify-between flex-row-reverse gap-2"
      >
        <UButton
          variant="ghost"
          color="neutral"
          @click="open = false"
          :ui="{ base: '!p-0' }"
        >
          <IconsArrowLeft size="md" icon-color="text-dark" />
        </UButton>
        <span class="font-bold text-md">لیست منو</span>
      </div>
    </template>

    <template #body>
      <UNavigationMenu
        :items="items"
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
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const open = defineModel<boolean>("open", { required: true });

const items = ref<NavigationMenuItem[]>([
  {
    label: "رزرو هتل",
    children: [
      { label: "هتل های مشهد", to: "/hotels/mashhad" },
      { label: "هتل های تهران", to: "/hotels/tehran" },
      { label: "هتل های شیراز", to: "/hotels/shiraz" },
      { label: "هتل های کیش", to: "/hotels/kish" },
    ],
  },
  // {
  //   label: 'رزرو تور',
  //   children: [
  //     { label: 'تور مشهد', to: '/tours/mashhad' },
  //     { label: 'تور تهران', to: '/tours/tehran' },
  //     { label: 'تور شیراز', to: '/tours/shiraz' },
  //     { label: 'تور کیش',   to: '/tours/kish' },
  //   ],
  // },
  // {
  //   label: 'رزرو ویلا',
  //   children: [
  //     { label: 'ویلا شمال',  to: '/villas/north' },
  //     { label: 'ویلا تهران', to: '/villas/tehran' },
  //     { label: 'ویلا شیراز', to: '/villas/shiraz' },
  //     { label: 'ویلا کیش',   to: '/villas/kish' },
  //   ],
  // },
  // { label: 'مجله سفر‌بلیط', to: '/blogs' },
  // { label: 'درباره ما',     to: '/about-us' },
  // { label: 'تماس با ما',    to: '/contact-us' },
]);

const route = useRoute();
watch(
  () => route.path,
  () => {
    open.value = false;
  },
);
</script>
