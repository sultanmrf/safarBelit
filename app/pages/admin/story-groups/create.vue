<template>
  <div class="py-8">
    <StoryGroupFormEditor />
  </div>
</template>

<script setup lang="ts">
import StoryGroupFormEditor from "~/components/dashboard/story/StoryGroupFormEditor.vue";

definePageMeta({ layout: "admin" });
</script>
