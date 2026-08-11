<template>
  <UModal
    v-model:open="open"
    :ui="{
      overlay: 'bg-black/40 backdrop-blur-sm',
      content: 'rounded-2xl shadow-2xl',
      container: 'items-start pt-20',
    }"
  >
    <template #content>
      <div class="p-6 w-full" dir="rtl">
        <div class="flex items-center justify-between mb-5">
          <h2 class="text-lg font-bold text-gray-800">جستجو در سفر بلیط</h2>
          <IconsXmark
            v-if="query"
            size="sm"
            icon-color="text-dark"
            @click="open = false"
          />
        </div>

        <NavbarSearchContent size="xl" @select="onSelect" />
      </div>
    </template>
  </UModal>
</template>

<script setup lang="ts">
import type { SearchResult } from '~/composables/search/useGlobalSearch'
import { useGlobalSearch } from '~/composables/search/useGlobalSearch'
import NavbarSearchContent from './NavbarSearchContent.vue';

const open = defineModel<boolean>('open', { required: true })

const emit = defineEmits<{
  select: [item: SearchResult]
}>()

const { query } = useGlobalSearch()

function onSelect(item: SearchResult) {
  emit('select', item)
  open.value = false
}
</script>