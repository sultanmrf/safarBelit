// pages/admin/rooms.vue
<template>
  <div class="py-8">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">مدیریت اتاق‌ها</h1>
      <UButton icon="i-heroicons-plus" color="primary" @click="openCreateModal">
        افزودن اتاق جدید
      </UButton>
    </div>

    <div class="mb-4 flex gap-4">
      <USelect
        v-model="filterHotel"
        :items="hotelFilterItems"
        placeholder="فیلتر بر اساس هتل"
        class="w-64"
      />
    </div>

    <div v-if="loading" class="flex justify-center items-center py-12">
      <UIcon
        name="i-heroicons-arrow-path"
        class="w-8 h-8 animate-spin text-primary"
      />
    </div>

    <UTable v-else :data="filteredRooms" :columns="columns" class="w-full">
      <template #thumbnail-cell="{ row }">
        <img
          :src="row.original.thumbnail"
          :alt="row.original.title"
          class="w-16 h-16 object-cover rounded"
        />
      </template>

      <template #hotelId-cell="{ row }">
        <span class="text-sm text-gray-700">
          {{ getHotelName(row.original.hotelId) }}
        </span>
      </template>

      <template #type-cell="{ row }">
        <UBadge color="neutral" variant="soft">
          {{ ROOM_TYPE_LABELS[row.original.type] }}
        </UBadge>
      </template>

      <template #price-cell="{ row }">
        <div class="space-y-1">
          <div
            v-if="row.original.discountedPrice"
            class="text-xs text-gray-400 line-through"
          >
            {{ row.original.price.toLocaleString("fa-IR") }} تومان
          </div>
          <div class="font-semibold text-green-600">
            {{
              (
                row.original.discountedPrice || row.original.price
              ).toLocaleString("fa-IR")
            }}
            تومان
          </div>
        </div>
      </template>

      <template #capacity-cell="{ row }">
        <div class="text-sm">
          <div>{{ row.original.capacity }} نفر</div>
          <div class="text-gray-500">{{ row.original.bedCount }} تخت</div>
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
            @click="openEditModal(row.original)"
          />
          <UButton
            icon="i-heroicons-trash"
            size="sm"
            color="error"
            variant="soft"
            :loading="deletingId === row.original.id"
            @click="deleteRoom(row.original.id)"
          />
        </div>
      </template>
    </UTable>

    <ClientOnly>
      <UModal
        v-model:open="isModalOpen"
        :ui="{
          content: 'max-h-[90vh] max-w-[50rem] overflow-y-auto',
          body: 'overflow-visible',
        }"
      >
        <template #content>
          <div class="p-6">
            <h2 class="text-xl font-bold mb-4">
              {{ editingRoom ? "ویرایش اتاق" : "افزودن اتاق جدید" }}
            </h2>
            <DashboardFormsRoomFrom
              v-if="isModalOpen"
              :room="editingRoom"
              :hotels="hotels"
              @submit="handleSubmit"
              @cancel="closeModal"
            />
          </div>
        </template>
      </UModal>
    </ClientOnly>

    <UNotifications />
  </div>
</template>

<script setup lang="ts">
import type { Room } from "~~/types/room";
import type { Hotel } from "~~/types/hotel";
import { ROOM_TYPE_LABELS } from "~~/types/room";

definePageMeta({ layout: "admin" });

interface TableColumn {
  accessorKey: string;
  header: string;
}

const columns: TableColumn[] = [
  { accessorKey: "thumbnail", header: "تصویر" },
  { accessorKey: "title", header: "نام اتاق" },
  { accessorKey: "hotelId", header: "هتل" },
  { accessorKey: "type", header: "نوع" },
  { accessorKey: "capacity", header: "ظرفیت" },
  { accessorKey: "price", header: "قیمت" },
  { accessorKey: "isAvailable", header: "وضعیت" },
  { accessorKey: "actions", header: "عملیات" },
];

const toast = useToast();
const rooms = ref<Room[]>([]);
const hotels = ref<Hotel[]>([]);
const loading = ref(false);
const submitting = ref(false);
const deletingId = ref<number | null>(null);
const isModalOpen = ref(false);
const editingRoom = ref<Room | null>(null);
const filterHotel = ref<number | "all">("all");

const hotelFilterItems = computed(() => [
  { label: "همه هتل‌ها", value: "all" },
  ...hotels.value.map((h) => ({ label: h.title, value: h.id })),
]);

const filteredRooms = computed(() => {
  if (filterHotel.value === "all") return rooms.value;
  return rooms.value.filter((r) => r.hotelId === filterHotel.value);
});

const getHotelName = (hotelId: number): string => {
  const hotel = hotels.value.find((h) => h.id === hotelId);
  return hotel?.title || "نامشخص";
};

const fetchRooms = async () => {
  loading.value = true;
  try {
    const data = await $fetch<Room[]>("/api/dashboard/rooms");
    rooms.value = data;
  } catch (error) {
    toast.add({
      title: "خطا",
      description: "خطا در دریافت لیست اتاق‌ها",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    console.error("خطا در دریافت اتاق‌ها:", error);
  } finally {
    loading.value = false;
  }
};

const fetchHotels = async () => {
  try {
    const data = await $fetch<Hotel[]>("/api/dashboard/hotels");
    hotels.value = data;
  } catch (error) {
    console.error("خطا در دریافت هتل‌ها:", error);
  }
};

const openCreateModal = () => {
  editingRoom.value = null;
  isModalOpen.value = true;
};

const openEditModal = (room: Room) => {
  editingRoom.value = { ...room };
  isModalOpen.value = true;
};

const closeModal = () => {
  isModalOpen.value = false;
  editingRoom.value = null;
};

const handleSubmit = async (roomData: Room) => {
  if (submitting.value) return;

  submitting.value = true;
  try {
    if (editingRoom.value?.id) {
      await $fetch(`/api/dashboard/rooms/${editingRoom.value.id}`, {
        method: "PUT",
        body: roomData,
      });

      toast.add({
        title: "موفقیت",
        description: "اتاق با موفقیت ویرایش شد",
        color: "success",
        icon: "i-heroicons-check-circle",
      });
    } else {
      await $fetch("/api/dashboard/rooms", {
        method: "POST",
        body: roomData,
      });

      toast.add({
        title: "موفقیت",
        description: "اتاق با موفقیت اضافه شد",
        color: "success",
        icon: "i-heroicons-check-circle",
      });
    }

    await fetchRooms();
    closeModal();
  } catch (error) {
    toast.add({
      title: "خطا",
      description: "خطا در ذخیره اطلاعات اتاق",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    console.error("خطا در ذخیره اتاق:", error);
  } finally {
    submitting.value = false;
  }
};

const deleteRoom = async (id: number) => {
  if (deletingId.value) return;

  const confirmed = confirm("آیا از حذف این اتاق اطمینان دارید؟");
  if (!confirmed) return;

  deletingId.value = id;
  try {
    await $fetch(`/api/dashboard/rooms/${id}`, {
      method: "DELETE",
    });

    toast.add({
      title: "موفقیت",
      description: "اتاق با موفقیت حذف شد",
      color: "success",
      icon: "i-heroicons-check-circle",
    });

    await fetchRooms();
  } catch (error) {
    toast.add({
      title: "خطا",
      description: "خطا در حذف اتاق",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    console.error("خطا در حذف اتاق:", error);
  } finally {
    deletingId.value = null;
  }
};

onMounted(() => {
  fetchHotels();
  fetchRooms();
});
</script>
