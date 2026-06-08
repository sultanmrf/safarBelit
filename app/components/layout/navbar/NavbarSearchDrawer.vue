<template>
  <USlideover
    v-model:open="open"
    side="left"
    dir="rtl"
    :ui="{ content: 'w-full max-w-lg' }"
  >
    <template #header>
      <div class="flex items-center w-full justify-between flex-row-reverse gap-2">
        <UButton
          variant="ghost"
          color="neutral"
          @click="open = false"
          :ui="{ base: '!p-0' }"
        >
          <IconsArrowLeft size="md" icon-color="text-dark" />
        </UButton>
        <span class="font-bold text-md">جستجو</span>
      </div>
    </template>

    <template #body>
      <NavbarSearchContent size="lg" @select="onSelect" />
    </template>
  </USlideover>
</template>

<script setup lang="ts">
import type { SearchResult } from '~/composables/search/useGlobalSearch'
import NavbarSearchContent from './NavbarSearchContent.vue';

const open = defineModel<boolean>('open', { required: true })

const emit = defineEmits<{
  select: [item: SearchResult]
}>()

function onSelect(item: SearchResult) {
  emit('select', item)
  open.value = false
}
</script>