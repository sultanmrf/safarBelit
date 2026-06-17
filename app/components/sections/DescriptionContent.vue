<template>
  <section class="section-description-content flex flex-col gap-1 mb-8">
    <div
      class="overflow-hidden transition-all duration-1000 ease-in-out"
      :class="showMoreContent ? 'max-h-[1000px]' : 'max-h-30'"
    >
      <p :class="!showMoreContent ? 'line-clamp-4' : ''">
        <span class="text-center block text-lg font-bold mb-3">{{ title }}</span>
        {{ description }}
      </p>
    </div>

    <UButton
      variant="ghost"
      color="primary"
      class="justify-center text-primary font-semibold cursor-pointer hover:bg-transparent focus:bg-transparent active:bg-transparent"
      @click="showMoreContent = !showMoreContent"
    >
      <span v-if="!showMoreContent" class="flex items-center gap-1">
        {{ valBtnMore.title }}
        <IconsArrowDown size="sm" icon-color="primary" />
      </span>

      <span v-else class="flex items-center gap-1">
        {{ valBtnLess.title }}
        <IconsArrowUp size="sm" icon-color="primary" />
      </span>
    </UButton>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  description: string;
}>();

const valBtnMore = { title: "مشاهده بیشتر" };
const valBtnLess = { title: "مشاهده کمتر" };

const showMoreContent = ref(false);
</script>
