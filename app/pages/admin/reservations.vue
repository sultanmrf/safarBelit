<template>
  <div class="space-y-6">
    <div class="flex justify-between items-center">
      <h1 class="text-3xl font-bold text-gray-900">مدیریت رزروها</h1>
      <UButton icon="i-heroicons-plus" color="blue">رزرو جدید</UButton>
    </div>

    <UCard>
      <template #header>
        <div class="flex gap-4">
          <UInput
            v-model="searchQuery"
            placeholder="جستجو..."
            icon="i-heroicons-magnifying-glass"
          />
          <USelect
            v-model="filterStatus"
            :items="['همه', 'تایید شده', 'درانتظار', 'لغو شده']"
          />
        </div>
      </template>

      <UTable :data="filteredReservations" :columns="columns">
        <template #status-cell="{ row }">
          <UBadge :color="getStatusColor(row.original.status)" variant="soft">
            {{ row.original.status }}
          </UBadge>
        </template>
        <template #actions-cell="{ row }">
          <div class="flex gap-2">
            <UButton
              variant="ghost"
              size="sm"
              icon="i-heroicons-pencil-square"
              @click="editReservation(row.original)"
            />
            <UButton
              variant="ghost"
              size="sm"
              icon="i-heroicons-trash"
              color="red"
              @click="deleteReservation(row.original.id)"
            />
          </div>
        </template>
      </UTable>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import type { TableColumn } from "@nuxt/ui";

definePageMeta({
  layout: "admin",
});

interface Reservation {
  id: string;
  guest: string;
  room: string;
  checkIn: string;
  checkOut: string;
  price: string;
  status: string;
}

const searchQuery = ref("");
const filterStatus = ref("همه");

const columns: TableColumn<Reservation>[] = [
  { key: "id", header: "شماره" },
  { key: "guest", header: "میهمان" },
  { key: "room", header: "اتاق" },
  { key: "checkIn", header: "ورود" },
  { key: "checkOut", header: "خروج" },
  { key: "price", header: "هزینه" },
  { key: "status", header: "وضعیت" },
  { key: "actions", header: "عملیات" },
];

const reservations = ref<Reservation[]>([
  {
    id: "#RES001",
    guest: "محمد علی",
    room: "302",
    checkIn: "۱۴۰۲/۱۰/۲۵",
    checkOut: "۱۴۰۲/۱۰/۲۸",
    price: "$255",
    status: "تایید شده",
  },
  {
    id: "#RES002",
    guest: "فاطمه",
    room: "415",
    checkIn: "۱۴۰۲/۱۰/۲۶",
    checkOut: "۱۴۰۲/۱۰/۲۹",
    price: "$340",
    status: "درانتظار",
  },
]);

const filteredReservations = computed(() => {
  return reservations.value.filter((r) => {
    const matchesStatus =
      filterStatus.value === "همه" || r.status === filterStatus.value;
    const matchesSearch =
      !searchQuery.value ||
      r.guest.includes(searchQuery.value) ||
      r.id.includes(searchQuery.value);
    return matchesStatus && matchesSearch;
  });
});

const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    "تایید شده": "green",
    درانتظار: "yellow",
    "لغو شده": "red",
  };
  return colors[status] || "gray";
};

const editReservation = (reservation: Reservation) => {
  console.log("edit", reservation);
};

const deleteReservation = (id: string) => {
  reservations.value = reservations.value.filter((r) => r.id !== id);
};
</script>
