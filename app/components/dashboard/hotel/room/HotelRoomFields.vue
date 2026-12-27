<template>
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
    <UFormField
      label="نام اتاق"
      name="name"
      required
      class="sm:col-span-2"
      :error="nameError"
    >
      <UInput
        v-model="name"
        :readonly="readonly"
        placeholder="مثلاً اتاق دو تخته دبل"
        class="w-full"
      />
    </UFormField>

    <UFormField
      label="توضیحات"
      name="description"
      class="sm:col-span-2"
      :error="descriptionError"
    >
      <UTextarea
        v-model="description"
        :readonly="readonly"
        :rows="3"
        placeholder="توضیح کوتاه درباره اتاق..."
        class="w-full"
      />
    </UFormField>

    <UFormField
      label="ظرفیت پایه"
      name="base_capacity"
      required
      :error="baseCapacityError"
    >
      <UInput
        v-model.number="baseCapacity"
        :readonly="readonly"
        type="number"
        min="1"
        dir="ltr"
        class="w-full"
      />
    </UFormField>

    <UFormField
      label="ظرفیت اضافه"
      name="extra_capacity"
      :error="extraCapacityError"
    >
      <UInput
        v-model.number="extraCapacity"
        :readonly="readonly"
        type="number"
        min="0"
        dir="ltr"
        class="w-full"
      />
    </UFormField>

    <UFormField
      label="تعداد تخت (اختیاری)"
      name="bed_count"
      :error="bedCountError"
    >
      <UInput
        v-model.number="bedCount"
        :readonly="readonly"
        type="number"
        min="1"
        dir="ltr"
        class="w-full"
      />
    </UFormField>

    <UFormField
      label="ترتیب نمایش"
      name="sort_order"
      :error="sortOrderError"
    >
      <UInput
        v-model.number="sortOrder"
        :readonly="readonly"
        type="number"
        min="0"
        dir="ltr"
        class="w-full"
      />
    </UFormField>

    <UFormField name="is_active" class="sm:col-span-2">
      <UCheckbox
        v-model="isActive"
        :disabled="readonly"
        label="اتاق فعال باشد"
      />
    </UFormField>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  readonly?: boolean;
  nameError?: string;
  descriptionError?: string;
  baseCapacityError?: string;
  extraCapacityError?: string;
  bedCountError?: string;
  sortOrderError?: string;
}>();

const name = defineModel<string>("name", { required: true });
const description = defineModel<string>("description", { required: true });
const baseCapacity = defineModel<number>("baseCapacity", { required: true });
const extraCapacity = defineModel<number>("extraCapacity", { required: true });
const bedCount = defineModel<number | null>("bedCount", { required: true });
const sortOrder = defineModel<number>("sortOrder", { required: true });
const isActive = defineModel<boolean>("isActive", { required: true });
</script>