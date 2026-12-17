<template>
  <div class="space-y-6">
    <div class="flex items-center gap-4">
      <UButton
        icon="i-heroicons-arrow-right"
        color="neutral"
        variant="ghost"
        @click="navigateTo(backTo)"
      />
      <div>
        <h1 class="text-2xl font-bold text-gray-900">تنظیمات SEO</h1>
        <p class="text-sm text-gray-500 mt-1">
          {{ entityLabel }}
        </p>
      </div>
    </div>

    <div v-if="loading" class="flex items-center justify-center py-24">
      <UIcon
        name="i-heroicons-arrow-path"
        class="size-8 animate-spin text-primary"
      />
    </div>

    <div v-else-if="!ownerId" class="py-24 text-center space-y-4">
      <p class="text-gray-500">مورد یافت نشد</p>
      <UButton color="neutral" variant="outline" @click="navigateTo(backTo)">
        بازگشت
      </UButton>
    </div>

    <AdminSeoCard
      v-else
      :owner-type="ownerType"
      :owner-id="ownerId"
      :placeholders="placeholders"
    />
  </div>
</template>

<script setup lang="ts">
import type { SeoOwnerType, SeoPlaceholders } from "~~/types/seo";
import AdminSeoCard from "~/components/dashboard/seo/AdminSeoCard.vue";

defineProps<{
  backTo: string;
  entityLabel: string;
  ownerType: SeoOwnerType;
  ownerId: number | null;
  placeholders: SeoPlaceholders;
  loading?: boolean;
}>();
</script>