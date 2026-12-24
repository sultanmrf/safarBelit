<template>
  <div
    class="flex flex-wrap items-center justify-end gap-3 border-t border-gray-100 pt-6"
  >
    <UButton
      color="neutral"
      variant="outline"
      @click="navigateTo('/admin/hotels')"
    >
      انصراف
    </UButton>
    <UButton color="primary" :loading="loading" @click="emit('submit')">
      {{ isEditing ? "بروزرسانی هتل" : "ثبت هتل" }}
    </UButton>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  isEditing: boolean;
  loading: boolean;
}>();

const emit = defineEmits<{
  submit: [];
}>();
</script>