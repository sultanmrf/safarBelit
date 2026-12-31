<template>
  <div class="py-8">
    <UAlert v-if="!validGroup" color="error" title="شناسه گروه نامعتبر است" />
    <StoryItemFormEditor v-else :group-id="groupId" />
  </div>
</template>

<script setup lang="ts">
import StoryItemFormEditor from "~/components/dashboard/story/StoryItemFormEditor.vue";

definePageMeta({ layout: "admin", key: route => route.path });

const route = useRoute();
const groupId = Number(route.params.id);
const validGroup = Number.isSafeInteger(groupId) && groupId > 0;
</script>
