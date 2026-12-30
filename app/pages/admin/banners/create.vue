<template>
  <div class="py-8">
    <BannerFormEditor />
  </div>
</template>

<script setup lang="ts">
import BannerFormEditor from "~/components/dashboard/banner/BannerFormEditor.vue";

definePageMeta({ layout: "admin" });
</script>
