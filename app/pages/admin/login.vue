<script setup lang="ts">
const {
  email,
  password,
  emailError,
  passwordError,
  serverError,
  isSubmitting,
  submit,
} = useAdminLogin();

const showPassword = ref(false);

definePageMeta({
  layout: false,
});

useSeoMeta({
  title: "ورود به پنل مدیریت",
  robots: "noindex, nofollow",
});
</script>

<template>
  <div
    class="relative grid min-h-dvh place-items-center overflow-hidden bg-primary p-6"
    dir="rtl"
  >
    <div
      class="pointer-events-none absolute -top-32 -right-24 size-96 rounded-full bg-secondary/50 blur-3xl"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute -bottom-28 -left-20 size-80 rounded-full bg-primary-300/40 blur-3xl"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute right-1/4 bottom-1/4 size-64 rounded-full bg-mokamel/20 blur-3xl"
      aria-hidden="true"
    />

    <UCard
      class="relative z-10 w-full max-w-md shadow-xl shadow-primary-950/30"
      :ui="{
        body: 'p-6 sm:p-10',
      }"
      aria-labelledby="admin-login-title"
    >
      <div class="mb-7 flex items-center gap-3">
        <div
          class="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/40"
        >
          <UIcon name="i-heroicons-building-office-2" class="size-6 text-white" />
        </div>
        <div>
          <p class="text-sm font-bold text-dark-main">سفر بلیط</p>
          <p class="text-xs text-gray-4">پنل مدیریت هتل</p>
        </div>
      </div>

      <header class="mb-7">
        <p
          class="inline-flex items-center rounded-md border border-mokamel/50 bg-mokamel/10 px-2.5 py-1 text-[11px] font-bold text-mokamel"
        >
          ورود مدیران
        </p>
        <h1
          id="admin-login-title"
          class="mt-3 text-2xl font-extrabold text-dark-main"
        >
          ورود به پنل
        </h1>
        <p class="mt-2 text-sm leading-6 text-gray-4">
          ایمیل و رمز عبور خود را وارد کنید.
        </p>
      </header>

      <form class="space-y-5" novalidate @submit.prevent="submit">
        <div
          v-if="serverError"
          class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          role="alert"
        >
          {{ serverError }}
        </div>

        <UFormField
          label="ایمیل"
          name="email"
          required
          :error="emailError"
        >
          <UInput
            v-model="email"
            type="email"
            size="xl"
            autocomplete="username"
            placeholder="admin@safarbelit.ir"
            class="w-full text-right"
    
          >
            <template #leading>
              <UIcon name="i-heroicons-envelope" class="size-5 text-primary" />
            </template>
          </UInput>
        </UFormField>

        <UFormField
          label="رمز عبور"
          name="password"
          required
          :error="passwordError"
        >
          <UInput
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            size="xl"
            autocomplete="current-password"
            placeholder="••••••••"
            class="w-full"
            
          >
            <template #leading>
              <UIcon name="i-heroicons-lock-closed" class="size-5 text-primary" />
            </template>
            <template #trailing>
              <button
                type="button"
                class="grid size-8 place-items-center rounded-lg text-gray-4 transition hover:bg-gray-3 hover:text-dark-main"
                :aria-label="showPassword ? 'پنهان کردن رمز عبور' : 'نمایش رمز عبور'"
                @click="showPassword = !showPassword"
              >
                <UIcon
                  :name="showPassword ? 'i-heroicons-eye-slash' : 'i-heroicons-eye'"
                  class="size-5"
                />
              </button>
            </template>
          </UInput>
        </UFormField>

        <UButton
          type="submit"
          color="primary"
          size="lg"
          block
          :loading="isSubmitting"
          class="mt-2 h-13 justify-center text-base font-bold shadow-lg shadow-primary/30"
        >
          ورود به پنل
        </UButton>
      </form>

      <NuxtLink
        to="/"
        class="mt-7 inline-flex items-center gap-2 text-sm text-gray-4 transition hover:text-primary"
      >
        <UIcon name="i-heroicons-arrow-uturn-left" class="size-4" />
        بازگشت به سایت
      </NuxtLink>
    </UCard>
  </div>
</template>
