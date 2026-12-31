<template>
  <div class="py-8">
    <div v-if="loading" class="flex items-center justify-center py-24">
      <DashboardLoadingDot />
    </div>

    <div v-else-if="!item" class="py-24 text-center space-y-4">
      <p class="text-gray-500">{{ mutationError ?? "گروه استوری مورد نظر یافت نشد" }}</p>
      <UButton color="neutral" variant="outline" @click="navigateTo(listUrl)">بازگشت به لیست</UButton>
    </div>

    <StoryGroupFormEditor v-else :item="item" />
  </div>
</template>

<script setup lang="ts">
import StoryGroupFormEditor from "~/components/dashboard/story/StoryGroupFormEditor.vue";
import type { AdminStoryGroup } from "~~/types/story";
import { useAdminStoryGroups } from "~/composables/dashboard/useAdminStories";

definePageMeta({ layout: "admin", key: route => route.path });

const route = useRoute();
const id = Number(route.params.id);
const listUrl = "/admin/story-groups";
const { fetchItemById, mutationError } = useAdminStoryGroups(false);
const item = ref<AdminStoryGroup | null>(null);
const loading = ref(true);

onMounted(async () => {
  try {
    if (Number.isSafeInteger(id) && id > 0) {
      item.value = await fetchItemById(id);
    }
  } finally {
    loading.value = false;
  }
});
</script>
