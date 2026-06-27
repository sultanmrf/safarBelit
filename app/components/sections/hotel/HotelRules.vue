<template>
  <section id="rules" class="my-8">
    <div class="rules__container mx-auto">
      <h2 class="rules__title font-semibold mb-4 text-gray-4">
        قوانین و مقررات
      </h2>

      <div class="rules__list flex flex-col gap-2 lg:gap-0">
        <div class="rules__item flex items-center gap-4 text-right">
          <div
            class="rules__icon w-16 h-16 rounded-full flex items-center flex-shrink-0"
          >
            <IconsClock size="xl" />
          </div>
          <div class="rules__content flex-1">
            <p
              class="rules__text text-sm lg:text-md text-gray-800 leading-relaxed"
            >
              ساعت تحویل اتاق : ۱۴:۰۰ ساعت تخلیه اتاق: ۱۲:۰۰
            </p>
          </div>
        </div>

        <div class="rules__item flex items-center gap-4 text-right">
          <div
            class="rules__icon w-16 h-16 rounded-full flex items-center flex-shrink-0"
          >
            <IconsRing size="xl" />
          </div>
          <div class="rules__content flex-1">
            <p
              class="rules__text text-sm lg:text-md text-gray-800 leading-relaxed"
            >
              زوجین مراجعه‌کننده با صیغه‌نامه، ملزم به ارائه صیغه‌نامه دارای مهر
              برجسته هستند.
            </p>
          </div>
        </div>

        <div class="rules__item flex items-center gap-4 text-right">
          <div
            class="rules__icon w-16 h-16 rounded-full flex items-center flex-shrink-0"
          >
            <IconsStroller size="xl" />
          </div>
          <div class="rules__content flex-1">
            <p
              class="rules__text text-sm lg:text-md text-gray-800 leading-relaxed"
            >
              اقامت کودکان در هتل، زیر ۲سال و در هتل آپارتمان‌ها، زیر ۶سال (در
              صورت عدم استفاده از سرویس) رایگان می‌باشد.
            </p>
          </div>
        </div>

        <div class="rules__item flex items-center gap-2 text-right">
          <div
            class="rules__icon w-16 h-16 rounded-full flex items-center flex-shrink-0"
          >
            <IconsBusyCalendar size="xl" />
          </div>
          <div class="rules__content flex-1">
            <p
              class="rules__text text-sm lg:text-md text-gray-800 leading-relaxed"
            >
              کنسلی رزرو در ایام پیک و غیر پیک: با توجه به اینکه نرخ کنسلی در
              ایام مختلف و هتل های مختلف متفاوت می باشد، مبلغ دقیق کنسلی بعد از
              استعلام از هتل مشخص می گردد.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>
