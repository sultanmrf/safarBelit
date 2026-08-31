<script setup lang="ts">
import { ref } from 'vue'
import { useForm, useField } from 'vee-validate'
import { commentSchema } from '~/validation/comment.schema'
import type { Comment } from "~~/types/comment";

const isCommentModalOpen = ref(false)

const { handleSubmit, resetForm, errors } = useForm({
  validationSchema: commentSchema,
  validateOnMount: false,
  validateOnChange: true,
})

const { value: fullName, errorMessage: fullNameError } = useField<string>('fullName')
const { value: phone, errorMessage: phoneError } = useField<string>('phone')
const { value: rating, errorMessage: ratingError } = useField<number>('rating', undefined, { initialValue: 0 })
const { value: comment, errorMessage: commentError } = useField<string>('comment')

const hoverRating = ref(0)
const ratingOptions = [1, 2, 3, 4, 5]

const setRating = (value: number) => {
  rating.value = rating.value === value ? 0 : value
}

defineProps<{
  title: string,
  isTiter?: false
}>();

const comments = ref<Comment[]>([
  {
    id: 1,
    name: 'هانیه هاشمی',
    date: '۲۸ مرداد ۱۴۰۴',
    text: 'سلام وقت بخیر میخواستم برای سفر کردن چند روزه مشهد و مشهبه جمکران رزرو هتل را انجام بدم، راهنمایی میکنید؟'
  },
  {
    id: 2,
    name: 'هانیه هاشمی',
    date: '۲۸ مرداد ۱۴۰۴',
    text: 'خیلی ممنونم بابت اطلاعاتی که در اختیار کاربران قرار دادید و ممنون بابت راهنمایی خوبتون.'
  }
])

const submitComment = handleSubmit((values) => {
  comments.value.unshift({
    id: Date.now(),
    name: values.fullName,
    date: 'امروز',
    text: values.comment,
    rating: values.rating
  })

  resetForm()
  hoverRating.value = 0
  isCommentModalOpen.value = false
})
</script>

<template>
  <section class="comments-section w-full" aria-labelledby="comments-title" dir="rtl">

    <div class="comments-section__header flex items-center mb-4">
      <h2 v-if="isTiter" class="comments-section__title">{{ title }}</h2>
      <p v-else class="comments-section__title text-md font-semibold">{{ title }}</p>
    </div>

    <div class="comments-section__question mb-5 rounded-lg border border-gray-200 bg-white p-4">
      <p id="comments-title" class="comments-section__question-text mb-4 text-center text-sm leading-6 text-gray-700">
        آیا تا حالا در هتل چنارک بوده‌اید؟
        <br>
        نظر خود را در مورد این هتل بنویسید.
      </p>

      <UButton block color="primary" size="md" class="comments-section__submit-button justify-center font-bold"
        @click="isCommentModalOpen = true">
        ثبت نظر
      </UButton>
    </div>

    <div class="comments-section__list space-y-4">
      <article v-for="comment in comments" :key="comment.id"
        class="comments-section__item rounded-lg border border-gray-200 bg-white p-4">

        <header class="comments-section__header mb-4 flex items-center justify-between gap-3">
          <div class="comments-section__author flex items-center gap-2">
            <UAvatar icon="i-lucide-user-round" size="sm" class="comments-section__avatar shrink-0" />

            <div class="comments-section__author-info min-w-0">
              <h3 class="comments-section__author-name text-sm font-bold text-gray-800">
                {{ comment.name }}
              </h3>

              <div v-if="comment.rating" class="mt-1 flex items-center gap-0.5">
                <UIcon v-for="star in ratingOptions" :key="star" name="i-heroicons-star-solid"
                  class="size-3.5" :class="star <= comment.rating ? 'text-amber-400' : 'text-gray-300'" />
              </div>

              <time class="comments-section__date mt-1 block text-[11px] text-gray-400">
                {{ comment.date }}
              </time>
            </div>
          </div>

          <button type="button"
            class="comments-section__reply inline-flex shrink-0 items-center gap-1 text-xs text-gray-600 transition-colors hover:text-primary">
            <UIcon name="i-lucide-corner-up-right" class="size-3.5" />

            <span>پاسخ</span>
          </button>
        </header>

        <div class="comments-section__body">
          <p class="comments-section__text text-sm leading-7 text-gray-600">
            {{ comment.text }}
          </p>
        </div>

        <div class="comments-section__answer mt-4 rounded-md border border-gray-100 bg-gray-50 p-3">
          <div class="comments-section__answer-header mb-2 flex items-center gap-2">
            <UIcon name="i-lucide-message-square" class="size-4 text-primary" />

            <span class="text-xs font-bold text-gray-700">
              سفر بلیط
            </span>
          </div>

          <p class="text-xs leading-6 text-gray-500">
            ممنون از اعتماد شما. امیدواریم سفر خوبی داشته باشید.
          </p>
        </div>
      </article>
    </div>

    <!-- Comment Modal -->
    <UModal v-model:open="isCommentModalOpen" title="ثبت نظر"
      description="نظر خود را درباره این هتل با ما به اشتراک بگذارید.">
      <template #body>
        <form class="comments-section__form space-y-4" @submit.prevent="submitComment">

          <UFormField label="نام و نام خانوادگی" name="fullName" required :error="fullNameError">
            <UInput v-model="fullName" class="w-full" placeholder="نام و نام خانوادگی خود را وارد کنید"
              size="lg" />
          </UFormField>

          <UFormField label="تلفن" name="phone" required :error="phoneError">
            <UInput v-model="phone" class="w-full" type="tel" dir="rtl" placeholder="09123456789" size="lg" />
          </UFormField>

          <UFormField label="امتیاز شما" name="rating" :error="ratingError">
            <div class="flex items-center justify-center gap-1 pt-1">
              <button v-for="star in ratingOptions" :key="star" type="button"
                @click="setRating(star)" @mouseenter="hoverRating = star" @mouseleave="hoverRating = 0"
                :aria-label="`امتیاز ${star} از ۵`"
                class="p-0.5 transition-transform duration-150 hover:scale-125 active:scale-95"
                :class="(hoverRating || rating) >= star ? 'text-amber-400' : 'text-gray-300'">
                <UIcon name="i-heroicons-star-solid" class="w-7 h-7" />
              </button>
            </div>
          </UFormField>

          <UFormField label="نظر شما" name="comment" required :error="commentError">
            <UTextarea v-model="comment" class="w-full" :rows="5" autoresize
              placeholder="نظر خود را درباره این هتل بنویسید..." size="lg" />
          </UFormField>

          <UButton type="submit" block color="primary" size="lg"
            class="comments-section__form-submit justify-center font-bold">
            ثبت نظر
          </UButton>
        </form>
      </template>
    </UModal>
  </section>
</template>