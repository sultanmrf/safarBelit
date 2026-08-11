<script setup lang="ts">
interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

const faqItems: FaqItem[] = [
  // {
  //   id: 1,
  //   question: "هزینه یک شب اقامت در هتل الماس ۲ مشهد چقدر است؟",
  //   answer:
  //     "هتل مجلل درویشی را می‌توان یکی از مجلل‌ترین هتل‌های ایران و شهر مشهد دانست. این هتل پنج ستاره امکانات اتاق‌ها و سوئیت‌هایی مجلل و مناسب با بیشترین امکانات با قیمت‌های مختلف در اختیار زائران حرم رضوی قرار می‌دهد. اتاق‌ها و سوئیت امپریال، اتاق‌های کوئین، اتاق‌های فصلی و اتاق‌های رویال در هتل درویشی مشهد اتاق‌های اقتصادی هم وجود دارند که می‌توانید آن‌ها را با هزینه کمتری رزرو کنید.",
  // },
  // {
  //   id: 2,
  //   question:
  //     "هتل آپارتمان میرمفیدی مشهد چه امکاناتی را به مسافران ارائه می‌دهد؟",
  //   answer:
  //     "هتل آپارتمان میرمفیدی مشهد با ارائه امکاناتی نظیر پارکینگ، اینترنت رایگان، سرویس اتاق، لابی و رستوران، یکی از گزینه‌های مناسب برای اقامت در مشهد است. این هتل آپارتمان با فضای خانگی و آشپزخانه مجهز برای خانواده‌ها بسیار مناسب است.",
  // },
  {
    id: 3,
    question: "آیا امکان کنسلی و استرداد وجه برای رزرو هتل وجود دارد؟",
    answer:
      "بله، در سفر بلیط امکان کنسل کردن رزرو هتل وجود دارد. شرایط استرداد وجه بسته به نوع اتاق و سیاست هتل متفاوت است. جزئیات دقیق کنسلی در صفحه رزرو هر هتل قابل مشاهده است.",
  },
  {
    id: 4,
    question: "چگونه می‌توانم بهترین قیمت هتل را پیدا کنم؟",
    answer:
      "از فیلتر قیمت در صفحه جستجو استفاده کنید. همچنین پیشنهاد می‌شود تاریخ‌های مختلف را بررسی کنید زیرا قیمت‌ها در روزهای مختلف متفاوت است. هتل‌های شیکار سفر بلیط نیز تخفیف‌های ویژه‌ای دارند.",
  },
  {
    id: 5,
    question: "آیا رزرو تور با سفر بلیط امن است؟",
    answer:
      "بله، سفر بلیط با همکاری آژانس‌های مسافرتی معتبر و دارای مجوز رسمی، تورهای خود را ارائه می‌دهد. تمامی پرداخت‌ها از طریق درگاه‌های بانکی امن انجام می‌شود و مدارک سفر پس از رزرو به صورت دیجیتال ارسال می‌گردد.",
  },
];

const openItemId = ref<number | null>(1);

function toggleItem(id: number): void {
  openItemId.value = openItemId.value === id ? null : id;
}
</script>

<template>
  <section class="faq-section">
    <div class="faq-section__container mx-auto">
      <div class="faq-section__header flex items-center mb-6">
        <h2 class="faq-section__title">پرسش مسافرین</h2>
        <span class="faq-section__subtitle text-sm text-gray-400 ms-2">
          (سوالات پرتکرار)
        </span>
      </div>

      <ul class="faq-section__list flex flex-col gap-3">
        <li
          v-for="item in faqItems"
          :key="item.id"
          class="faq-item border border-gray-200 rounded-2xl overflow-hidden bg-white"
        >
          <button
            class="faq-item__trigger w-full flex items-center justify-between gap-3 px-4 py-4 text-right"
            :aria-expanded="openItemId === item.id"
            :aria-controls="`faq-answer-${item.id}`"
            @click="toggleItem(item.id)"
          >
            <UIcon
              name="i-heroicons-chevron-down"
              class="faq-item__chevron size-5 text-gray-800 shrink-0 transition-transform duration-300"
              :class="{ 'rotate-180': openItemId === item.id }"
            />

            <span
              class="faq-item__question flex-1 font-medium text-[#2b2f33] text-right"
            >
              {{ item.question }}
            </span>

            <span
              class="faq-item__icon-wrapper size-9 rounded-full bg-[#192aea]/10 flex items-center justify-center shrink-0"
            >
              <UIcon
                name="i-heroicons-question-mark-circle"
                class="faq-item__icon size-5 text-[#192aea]"
              />
            </span>
          </button>

          <div
            :id="`faq-answer-${item.id}`"
            class="faq-item__body overflow-hidden transition-all duration-300 ease-in-out"
            :class="
              openItemId === item.id
                ? 'max-h-[500px] opacity-100'
                : 'max-h-0 opacity-0'
            "
            role="region"
          >
            <p
              class="faq-item__answer px-4 pb-4 pt-1 text-gray-500 leading-7 border-t border-gray-100"
            >
              {{ item.answer }}
            </p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
