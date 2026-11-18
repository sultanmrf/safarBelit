<template>
  <UButton
    color="neutral"
    variant="outline"
    class="rounded-lg p-2 h-10 shrink-0 text-nowrap"
  >
    <component
      v-if="hasDropdown === false && currentComponent"
      :is="currentComponent"
      v-bind="leadingIconProps"
    />
    <span>{{ label }}</span>
    <IconsArrowDown v-if="hasDropdown" size="sm" icon-color="text-gray-2" />
  </UButton>
</template>

<script setup lang="ts">
import IconFilter from "../icons/filter.vue";
import IconSort from "../icons/sort.vue";
import IconStar from "../icons/Star.vue";
import IconBed from "../icons/bed.vue";

const props = defineProps<{
  label: string;
  icon?: string;
  hasDropdown?: boolean;
}>();

const currentComponent = shallowRef<
  typeof IconFilter | typeof IconSort | typeof IconStar | typeof IconBed | null
>(null);

const leadingIconProps = computed(() => {
  if (props.icon === "star" || props.icon === "bed") {
    return { size: "sm" as const, iconColor: "text-gray-2" };
  }
  return { "icon-color": "text-gray-2" };
});

onMounted(() => {
  if (props.icon === "filter") currentComponent.value = IconFilter;
  if (props.icon === "sort") currentComponent.value = IconSort;
  if (props.icon === "star") currentComponent.value = IconStar;
  if (props.icon === "bed") currentComponent.value = IconBed;
});
</script>
