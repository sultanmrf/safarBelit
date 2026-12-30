<template>
  <div class="py-8">
    <div v-if="loading" class="flex items-center justify-center py-24">
      <DashboardLoadingDot />
    </div>

    <div v-else-if="!banner" class="py-24 text-center space-y-4">
      <p class="text-gray-500">{{ errorMessage ?? "بنر مورد نظر یافت نشد" }}</p>
      <UButton color="neutral" variant="outline" @click="navigateTo('/admin/banners')">
        بازگشت به لیست بنرها
      </UButton>
    </div>

    <BannerFormEditor v-else :banner="banner" />
  </div>
</template>

<script setup lang="ts">
import BannerFormEditor from "~/components/dashboard/banner/BannerFormEditor.vue";
import { useAdminBannerDetails, readAdminApiErrorMessage } from "~/composables/dashboard/useAdminBanners";

definePageMeta({ layout: "admin" });

const route = useRoute();
const id = Number(route.params.id);

const { banner, loading, error } = useAdminBannerDetails(id);
const errorMessage = computed(() => readAdminApiErrorMessage(error.value));
</script>
