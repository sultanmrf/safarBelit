<script setup lang="ts">
import { useBlogSeo } from "~/composables/seo/useBlogSeo"
import BlogCardSkeleton from "~/components/skeleton/BlogCardSkeleton.vue"
import Faq from "~/components/sections/Faq.vue"

const route = useRoute()
const slug = computed(() => route.params.slug as string)

const { selectedBlog, blogs, pending, error, fetchBlogBySlug, fetchBlogs } =
  useBlogs()

const slugRef = computed(() => slug.value)
const blogRef = computed(() => selectedBlog.value)

const { setupSeo, breadcrumbItems } = useBlogSeo(blogRef, slugRef)

watch(
  selectedBlog,
  (blog) => {
    if (blog) setupSeo()
  },
  { immediate: true },
)


const loadBlog = async () => {
  await fetchBlogBySlug(slug.value)

  if (selectedBlog.value) {
    await fetchBlogs({ "category": selectedBlog.value.category, limit: 4 })
  }
}

onMounted(loadBlog)

watch(slug, loadBlog)

const faqItems = [
  {
    id: 1,
    question: "آیا امکان کنسلی و استرداد وجه برای رزرو هتل وجود دارد؟",
    answer:
      "بله، در سفر بلیط امکان کنسل کردن رزرو هتل وجود دارد. شرایط استرداد وجه بسته به نوع اتاق و سیاست هتل متفاوت است. جزئیات دقیق کنسلی در صفحه رزرو هر هتل قابل مشاهده است.",
  },
  {
    id: 2,
    question: "چگونه می‌توانم بهترین قیمت هتل را پیدا کنم؟",
    answer:
      "از فیلتر قیمت در صفحه جستجو استفاده کنید. همچنین پیشنهاد می‌شود تاریخ‌های مختلف را بررسی کنید زیرا قیمت‌ها در روزهای مختلف متفاوت است. هتل‌های شیکار سفر بلیط نیز تخفیف‌های ویژه‌ای دارند.",
  },
  {
    id: 3,
    question: "آیا رزرو تور با سفر بلیط امن است؟",
    answer:
      "بله، سفر بلیط با همکاری آژانس‌های مسافرتی معتبر و دارای مجوز رسمی، تورهای خود را ارائه می‌دهد. تمامی پرداخت‌ها از طریق درگاه‌های بانکی امن انجام می‌شود و مدارک سفر پس از رزرو به صورت دیجیتال ارسال می‌گردد.",
  },
];


const services = [
  { id: 1, title: "رزرو هتل", description: "بهترین هتل‌های داخل و خارج", icon: "i-heroicons-building-office-2" },
  { id: 2, title: "خرید بلیط هواپیما", description: "پروازهای داخلی و خارجی", icon: "i-heroicons-paper-airplane" },
  { id: 3, title: "تور مسافرتی", description: "تورهای ویژه با بهترین قیمت", icon: "i-heroicons-map" },
  { id: 4, title: "رزرو اقامتگاه", description: "ویلا، سوئیت و اقامتگاه بومگردی", icon: "i-heroicons-home-modern" },
  { id: 5, title: "بیمه مسافرتی", description: "پوشش کامل در طول سفر", icon: "i-heroicons-shield-check" },
]

const rating = ref(0)
const hoverRating = ref(0)
const ratingOptions = [1, 2, 3, 4, 5]

const setRating = (value: number) => {
  if (rating.value === value) {
    rating.value = 0
  } else {
    rating.value = value
  }
}

const retry = () => loadBlog()
</script>

