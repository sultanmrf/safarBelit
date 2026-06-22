// composables/useCitySeo.ts
export const useCitySeo = (citySlug: Ref<string>) => {
  const cityData: Record<string, { name: string; province?: string }> = {
    mashhad: { name: "مشهد", province: "خراسان رضوی" },
    tehran: { name: "تهران", province: "تهران" },
    isfahan: { name: "اصفهان", province: "اصفهان" },
    shiraz: { name: "شیراز", province: "فارس" },
    tabriz: { name: "تبریز", province: "آذربایجان شرقی" },
    kish: { name: "کیش", province: "هرمزگان" },
    qeshm: { name: "قشم", province: "هرمزگان" },
    yazd: { name: "یزد", province: "یزد" },
    rasht: { name: "رشت", province: "گیلان" },
    kermanshah: { name: "کرمانشاه", province: "کرمانشاه" },
  };

  const currentCity = computed(() => {
    return cityData[citySlug.value] || { name: citySlug.value };
  });

  const seoTitle = computed(
    () =>
      `رزرو هتل ${currentCity.value.name} | بهترین هتل‌های ${currentCity.value.name}`,
  );

  const seoDescription = computed(
    () =>
      `رزرو آنلاین هتل در ${currentCity.value.name} با بهترین قیمت و تخفیف ویژه. مقایسه امکانات، قیمت و موقعیت هتل‌های ${currentCity.value.name}. انتخاب و رزرو آسان هتل ${currentCity.value.name} در سفربلیط`,
  );

  const seoImage = computed(
    () => `https://safarbelit.ir/images/cities/${citySlug.value}-hotels.jpg`,
  );

  const seoUrl = computed(
    () => `https://safarbelit.ir/hotels/${citySlug.value}`,
  );

  const seoKeywords = computed(
    () =>
      `رزرو هتل ${currentCity.value.name}, هتل ${currentCity.value.name}, قیمت هتل ${currentCity.value.name}, هتل ارزان ${currentCity.value.name}, تخفیف هتل ${currentCity.value.name}, بهترین هتل ${currentCity.value.name}, رزرو آنلاین هتل ${currentCity.value.name}`,
  );

  const breadcrumbItems = computed(() => [
    { label: "رزرو هتل", to: "/hotels" },
    {
      label: `هتل های ${currentCity.value.name}`,
      to: `/hotels/${citySlug.value}`,
    },
  ]);

  const setupSeo = () => {
    useSeoMeta({
      title: seoTitle,
      description: seoDescription,
      ogTitle: computed(() => `رزرو هتل ${currentCity.value.name} | سفربلیط`),
      ogDescription: computed(
        () =>
          `بهترین هتل‌های ${currentCity.value.name} با قیمت مناسب و امکانات کامل. رزرو آنلاین و آسان`,
      ),
      ogImage: seoImage,
      ogUrl: seoUrl,
      ogType: "website",
      ogSiteName: "سفربلیط",
      ogLocale: "fa_IR",
      twitterCard: "summary_large_image",
      twitterTitle: computed(
        () => `رزرو هتل ${currentCity.value.name} | سفربلیط`,
      ),
      twitterDescription: computed(
        () =>
          `بهترین هتل‌های ${currentCity.value.name} با قیمت مناسب و امکانات کامل`,
      ),
      twitterImage: seoImage,
      robots: "index, follow",
    });

    useHead({
      link: [
        {
          rel: "canonical",
          href: seoUrl,
        },
      ],
      meta: [
        {
          name: "keywords",
          content: seoKeywords,
        },
        {
          property: "geo.region",
          content: "IR",
        },
        {
          property: "geo.placename",
          content: currentCity.value.name,
        },
      ],
    });
  };

  return {
    setupSeo,
    currentCity,
    breadcrumbItems,
    seoTitle,
    seoDescription,
  };
};
