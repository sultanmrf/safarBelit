<template>
  <div class="flex flex-col gap-4" dir="rtl">
    <UInput
      v-model="query"
      autofocus
      :size="size"
      placeholder="هتل، شهر یا مقصد مورد نظر را جستجو کنید..."
      class="w-full"
    >
      <template #leading>
        <UIcon name="i-heroicons-magnifying-glass" class="w-5 h-5 text-gray-400" />
      </template>
      <template #trailing>
        <UButton
          v-if="query"
          variant="ghost"
          color="neutral"
          size="xs"
          icon="i-heroicons-x-mark"
          @click="clearSearch"
        />
      </template>
    </UInput>

    <div
      v-if="isLoading"
      class="flex items-center gap-2 text-sm text-gray-400"
    >
      <UIcon name="i-heroicons-arrow-path" class="w-4 h-4 animate-spin" />
      در حال جستجو...
    </div>

    <div v-else-if="hasResults">
      <p class="text-xs text-gray-400 mb-3 font-medium">نتایج جستجو</p>
      <ul class="space-y-1 max-h-72 overflow-y-auto">
        <li
          v-for="item in allResults"
          :key="`${item.type}-${item.id}`"
          class="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group"
          @click="emit('select', item)"
        >
          <UIcon
            :name="typeIconMap[item.type]"
            class="w-4 h-4 text-gray-300 group-hover:text-primary-400 transition-colors shrink-0"
          />
          <div class="flex flex-col">
            <span class="text-sm text-gray-700">{{ item.title }}</span>
            <span class="text-xs text-gray-400">{{ typeLabelMap[item.type] }}</span>
          </div>
        </li>
      </ul>
    </div>

    <div
      v-else-if="query && !isLoading"
      class="text-sm text-gray-400 text-center py-4"
    >
      نتیجه‌ای یافت نشد
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SearchResult } from '~/composables/search/useGlobalSearch'
import { useGlobalSearch } from '~/composables/search/useGlobalSearch'

defineProps<{
  size?: 'sm' | 'md' | 'lg' | 'xl'
}>()

const emit = defineEmits<{
  select: [item: SearchResult]
}>()

const { query, allResults, hasResults, isLoading, clearSearch } = useGlobalSearch()

const typeIconMap: Record<SearchResult['type'], string> = {
  hotel: 'i-heroicons-building-office-2',
  tour:  'i-heroicons-map',
  villa: 'i-heroicons-home',
}

const typeLabelMap: Record<SearchResult['type'], string> = {
  hotel: 'هتل',
  tour:  'تور',
  villa: 'ویلا',
}
</script>