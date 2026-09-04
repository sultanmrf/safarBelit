<template>
  <div class="py-8">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">مدیریت نظرات</h1>
    </div>

    <UCard class="mb-6" :ui="{ body: '!p-0' }">
      <template #header>
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div
              class="flex items-center justify-center w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-950 text-primary-500"
            >
              <UIcon name="i-heroicons-funnel" class="w-5 h-5" />
            </div>
            <div>
              <h2 class="font-semibold text-gray-500 text-lg">جستجوی نظرات</h2>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <UBadge
              v-if="activeFilterCount"
              color="primary"
              variant="soft"
              size="sm"
            >
              {{ activeFilterCount }} فیلتر فعال
            </UBadge>

            <UButton
              :trailing-icon="isFilterOpen ? 'i-heroicons-chevron-up' : 'i-heroicons-chevron-down'"
              color="neutral"
              variant="outline"
              size="lg"
              @click="isFilterOpen = !isFilterOpen"
            />
          </div>
        </div>
      </template>

      <UCollapsible v-model:open="isFilterOpen" :unmount-on-hide="false">
        <template #content>
          <div class="p-4 sm:p-6">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <UFormField label="نام فرستنده" name="filter-name">
                <UInput
                  v-model="filterName"
                  icon="i-heroicons-magnifying-glass"
                  placeholder="جستجوی نام..."
                  class="w-full"
                  size="lg"
                />
              </UFormField>

              <UFormField label="نوع نظر" name="filter-type">
                <USelect
                  v-model="filterType"
                  :items="typeFilterItems"
                  icon="i-heroicons-tag"
                  placeholder="انتخاب نوع..."
                  class="w-full"
                  size="lg"
                />
              </UFormField>

              <UFormField label="وضعیت" name="filter-status">
                <USelect
                  v-model="filterStatus"
                  :items="statusFilterItems"
                  icon="i-heroicons-check-circle"
                  placeholder="انتخاب وضعیت..."
                  class="w-full"
                  size="lg"
                />
              </UFormField>
            </div>

            <div
              class="flex items-center justify-between mt-5 pt-4 border-t border-gray-100 dark:border-gray-800"
            >
              <p class="text-sm text-gray-500">
                {{ filteredComments.length.toLocaleString("fa-IR") }} نظر یافت شد
              </p>
              <UButton
                v-if="activeFilterCount"
                icon="i-heroicons-x-mark"
                color="neutral"
                variant="outline"
                size="sm"
                @click="clearFilters"
              >
                پاکسازی فیلترها
              </UButton>
            </div>
          </div>
        </template>
      </UCollapsible>
    </UCard>

    <UTable :data="filteredComments" :columns="columns" class="w-full bg-white rounded-xl border border-gray-100">
      <template #full_name-cell="{ row }">
        <span class="font-medium">{{ row.original.first_name }} {{ row.original.last_name }}</span>
      </template>

      <template #commentable_type-cell="{ row }">
        <UBadge
          :color="row.original.commentable_type === 'hotel' ? 'primary' : 'success'"
          variant="soft"
        >
          {{ row.original.commentable_type === "hotel" ? "هتل" : "مقاله" }}
        </UBadge>
      </template>

      <template #rating-cell="{ row }">
        <div class="flex gap-1">
          <UIcon
            v-for="star in (row.original.rating ?? 0)"
            :key="star"
            name="i-heroicons-star-solid"
            class="w-4 h-4 text-yellow-400"
          />
          <span v-if="!row.original.rating" class="text-gray-400 text-sm">بدون امتیاز</span>
        </div>
      </template>

      <template #status-cell="{ row }">
        <UBadge
          :color="row.original.status === 'approved' ? 'success' : row.original.status === 'pending' ? 'warning' : 'error'"
          variant="soft"
        >
          {{ row.original.status === "approved" ? "تأیید شده" : row.original.status === "pending" ? "در انتظار" : "رد شده" }}
        </UBadge>
      </template>

      <template #text-cell="{ row }">
        <p class="text-sm text-gray-600 line-clamp-2 max-w-xs">{{ row.original.text }}</p>
      </template>

      <template #actions-cell="{ row }">
        <div class="flex gap-2">
          <UButton
            icon="i-heroicons-check"
            size="sm"
            color="success"
            variant="soft"
            @click="approveComment(row.original.id)"
          />
          <UButton
            icon="i-heroicons-x-mark"
            size="sm"
            color="error"
            variant="soft"
            @click="rejectComment(row.original.id)"
          />
          <UButton
            icon="i-heroicons-trash"
            size="sm"
            color="error"
            variant="soft"
            @click="deleteComment(row.original.id)"
          />
        </div>
      </template>
    </UTable>
  </div>
</template>

<script setup lang="ts">
import type { Comment } from "~~/types/comment";

definePageMeta({ layout: "admin" });

interface TableColumn {
  accessorKey: string;
  header: string;
}

const columns: TableColumn[] = [
  { accessorKey: "full_name", header: "نام فرستنده" },
  { accessorKey: "phone", header: "تلفن" },
  { accessorKey: "commentable_type", header: "نوع" },
  { accessorKey: "text", header: "متن نظر" },
  { accessorKey: "rating", header: "امتیاز" },
  { accessorKey: "status", header: "وضعیت" },
  { accessorKey: "actions", header: "عملیات" },
];

