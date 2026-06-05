<template>
  <div class="flex h-full flex-col bg-white" dir="rtl">
    <div class="flex-1">
      <UInput
        v-model="search"
        placeholder="جستجوی نام هتل"
        variant="outline"
        size="lg"
        class="w-full"
        :ui="{
          base: 'h-12 rounded-xl text-sm bg-white',
          rounded: 'rounded-xl',
          icon: {
            trailing: {
              wrapper: 'pe-3',
              pointer: '',
            },
            leading: {
              wrapper: 'ps-3',
              pointer: '',
            },
          },
          padding: {
            lg: 'pe-10 ps-10',
          },
        }"
      >
        <template #leading>
          <UIcon
            name="i-heroicons-magnifying-glass-20-solid"
            class="h-5 w-5 text-gray-500"
          />
        </template>

        <template #trailing>
          <button
            v-if="search"
            type="button"
            class="text-gray-400 hover:text-gray-600 transition"
            @click="clearSearch"
          >
            <IconsXmark size="xs" />
          </button>
        </template>
      </UInput>
    </div>

    <div class="flex items-center gap-3" v-if="prop.filterType !== 'filters'">
      <UButton
        variant="outline"
        color="error"
        class="px-6 py-2.5 mt-4 h-13 rounded-xl text-nowrap border-red-200 text-red-500 font-medium"
        @click="clearSearch"
      >
        حذف فیلتر
      </UButton>

      <UButton
        variant="solid"
        color="primary"
        class="px-6 py-2.5 mt-4 h-13 rounded-xl text-center  text-nowrap justify-center w-full font-medium"
        @click="applySearch"
      >
        مشاهده {{ resultCount }} نتیجه
      </UButton>
    </div>
  </div>
</template>

<script setup lang="ts">

const search = defineModel<string>({ default: "" });
const prop = defineProps<{
  filterType?: "filters" | "stars" | "sort" | "price" | "search";
}>();

const emit = defineEmits<{
  apply: [value: string];
}>();

const resultCount = computed(() => 0);

const clearSearch = () => {
  search.value = "";
};

const applySearch = () => {
  emit("apply", search.value);
};
</script>
