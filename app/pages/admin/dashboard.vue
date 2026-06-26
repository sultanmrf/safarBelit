<template>
  <div class="space-y-8">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">داشبورد هتل</h1>
      <p class="text-gray-600 mt-2">آمار رزروهای امروز</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatsCard
        title="رزروهای فعال"
        value="24"
        icon="i-heroicons-calendar"
        color="blue"
        change="+3"
      />
      <StatsCard
        title="اتاق‌های اشغال"
        value="18/30"
        icon="i-heroicons-home"
        color="green"
        change="60%"
      />
      <StatsCard
        title="در انتظار پرداخت"
        value="5"
        icon="i-heroicons-banknotes"
        color="yellow"
        change="2 رزرو"
      />
      <StatsCard
        title="درآمد امروز"
        value="$2,450"
        icon="i-heroicons-chart-bar-square"
        color="purple"
        change="+15%"
      />
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <UCard class="lg:col-span-2">
        <template #header>
          <div class="flex justify-between items-center">
            <h3 class="text-lg font-semibold">اشغالی اتاق‌ها</h3>
            <USelect
              v-model="selectedMonth"
              :options="monthOptions"
              size="sm"
              class="w-40"
            />
          </div>
        </template>
        <div class="h-80">
          <svg viewBox="0 0 400 250" class="w-full h-full">
            <rect
              x="30"
              y="150"
              width="30"
              height="80"
              fill="#3b82f6"
              opacity="0.7"
            />
            <text x="40" y="240" font-size="12" text-anchor="middle">شنبه</text>

            <rect
              x="80"
              y="120"
              width="30"
              height="110"
              fill="#3b82f6"
              opacity="0.7"
            />
            <text x="90" y="240" font-size="12" text-anchor="middle">
              یکشنبه
            </text>

            <rect
              x="130"
              y="80"
              width="30"
              height="150"
              fill="#3b82f6"
              opacity="0.7"
            />
            <text x="140" y="240" font-size="12" text-anchor="middle">
              دوشنبه
            </text>

            <rect
              x="180"
              y="50"
              width="30"
              height="180"
              fill="#3b82f6"
              opacity="0.7"
            />
            <text x="190" y="240" font-size="12" text-anchor="middle">
              سه‌شنبه
            </text>

            <rect
              x="230"
              y="70"
              width="30"
              height="160"
              fill="#3b82f6"
              opacity="0.7"
            />
            <text x="240" y="240" font-size="12" text-anchor="middle">
              چهارشنبه
            </text>

            <rect
              x="280"
              y="90"
              width="30"
              height="140"
              fill="#3b82f6"
              opacity="0.7"
            />
            <text x="290" y="240" font-size="12" text-anchor="middle">
              پنجشنبه
            </text>

            <rect
              x="330"
              y="100"
              width="30"
              height="130"
              fill="#3b82f6"
              opacity="0.7"
            />
            <text x="340" y="240" font-size="12" text-anchor="middle">
              جمعه
            </text>
          </svg>
        </div>
      </UCard>

      <UCard class="lg:col-span-1">
        <template #header>
          <h3 class="text-lg font-semibold">خلاصه سریع</h3>
        </template>
        <div class="space-y-4">
          <div
            class="flex justify-between items-center pb-3 border-b border-gray-200"
          >
            <span class="text-gray-600">میانگین هزینه</span>
            <span class="font-semibold text-lg">$85</span>
          </div>
          <div
            class="flex justify-between items-center pb-3 border-b border-gray-200"
          >
            <span class="text-gray-600">درصد اشغال</span>
            <span class="font-semibold text-lg text-green-600">75%</span>
          </div>
          <div
            class="flex justify-between items-center pb-3 border-b border-gray-200"
          >
            <span class="text-gray-600">بازدیدکنندگان جدید</span>
            <span class="font-semibold text-lg">12</span>
          </div>
          <div class="flex justify-between items-center pb-0">
            <span class="text-gray-600">امتیاز رضایت</span>
            <span class="font-semibold text-lg text-yellow-600">4.8/5</span>
          </div>
        </div>
      </UCard>
    </div>

    <UCard class="w-full">
      <template #header>
        <div class="flex justify-between items-center">
          <h3 class="text-lg font-semibold">رزروهای نزدیک‌الوقوع</h3>
          <NuxtLink
            to="/admin/reservations"
            class="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
          >
            مشاهده همه →
          </NuxtLink>
        </div>
      </template>
      <div class="w-full">
        <div class="grid grid-cols-6 gap-4 border-b border-gray-200 pb-3 mb-3">
          <div class="flex items-center text-sm font-semibold text-gray-700">
            شماره رزرو
          </div>
          <div class="flex items-center text-sm font-semibold text-gray-700">
            نام میهمان
          </div>
          <div class="flex items-center text-sm font-semibold text-gray-700">
            اتاق
          </div>
          <div class="flex items-center text-sm font-semibold text-gray-700">
            تاریخ ورود
          </div>
          <div class="flex items-center text-sm font-semibold text-gray-700">
            تاریخ خروج
          </div>
          <div class="flex items-center text-sm font-semibold text-gray-700">
            وضعیت
          </div>
        </div>
        <div
          v-for="reservation in upcomingReservations"
          :key="reservation.id"
          class="grid grid-cols-6 gap-4 py-3 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors"
        >
          <div class="flex items-center text-sm text-gray-900">
            {{ reservation.id }}
          </div>
          <div class="flex items-center text-sm text-gray-900">
            {{ reservation.guest }}
          </div>
          <div class="flex items-center text-sm text-gray-900">
            {{ reservation.room }}
          </div>
          <div class="flex items-center text-sm text-gray-900">
            {{ reservation.checkIn }}
          </div>
          <div class="flex items-center text-sm text-gray-900">
            {{ reservation.checkOut }}
          </div>
          <div class="flex items-center">
            <UBadge :color="getStatusColor(reservation.status)" variant="soft">
              {{ reservation.status }}
            </UBadge>
          </div>
        </div>
      </div>
    </UCard>

    <UCard class="w-full">
      <template #header>
        <h3 class="text-lg font-semibold">وضعیت اتاق‌ها</h3>
      </template>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div
          class="p-6 rounded-lg text-center transition-transform hover:scale-105 bg-green-50 border border-green-200"
        >
          <div class="text-3xl font-bold mb-2 text-green-700">12</div>
          <div class="text-sm font-medium text-green-800">خالی</div>
        </div>
        <div
          class="p-6 rounded-lg text-center transition-transform hover:scale-105 bg-blue-50 border border-blue-200"
        >
          <div class="text-3xl font-bold mb-2 text-blue-700">18</div>
          <div class="text-sm font-medium text-blue-800">اشغال</div>
        </div>
        <div
          class="p-6 rounded-lg text-center transition-transform hover:scale-105 bg-yellow-50 border border-yellow-200"
        >
          <div class="text-3xl font-bold mb-2 text-yellow-700">2</div>
          <div class="text-sm font-medium text-yellow-800">نظافت</div>
        </div>
        <div
          class="p-6 rounded-lg text-center transition-transform hover:scale-105 bg-red-50 border border-red-200"
        >
          <div class="text-3xl font-bold mb-2 text-red-700">1</div>
          <div class="text-sm font-medium text-red-800">تعمیر</div>
        </div>
      </div>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import StatsCard from "~/components/dashboard/StatsCard.vue";

