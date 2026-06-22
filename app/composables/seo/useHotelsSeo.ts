export const useHotelsSeo = () => {
  const seoTitle = "رزرو هتل در ایران | جستجو و مقایسه قیمت هتل";

  const seoDescription =
    "رزرو آنلاین هتل در تمام شهرهای ایران با بهترین قیمت. مقایسه هتل‌ها براساس امکانات، موقعیت و نظرات کاربران. تخفیف ویژه رزرو هتل در سفربلیط";

  const seoImage = "https://safarbelit.ir/images/og-hotels.jpg";
  const seoUrl = "https://safarbelit.ir/hotels";

  const seoKeywords =
    "رزرو هتل، هتل ایران، رزرو آنلاین هتل، قیمت هتل، هتل ارزان، تخفیف هتل، هتل مشهد، هتل تهران، هتل شیراز، مقایسه هتل";

  const breadcrumbItems = [
    { label: "رزرو هتل", to: "/hotels" },
    { label: "هتل های مشهد", to: "/hotels/mashhad" },
  ];

  const setupSeo = () => {
    useSeoMeta({
      title: seoTitle,
      description: seoDescription,
      ogTitle: "رزرو هتل در ایران | سفربلیط",
      ogDescription:
        "رزرو آنلاین هتل در تمام شهرهای ایران با بهترین قیمت و تخفیف ویژه. مقایسه امکانات و قیمت هتل‌ها",
      ogImage: seoImage,
      ogUrl: seoUrl,
      ogType: "website",
      ogSiteName: "سفربلیط",
      ogLocale: "fa_IR",
      twitterCard: "summary_large_image",
      twitterTitle: "رزرو هتل در ایران | سفربلیط",
      twitterDescription:
        "رزرو آنلاین هتل در تمام شهرهای ایران با بهترین قیمت و تخفیف ویژه",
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
      ],
    });
  };

  return {
    setupSeo,
    breadcrumbItems,
    seoTitle,
    seoDescription,
  };
};
