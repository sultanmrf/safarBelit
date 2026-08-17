<template>
  <div class="space-y-6">
    <!-- Hero / Header -->
    <div
      class="relative overflow-hidden rounded-3xl p-6 md:p-8 text-white bg-gradient-to-l from-primary via-indigo-700 to-blue-600 shadow-xl shadow-primary/20"
    >
      <div
        class="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"
      ></div>
      <div
        class="absolute -bottom-24 -right-10 w-80 h-80 bg-secondary/40 rounded-full blur-3xl"
      ></div>
      <div
        class="absolute top-8 left-1/2 w-40 h-40 bg-white/5 rounded-full blur-2xl"
      ></div>

      <div class="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <div
            class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 border border-white/20 backdrop-blur text-xs font-medium mb-4"
          >
            <span class="relative flex h-2 w-2">
              <span
                class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
              ></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            پنل آنلاین — به‌روزرسانی زنده
          </div>
          <h1 class="text-3xl md:text-4xl font-extrabold leading-tight">
            خوش آمدید، مدیر عزیز 👋
          </h1>
          <p class="mt-2 text-white/80 text-sm md:text-base">
            خلاصه عملکرد امروز هتل شما — همه چیز در یک نگاه
          </p>
        </div>

        <div class="flex items-center gap-3 w-full md:w-auto">
          <div
            class="flex-1 md:flex-none md:min-w-28 px-4 py-3 rounded-2xl bg-white/15 border border-white/20 backdrop-blur text-center"
          >
            <p class="text-[11px] text-white/70 font-medium">رزروهای امروز</p>
            <p class="text-xl sm:text-2xl font-extrabold mt-1">7</p>
          </div>
          <div
            class="flex-1 md:flex-none md:min-w-28 px-4 py-3 rounded-2xl bg-white/15 border border-white/20 backdrop-blur text-center"
          >
            <p class="text-[11px] text-white/70 font-medium">میهمان در هتل</p>
            <p class="text-xl sm:text-2xl font-extrabold mt-1">42</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
      <StatsCard
        title="رزروهای فعال"
        value="24"
        icon="i-heroicons-calendar-days"
        color="blue"
        change="+3 نسبت به دیروز"
        :progress="72"
      />
      <StatsCard
        title="اتاق‌های اشغال"
        value="18/30"
        icon="i-heroicons-home-modern"
        color="green"
        change="60% ظرفیت"
        :progress="60"
      />
      <StatsCard
        title="در انتظار پرداخت"
        value="5"
        icon="i-heroicons-banknotes"
        color="yellow"
        change="2 رزرو جدید"
        :progress="38"
        trend-icon="i-heroicons-arrow-trending-down"
      />
      <StatsCard
        title="درآمد امروز"
        value="$2,450"
        icon="i-heroicons-chart-bar-square"
        color="purple"
        change="+15% رشد"
        :progress="85"
      />
    </div>

    <!-- Chart + Quick Summary -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <div
        class="lg:col-span-2 bg-white rounded-2xl shadow-lg shadow-slate-900/5 ring-1 ring-black/5 overflow-hidden"
      >
        <div
          class="flex justify-between items-center gap-3 px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-100"
        >
          <div class="min-w-0">
            <h3 class="text-lg font-bold text-slate-800 truncate">اشغال اتاق‌ها</h3>
            <p class="text-xs text-slate-400 mt-0.5">بر اساس روزهای هفته</p>
          </div>
          <USelect
            v-model="selectedMonth"
            :items="monthOptions"
            size="sm"
            class="w-32 sm:w-36 shrink-0"
          />
        </div>

        <div class="p-4 sm:p-6">
          <div class="relative h-56 sm:h-72 flex items-end gap-2 sm:gap-3">
            <!-- Grid lines -->
            <div
              class="absolute inset-0 flex flex-col justify-between pointer-events-none"
            >
              <div class="border-b border-dashed border-slate-100"></div>
              <div class="border-b border-dashed border-slate-100"></div>
              <div class="border-b border-dashed border-slate-100"></div>
              <div class="border-b border-dashed border-slate-100"></div>
            </div>

            <div
              v-for="(item, index) in chartData"
              :key="item.label"
              class="relative flex-1 flex flex-col items-center gap-2 group"
            >
              <div class="relative w-full flex items-end justify-center h-48 sm:h-60">
                <div
                  class="w-full max-w-8 sm:max-w-12 rounded-t-xl bg-gradient-to-t from-primary/70 to-secondary cursor-pointer transition-all duration-700 ease-out group-hover:from-primary group-hover:to-mokamel"
                  :class="barRevealed ? 'opacity-100' : 'opacity-0'"
                  :style="{
                    height: barRevealed ? `${item.value}%` : '0%',
                    transitionDelay: `${index * 70}ms`,
                  }"
                >
                  <div
                    class="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute -top-9 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs font-bold px-2.5 py-1 rounded-lg whitespace-nowrap shadow-lg"
                  >
                    {{ item.value }}٪
                  </div>
                </div>
              </div>
              <span
                class="text-[10px] sm:text-[11px] font-medium text-slate-500 group-hover:text-slate-800 transition-colors"
              >
                {{ item.label }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Summary -->
      <div
        class="bg-white rounded-2xl shadow-lg shadow-slate-900/5 ring-1 ring-black/5 overflow-hidden"
      >
        <div class="px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-100">
          <h3 class="text-lg font-bold text-slate-800">خلاصه سریع</h3>
        </div>
        <div class="p-4 sm:p-6 space-y-4 sm:space-y-5">
          <div
            class="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 transition-all hover:bg-blue-50 hover:border-blue-200 hover:shadow-md"
          >
            <div
              class="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md shadow-blue-500/25 shrink-0"
            >
              <UIcon name="i-heroicons-banknotes" class="w-5 h-5 text-white" />
            </div>
            <div class="flex-1">
              <p class="text-xs text-slate-400 font-medium">میانگین هزینه</p>
              <p class="text-lg font-extrabold text-slate-800">$85</p>
            </div>
            <span
              class="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full"
            >
              پایدار
            </span>
          </div>

          <div
            class="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 transition-all hover:bg-emerald-50 hover:border-emerald-200 hover:shadow-md"
          >
            <div
              class="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md shadow-emerald-500/25 shrink-0"
            >
              <UIcon name="i-heroicons-chart-pie" class="w-5 h-5 text-white" />
            </div>
            <div class="flex-1">
              <p class="text-xs text-slate-400 font-medium">درصد اشغال</p>
              <p class="text-lg font-extrabold text-slate-800">75%</p>
            </div>
            <div class="w-20">
              <div class="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                <div class="h-full bg-gradient-to-l from-emerald-400 to-teal-500 rounded-full w-[75%]"></div>
              </div>
            </div>
          </div>

          <div
            class="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 transition-all hover:bg-amber-50 hover:border-amber-200 hover:shadow-md"
          >
            <div
              class="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-md shadow-amber-500/25 shrink-0"
            >
              <UIcon name="i-heroicons-user-plus" class="w-5 h-5 text-white" />
            </div>
            <div class="flex-1">
              <p class="text-xs text-slate-400 font-medium">بازدیدکنندگان جدید</p>
              <p class="text-lg font-extrabold text-slate-800">12</p>
            </div>
            <span
              class="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full"
            >
              امروز
            </span>
          </div>

          <div
            class="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 transition-all hover:bg-yellow-50 hover:border-yellow-200 hover:shadow-md"
          >
            <div
              class="w-11 h-11 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center shadow-md shadow-yellow-500/25 shrink-0"
            >
              <UIcon name="i-heroicons-star" class="w-5 h-5 text-white" />
            </div>
            <div class="flex-1">
              <p class="text-xs text-slate-400 font-medium">امتیاز رضایت</p>
              <p class="text-lg font-extrabold text-slate-800">4.8/5</p>
            </div>
            <div class="flex items-center gap-0.5">
              <UIcon
                v-for="star in 5"
                :key="star"
                name="i-heroicons-star-solid"
                :class="star <= 4 ? 'text-amber-400' : 'text-slate-200'"
                class="w-3.5 h-3.5"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Reservations Table -->
    <div
      class="bg-white rounded-2xl shadow-lg shadow-slate-900/5 ring-1 ring-black/5 overflow-hidden"
    >
      <div
        class="flex justify-between items-center gap-3 px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-100"
      >
        <div class="min-w-0">
          <h3 class="text-lg font-bold text-slate-800">رزروهای نزدیک‌الوقوع</h3>
          <p class="text-xs text-slate-400 mt-0.5">
            {{ upcomingReservations.length }} رزرو آینده
          </p>
        </div>
        <NuxtLink
          to="/admin/reservations"
          class="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-secondary transition-colors"
        >
          مشاهده همه
          <UIcon name="i-heroicons-arrow-left" class="w-4 h-4" />
        </NuxtLink>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm min-w-[640px]">
          <thead>
            <tr class="bg-slate-50 text-right">
              <th class="px-6 py-3.5 font-bold text-xs text-slate-500">شماره رزرو</th>
              <th class="px-6 py-3.5 font-bold text-xs text-slate-500">نام میهمان</th>
              <th class="px-6 py-3.5 font-bold text-xs text-slate-500">اتاق</th>
              <th class="px-6 py-3.5 font-bold text-xs text-slate-500">ورود</th>
              <th class="px-6 py-3.5 font-bold text-xs text-slate-500">خروج</th>
              <th class="px-6 py-3.5 font-bold text-xs text-slate-500">وضعیت</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="reservation in upcomingReservations"
              :key="reservation.id"
              class="border-t border-slate-100 hover:bg-slate-50/80 transition-colors group"
            >
              <td class="px-6 py-4 font-bold text-primary">
                <span class="bg-primary/10 px-2.5 py-1 rounded-lg text-xs">
                  {{ reservation.id }}
                </span>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div
                    class="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm"
                  >
                    {{ reservation.guest.charAt(0) }}
                  </div>
                  <span class="font-semibold text-slate-700">
                    {{ reservation.guest }}
                  </span>
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="inline-flex items-center gap-1.5 text-slate-600">
                  <UIcon name="i-heroicons-home" class="w-4 h-4 text-slate-400" />
                  اتاق {{ reservation.room }}
                </div>
              </td>
              <td class="px-6 py-4 text-slate-600">{{ reservation.checkIn }}</td>
              <td class="px-6 py-4 text-slate-600">{{ reservation.checkOut }}</td>
              <td class="px-6 py-4">
                <span
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold"
                  :class="getStatusStyle(reservation.status).badge"
                >
                  <span
                    class="w-1.5 h-1.5 rounded-full"
                    :class="getStatusStyle(reservation.status).dot"
                  ></span>
                  {{ reservation.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Room Status -->
    <div
      class="bg-white rounded-2xl shadow-lg shadow-slate-900/5 ring-1 ring-black/5 overflow-hidden"
    >
      <div class="px-4 sm:px-6 py-5 border-b border-slate-100">
        <h3 class="text-lg font-bold text-slate-800">وضعیت اتاق‌ها</h3>
        <p class="text-xs text-slate-400 mt-0.5">وضعیت لحظه‌ای ۳۰ اتاق هتل</p>
      </div>
      <div class="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div
          v-for="status in roomStatuses"
          :key="status.label"
          class="group relative overflow-hidden rounded-2xl p-5 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          :class="status.cardClass"
        >
          <div
            class="absolute -top-6 -left-6 w-20 h-20 rounded-full opacity-20 blur-xl transition-transform duration-500 group-hover:scale-150"
            :class="status.blobClass"
          ></div>
          <div class="relative flex items-center justify-between">
            <div>
              <p class="text-3xl font-extrabold" :class="status.textClass">
                {{ status.count }}
              </p>
              <p class="text-sm font-semibold text-slate-600 mt-1">
                {{ status.label }}
              </p>
            </div>
            <div
              class="w-12 h-12 rounded-xl flex items-center justify-center shadow-md"
              :class="status.iconClass"
            >
              <UIcon :name="status.icon" class="w-6 h-6 text-white" />
            </div>
          </div>
          <div class="relative mt-4 h-1.5 rounded-full bg-black/5 overflow-hidden">
            <div
              class="h-full rounded-full transition-all duration-1000 ease-out"
              :class="status.barClass"
              :style="{ width: `${status.percent}%` }"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import StatsCard from "~/components/dashboard/StatsCard.vue";

definePageMeta({
  layout: "admin",
});

const selectedMonth = ref("این ماه");
const monthOptions = ["این هفته", "این ماه", "۳ ماه اخیر"];

const barRevealed = ref(false);
onMounted(() => {
  setTimeout(() => {
    barRevealed.value = true;
  }, 200);
});

const chartData = [
  { label: "شنبه", value: 32 },
  { label: "یکشنبه", value: 44 },
  { label: "دوشنبه", value: 60 },
  { label: "سه‌شنبه", value: 72 },
  { label: "چهارشنبه", value: 64 },
  { label: "پنجشنبه", value: 56 },
  { label: "جمعه", value: 52 },
];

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

const getStatusStyle = (status: string) => {
  const styles: Record<string, { badge: string; dot: string }> = {
    "تایید شده": {
      badge: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200",
      dot: "bg-emerald-500",
    },
    "درانتظار تایید": {
      badge: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200",
      dot: "bg-amber-500",
    },
    "لغو شده": {
      badge: "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200",
      dot: "bg-rose-500",
    },
  };
  return (
    styles[status] || {
      badge: "bg-slate-50 text-slate-700 ring-1 ring-inset ring-slate-200",
      dot: "bg-slate-400",
    }
  );
};

const roomStatuses = [
  {
    label: "خالی",
    count: "12",
    percent: 40,
    icon: "i-heroicons-check-circle",
    cardClass: "bg-emerald-50 border-emerald-100 hover:border-emerald-300",
    textClass: "text-emerald-600",
    iconClass:
      "bg-gradient-to-br from-emerald-400 to-teal-500 shadow-emerald-500/30",
    blobClass: "bg-emerald-400",
    barClass: "bg-gradient-to-l from-emerald-400 to-teal-500",
  },
  {
    label: "اشغال",
    count: "18",
    percent: 60,
    icon: "i-heroicons-users",
    cardClass: "bg-blue-50 border-blue-100 hover:border-blue-300",
    textClass: "text-blue-600",
    iconClass: "bg-gradient-to-br from-blue-400 to-indigo-500 shadow-blue-500/30",
    blobClass: "bg-blue-400",
    barClass: "bg-gradient-to-l from-blue-400 to-indigo-500",
  },
  {
    label: "نظافت",
    count: "2",
    percent: 7,
    icon: "i-heroicons-sparkles",
    cardClass: "bg-amber-50 border-amber-100 hover:border-amber-300",
    textClass: "text-amber-600",
    iconClass: "bg-gradient-to-br from-amber-400 to-orange-500 shadow-amber-500/30",
    blobClass: "bg-amber-400",
    barClass: "bg-gradient-to-l from-amber-400 to-orange-500",
  },
  {
    label: "تعمیر",
    count: "1",
    percent: 3,
    icon: "i-heroicons-wrench-screwdriver",
    cardClass: "bg-rose-50 border-rose-100 hover:border-rose-300",
    textClass: "text-rose-600",
    iconClass: "bg-gradient-to-br from-rose-400 to-red-500 shadow-rose-500/30",
    blobClass: "bg-rose-400",
    barClass: "bg-gradient-to-l from-rose-400 to-red-500",
  },
];
</script>