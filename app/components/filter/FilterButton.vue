<template>
  <UButton color="neutral" variant="outline" class="rounded-lg p-2 h-10 text-nowrap text-nowrap">
    <component v-if="hasDropdown === false" :is="currentComponent" icon-color="text-gray-2"/>
    <span>{{ label }}</span>
    <IconsArrowDown v-if="hasDropdown" size="sm" icon-color="text-gray-2"/>
  </UButton>
</template>

<script setup lang="ts">
import IconFilter from "../icons/filter.vue";
import IconSort from "../icons/sort.vue";

const props = defineProps<{
  label: string;
  icon?: string;
  hasDropdown?: boolean;
}>();
const currentComponent = shallowRef<any>(null);

onMounted(() => {
  if (props.icon === "filter") currentComponent.value = IconFilter;
  if (props.icon === "sort") currentComponent.value = IconSort;
});
</script>
