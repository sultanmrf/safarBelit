<template>
  <div class="py-8">
    <div v-if="loading" class="flex items-center justify-center py-24">
      <DashboardLoadingDot />
    </div>

    <div v-else-if="!item" class="py-24 text-center space-y-4">
      <p class="text-gray-500">{{ mutationError ?? "آیتم استوری مورد نظر یافت نشد" }}</p>
      <UButton color="neutral" variant="outline" @click="navigateTo(listUrl)">بازگشت به لیست</UButton>
    </div>

    <StoryItemFormEditor v-else :item="item" :group-id="groupId" />
  </div>
</template>

<script setup lang="ts">
import StoryItemFormEditor from "~/components/dashboard/story/StoryItemFormEditor.vue";
import type { AdminStoryItem } from "~~/types/story";
import { useAdminStoryItems } from "~/composables/dashboard/useAdminStories";

definePageMeta({ layout: "admin", key: route => route.path });

const route = useRoute();
const groupId = Number(route.params.id);
const id = Number(route.params.itemId);
const listUrl = `/admin/story-groups/${groupId}/items`;
const { fetchItemById, mutationError } = useAdminStoryItems(groupId, false);
const item = ref<AdminStoryItem | null>(null);
const loading = ref(true);

onMounted(async () => {
  try {
    if (Number.isSafeInteger(id) && id > 0 && Number.isSafeInteger(groupId) && groupId > 0) {
      item.value = await fetchItemById(id);
    }
  } finally {
    loading.value = false;
  }
});
</script>