definePageMeta({
  layout: "admin",
});

const selectedMonth = ref("این ماه");

const monthOptions = ["این هفته", "این ماه", "۳ ماه اخیر"];

const upcomingReservations = [
  {
    id: "#RES001",
    guest: "محمد علی",
    room: "302",
    checkIn: "۱۴۰۲/۱۰/۲۵",
    checkOut: "۱۴۰۲/۱۰/۲۸",
    status: "تایید شده",
  },
  {
    id: "#RES002",
    guest: "فاطمه محمودی",
    room: "415",
    checkIn: "۱۴۰۲/۱۰/۲۶",
    checkOut: "۱۴۰۲/۱۰/۲۹",
    status: "درانتظار تایید",
  },
  {
    id: "#RES003",
    guest: "علی رضا حسنی",
    room: "201",
    checkIn: "۱۴۰۲/۱۰/۲۷",
    checkOut: "۱۴۰۲/۱۱/۰۲",
    status: "تایید شده",
  },
  {
    id: "#RES004",
    guest: "نیکی سلام",
    room: "305",
    checkIn: "۱۴۰۲/۱۰/۲۸",
    checkOut: "۱۴۰۲/۱۱/۰۱",
    status: "تایید شده",
  },
];

const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    "تایید شده": "green",
    "درانتظار تایید": "yellow",
    "لغو شده": "red",
  };
  return colors[status] || "gray";
};
</script>
