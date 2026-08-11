<template>
  <div class="py-8">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">مدیریت هتل‌ها</h1>
      <UButton
        icon="i-heroicons-plus"
        color="primary"
        @click="navigateTo('/admin/hotels/create')"
      >
        افزودن هتل جدید
      </UButton>
    </div>

    <div class="mb-4 flex gap-4">
      <USelect v-model="filterCity" :items="cityFilterItems" class="w-48" />
    </div>

    <div v-if="loading" class="flex justify-center items-center py-12">
      <UIcon
        name="i-heroicons-arrow-path"
        class="w-8 h-8 animate-spin text-primary"
      />
    </div>

    <UTable v-else :data="filteredHotels" :columns="columns" class="w-full">
      <template #thumbnail-cell="{ row }">
        <img
          :src="row.original.thumbnail"
          :alt="row.original.title"
          class="w-16 h-16 object-cover rounded"
        />
      </template>

      <template #price-cell="{ row }">
        <div class="space-y-1">
          <div class="font-semibold">
            {{ row.original.price.toLocaleString("fa-IR") }} تومان
          </div>
          <div v-if="row.original.discountPrice" class="text-sm text-green-600">
            {{ row.original.discountPrice.toLocaleString("fa-IR") }} تومان
          </div>
        </div>
      </template>

      <template #stars-cell="{ row }">
        <div class="flex gap-1">
          <UIcon
            v-for="star in row.original.stars"
            :key="star"
            name="i-heroicons-star-solid"
            class="w-4 h-4 text-yellow-400"
          />
        </div>
      </template>

      <template #isAvailable-cell="{ row }">
        <UBadge
          :color="row.original.isAvailable ? 'success' : 'error'"
          variant="soft"
        >
          {{ row.original.isAvailable ? "فعال" : "غیرفعال" }}
        </UBadge>
      </template>

      <template #actions-cell="{ row }">
        <div class="flex gap-2">
          <UButton
            icon="i-heroicons-pencil"
            size="sm"
            color="neutral"
            variant="soft"
            @click="navigateTo(`/admin/hotels/${row.original.id}/edit`)"
          />
          <UButton
            icon="i-heroicons-trash"
            size="sm"
            color="error"
            variant="soft"
            :loading="deletingId === row.original.id"
            @click="deleteHotel(row.original.id)"
          />
        </div>
      </template>
    </UTable>

    <UNotifications />
  </div>
</template>

<script setup lang="ts">
import type { Hotel } from "~~/types/hotel";

definePageMeta({ layout: "admin" });

interface TableColumn {
  accessorKey: string;
  header: string;
}

const columns: TableColumn[] = [
  { accessorKey: "thumbnail", header: "تصویر" },
  { accessorKey: "title", header: "نام هتل" },
  { accessorKey: "city", header: "شهر" },
  { accessorKey: "stars", header: "ستاره" },
  { accessorKey: "price", header: "قیمت" },
  { accessorKey: "isAvailable", header: "وضعیت" },
  { accessorKey: "actions", header: "عملیات" },
];

const cityFilterItems = [
  { label: "همه شهرها", value: "all" },
  { label: "تهران", value: "tehran" },
  { label: "مشهد", value: "mashhad" },
  { label: "اصفهان", value: "isfahan" },
  { label: "شیراز", value: "shiraz" },
  { label: "کیش", value: "kish" },
  { label: "تبریز", value: "tabriz" },
];

const toast = useToast();
const hotels = ref<Hotel[]>([]);
const loading = ref(false);
const deletingId = ref<number | null>(null);
const filterCity = ref("all");

const filteredHotels = computed(() => {
  if (filterCity.value === "all") return hotels.value;
  return hotels.value.filter((h) => h.city === filterCity.value);
});

const fetchHotels = async () => {
  loading.value = true;
  try {
    const data = await $fetch<Hotel[]>("/api/dashboard/hotels");
    hotels.value = data;
  } catch (error) {
    toast.add({
      title: "خطا",
      description: "خطا در دریافت لیست هتل‌ها",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    console.error("خطا در دریافت هتل‌ها:", error);
  } finally {
    loading.value = false;
  }
};

const deleteHotel = async (id: number) => {
  if (deletingId.value) return;

  const confirmed = confirm("آیا از حذف این هتل اطمینان دارید؟");
  if (!confirmed) return;

  deletingId.value = id;
  try {
    await $fetch(`/api/dashboard/hotels/${id}`, {
      method: "DELETE",
    });

    toast.add({
      title: "موفقیت",
      description: "هتل با موفقیت حذف شد",
      color: "success",
      icon: "i-heroicons-check-circle",
    });

    await fetchHotels();
  } catch (error) {
    toast.add({
      title: "خطا",
      description: "خطا در حذف هتل",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    console.error("خطا در حذف هتل:", error);
  } finally {
    deletingId.value = null;
  }
};

onMounted(() => {
  fetchHotels();
});
</script>
