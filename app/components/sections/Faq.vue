<script setup lang="ts">
interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

defineProps<{
  title: string,
  items: FaqItem[],
  isTiter?: false
}>();

const openItemId = ref<number | null>(1);

function toggleItem(id: number): void {
  openItemId.value = openItemId.value === id ? null : id;
}
</script>

<template>
  <section class="faq-section">
    <div class="faq-section__container mx-auto">
      <div class="faq-section__header flex items-center mb-4">
        <h2 v-if="isTiter" class="faq-section__title">{{ title }}</h2>
        <p v-else class="faq-section__title text-md font-semibold">{{ title }}</p>
      </div>

      <ul class="faq-section__list flex flex-col gap-3">
        <li v-for="item in items" :key="item.id"
          class="faq-item border border-gray-200 rounded-2xl overflow-hidden bg-white">
          <button class="faq-item__trigger w-full flex items-center justify-between gap-3 px-4 py-4 text-right"
            :aria-expanded="openItemId === item.id" :aria-controls="`faq-answer-${item.id}`"
            @click="toggleItem(item.id)">

            <span
              class="faq-item__icon-wrapper size-9 rounded-full bg-[#192aea]/10 flex items-center justify-center shrink-0">
              <UIcon name="i-heroicons-question-mark-circle" class="faq-item__icon size-5 text-[#192aea]" />
            </span>


            <span class="faq-item__question flex-1 font-medium text-[#2b2f33] text-right">
              {{ item.question }}
            </span>


            <UIcon name="i-heroicons-chevron-down"
              class="faq-item__chevron size-5 text-gray-800 shrink-0 transition-transform duration-300"
              :class="{ 'rotate-180': openItemId === item.id }" />
          </button>

          <div :id="`faq-answer-${item.id}`"
            class="faq-item__body overflow-hidden transition-all duration-300 ease-in-out" :class="openItemId === item.id
              ? 'max-h-[500px] opacity-100'
              : 'max-h-0 opacity-0'
              " role="region">
            <p class="faq-item__answer px-4 pb-4 pt-1 text-gray-500 leading-7 border-t border-gray-100">
              {{ item.answer }}
            </p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