const typeFilterItems = [
  { label: "همه انواع", value: "all" },
  { label: "هتل", value: "hotel" },
  { label: "مقاله", value: "article" },
];

const statusFilterItems = [
  { label: "همه وضعیت‌ها", value: "all" },
  { label: "تأیید شده", value: "approved" },
  { label: "در انتظار", value: "pending" },
  { label: "رد شده", value: "rejected" },
];

const toast = useToast();
const isFilterOpen = ref(false);
const filterName = ref("");
const filterType = ref("all");
const filterStatus = ref("all");

const fakeComments: Comment[] = [
  {
    id: 1,
    commentable_id: 1,
    commentable_type: "hotel",
    replay_id: null,
    first_name: "علی",
    last_name: "احمدی",
    phone: 9123456789,
    text: "هتل بسیار تمیز و شیک بود. کارکنان خیلی محترمانه برخورد می‌کردند. حتماً دوباره مراجعه می‌کنم.",
    rating: 5,
    status: "approved",
  },
  {
    id: 2,
    commentable_id: 2,
    commentable_type: "hotel",
    replay_id: null,
    first_name: "سارا",
    last_name: "محمدی",
    phone: 9351234567,
    text: "محل اقامت عالی بود ولی صبحانه کیفیت لازم را نداشت. اتاق‌ها تمیز بودند.",
    rating: 4,
    status: "approved",
  },
  {
    id: 3,
    commentable_id: 1,
    commentable_type: "hotel",
    replay_id: null,
    first_name: "رضا",
    last_name: "کریمی",
    phone: 9198765432,
    text: "متأسفانه تجربه خوبی نداشتم. اتاق کثیف بود و سرویس‌دهی ضعیف بود.",
    rating: 2,
    status: "rejected",
  },
  {
    id: 4,
    commentable_id: 3,
    commentable_type: "article",
    replay_id: null,
    first_name: "مریم",
    last_name: "رضایی",
    phone: 9213456780,
    text: "مقاله بسیار مفید و جامع بود. ممنون از نویسنده محترم.",
    rating: 5,
    status: "approved",
  },
  {
    id: 5,
    commentable_id: 2,
    commentable_type: "hotel",
    replay_id: null,
    first_name: "امیر",
    last_name: "hosseini",
    phone: 9121112233,
    text: "هتل خوبی بود ولی قیمت‌ها کمی بالا بود. نسبت به امکانات ارزش خرید نداشت.",
    rating: 3,
    status: "pending",
  },
  {
    id: 6,
    commentable_id: 4,
    commentable_type: "article",
    replay_id: null,
    first_name: "نیلوفر",
    last_name: "Sadeghi",
    phone: 9334445566,
    text: "لیست هتل‌ها عالی بود ولی خیلی از لینک‌ها خراب بودند. لطفاً بررسی کنید.",
    rating: 3,
    status: "pending",
  },
  {
    id: 7,
    commentable_id: 3,
    commentable_type: "hotel",
    replay_id: null,
    first_name: "حسین",
    last_name: "Abbasloo",
    phone: 9147778899,
    text: "بسیار راضی بودم. منظره اتاق فوق‌العاده بود و صبحانه عالی بود.",
    rating: 5,
    status: "approved",
  },
  {
    id: 8,
    commentable_id: 5,
    commentable_type: "article",
    replay_id: null,
    first_name: "زهرا",
    last_name: "Ahmadi",
    phone: 9126667788,
    text: "محتوای سایت عالیه ولی سرعت لود صفحات خیلی کمه. لطفاً بهینه‌سازی کنید.",
    rating: 4,
    status: "approved",
  },
];

const comments = ref<Comment[]>(fakeComments);

const activeFilterCount = computed(
  () =>
    (filterName.value ? 1 : 0) +
    (filterType.value !== "all" ? 1 : 0) +
    (filterStatus.value !== "all" ? 1 : 0),
);

const clearFilters = () => {
  filterName.value = "";
  filterType.value = "all";
  filterStatus.value = "all";
};

const filteredComments = computed(() => {
  const name = filterName.value.trim().toLowerCase();

  return comments.value.filter((c) => {
    const fullName = `${c.first_name} ${c.last_name}`.toLowerCase();
    if (name && !fullName.includes(name)) return false;
    if (filterType.value !== "all" && c.commentable_type !== filterType.value) return false;
    if (filterStatus.value !== "all" && c.status !== filterStatus.value) return false;
    return true;
  });
});

const approveComment = (id: number) => {
  const comment = comments.value.find((c) => c.id === id);
  if (comment) {
    comment.status = "approved";
    toast.add({
      title: "موفقیت",
      description: "نظر با موفقیت تأیید شد",
      color: "success",
      icon: "i-heroicons-check-circle",
    });
  }
};

const rejectComment = (id: number) => {
  const comment = comments.value.find((c) => c.id === id);
  if (comment) {
    comment.status = "rejected";
    toast.add({
      title: "موفقیت",
      description: "نظر با موفقیت رد شد",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
  }
};

const deleteComment = (id: number) => {
  const confirmed = confirm("آیا از حذف این نظر اطمینان دارید؟");
  if (!confirmed) return;

  comments.value = comments.value.filter((c) => c.id !== id);
  toast.add({
    title: "موفقیت",
    description: "نظر با موفقیت حذف شد",
    color: "success",
    icon: "i-heroicons-check-circle",
  });
};
</script>
