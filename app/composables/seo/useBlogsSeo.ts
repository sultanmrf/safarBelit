export const useBlogsSeo = () => {
  const seoTitle = "مجله سفربلیط | راهنمای سفر، جاذبه‌ها و نکات گردشگری"

  const seoDescription =
    "جدیدترین مقالات سفر، راهنمای مقاصد گردشگری ایران، نکات رزرو هتل و تور در مجله سفربلیط. مطالب کاربردی برای برنامه‌ریزی سفر بهتر."

  const seoImage = "https://safarbelit.ir/images/banners/banner-home1.webp"
  const seoUrl = "https://safarbelit.ir/blogs"

  const seoKeywords =
    "مجله سفر، راهنمای سفر، جاذبه گردشگری، نکات سفر، سفر ایران، رزرو هتل، سفربلیط"

  const breadcrumbItems = [
    { label: "خانه", to: "/" },
    { label: "مجله سفربلیط", to: "/blogs" },
  ]

  const setupSeo = () => {
    useSeoMeta({
      title: seoTitle,
      description: seoDescription,
      ogTitle: "مجله سفربلیط | راهنمای سفر",
      ogDescription: seoDescription,
      ogImage: seoImage,
      ogUrl: seoUrl,
      ogType: "website",
      ogSiteName: "سفربلیط",
      ogLocale: "fa_IR",
      twitterCard: "summary_large_image",
      twitterTitle: seoTitle,
      twitterDescription: seoDescription,
      twitterImage: seoImage,
      robots: "index, follow",
    })

    useHead({
      link: [{ rel: "canonical", href: seoUrl }],
      meta: [{ name: "keywords", content: seoKeywords }],
    })
  }

  return {
    setupSeo,
    breadcrumbItems,
    seoTitle,
    seoDescription,
  }
}