<template>
  <div class="grid grid-cols-12 gap-6 pt-8">
    <div class="col-span-12 lg:col-span-8">
      <div v-if="pending" class="min-h-screen px-4 py-6  mx-auto">
        <BlogCardSkeleton />
      </div>

      <div v-else-if="error" class="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
        <p class="text-lg text-red-500">{{ error }}</p>
        <UButton variant="outline" @click="retry">تلاش مجدد</UButton>
      </div>

      <div v-else-if="selectedBlog" class="">
        <UBreadcrumb :items="breadcrumbItems">
          <template #separator>
            <span class="mx-1 text-muted">/</span>
          </template>
        </UBreadcrumb>

        <article class="py-6 mx-auto">

          <NuxtImg :src="selectedBlog.thumbnail" :alt="selectedBlog.title" format="webp"
            sizes="100vw sm:100vw md:800px lg:1000px" loading="eager" placeholder
            class="w-full h-[280px] md:h-[420px] object-cover rounded-2xl mb-8 shadow-sm" />

          <header class="mb-6">
            <h1 class="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
              {{ selectedBlog.title }}
            </h1>

            <div class="meta-info">
              <div class="author">
                <span>نوشته‌ی احمدرضا عیاری</span>
              </div>
              <div class="dates">
                <time datetime="2026-04-30">انتشار: ۱۰ اردیبهشت ۱۴۰۵</time>
                <time datetime="2026-05-14">بروزرسانی: ۲۴ اردیبهشت ۱۴۰۵</time>
              </div>
            </div>

          </header>

          <hr class="border-gray-200 py-3" />


          <section class="blog-intro">
            <p class="text-lg leading-8 mb-8 font-medium">
              {{ selectedBlog.excerpt }}
            </p>
          </section>


          <BlogTableOfContents />

          <BlogContent :content="selectedBlog.content" />

          <section class="blog-auther w-full flex flex-col gap-6 text-slate-800">
            <div class="space-y-3">
              <h3 class="text-xl font-bold text-gray-900">
                سخن پایانی
              </h3>
              <p class="text-base leading-relaxed text-gray-700 text-justify font-normal">
                کیش فقط یک مقصد نیست، تجربه‌ای است که باید با تمام حواس لمسش کنید. اگر به دیدن جاهای دیدنی کیش می‌روید،
                بگذارید
                زمانتان برایتان آهسته‌تر بگذرد. صبح‌ها با صدای موج و هوای مرطوب دریا شروع کنید، عصرها زیر نور گرم آفتاب
                در
                ساحل
                قدم بزنید و شب‌ها را با آرامش اسکله و نسیم خلیج، به‌یادماندنی‌تر کنید.
              </p>
            </div>

            <div class="flex items-center justify-between py-2 border-b border-gray-100">
              <!-- دکمه اشتراک گذاری -->
              <button type="button"
                class="inline-flex items-center gap-2 px-3.5 py-1.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 active:scale-95 transition-all">
                <UIcon name="i-heroicons-share-20-solid" class="w-4 h-4 text-gray-700 -scale-x-100" />
                <span>اشتراک گذاری</span>
              </button>

              <!-- آمار: تعداد نظرات و بازدید -->
              <div class="flex items-center gap-2.5">
                <!-- تعداد نظرات -->
                <div
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700">
                  <UIcon name="i-heroicons-chat-bubble-bottom-center-text-20-solid" class="w-4 h-4 text-gray-700" />
                  <span>۳۸</span>
                </div>

                <!-- تعداد بازدید -->
                <div
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700">
                  <UIcon name="i-heroicons-eye-20-solid" class="w-4 h-4 text-gray-700" />
                  <span>۲۲.۴۶۸</span>
                </div>
              </div>
            </div>

            <div class="p-4 bg-gray-50/60 border border-gray-200 rounded-xl flex items-start gap-4">
              <!-- تصویر نویسنده -->
              <div class="flex-shrink-0">
                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"
                  alt="احمدرضا عیاری" class="w-16 h-16 rounded-full object-cover border border-gray-200 shadow-sm" />
              </div>

              <!-- اطلاعات نویسنده -->
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between mb-1.5">
                  <h4 class="font-bold text-gray-900 text-base">
                    احمدرضا عیاری
                  </h4>
                  <span class="text-xs text-gray-500 font-medium">
                    ۲۴ نوشته
                  </span>
                </div>
                <p class="text-xs sm:text-sm text-gray-600 leading-relaxed text-justify">
                  احمدرضا عیاری هستم؛ می‌نویسم و لذت می‌برم و از اثر قلم بر کاغذ. احمدرضا عیاری هستم؛ می‌نویسم و لذت
                  می‌برم و
                  از
                  اثر قلم بر کاغذ.
                </p>
              </div>
            </div>
          </section>
        </article>
      </div>

      <Comments title="نظرات" class="my-6" />

      <Faq :items="faqItems" title="سوالات پر تکرار" class="my-6" />

    </div>

    <div class="col-span-12 lg:col-span-4">
      <aside class="py-4 sticky top-17">
        <section class="services p-5 bg-gray-50/60 border border-gray-200 rounded-xl mb-6">
          <h3 class="text-lg font-bold text-gray-900 mb-4">خدمات سفر بلیط</h3>
          <ul class="space-y-3">
            <li v-for="service in services" :key="service.id"
              class="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-100 hover:border-primary-200 hover:bg-primary-50/30 transition-colors cursor-pointer">
              <div
                class="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                <UIcon :name="service.icon" class="w-5 h-5" />
              </div>
              <div class="flex-1 min-w-0">
                <span class="text-sm font-medium text-gray-800 block">{{ service.title }}</span>
                <span class="text-xs text-gray-500">{{ service.description }}</span>
              </div>
            </li>
          </ul>
        </section>
      </aside>
    </div>

  </div>

</template>
