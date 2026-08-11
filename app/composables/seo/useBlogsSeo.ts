export const useBlogsSeo = () => {
  const seoTitle = "مجله سفر بلیط | راهنمای سفر، جاذبه‌ها و نکات گردشگری"

  const seoDescription =
    "جدیدترین مقالات سفر، راهنمای مقاصد گردشگری ایران، نکات رزرو هتل و تور در مجله سفر بلیط. مطالب کاربردی برای برنامه‌ریزی سفر بهتر."

  const seoImage = "https://safarbelit.ir/images/banners/banner-home1.webp"
  const seoUrl = "https://safarbelit.ir/blogs"

  const seoKeywords =
    "مجله سفر، راهنمای سفر، جاذبه گردشگری، نکات سفر، سفر ایران، رزرو هتل، سفر بلیط"

  const breadcrumbItems = [
    { label: "خانه", to: "/" },
    { label: "مجله سفر بلیط", to: "/blogs" },
  ]

  const setupSeo = () => {
    useSeoMeta({
      title: seoTitle,
      description: seoDescription,
      ogTitle: "مجله سفر بلیط | راهنمای سفر",
      ogDescription: seoDescription,
      ogImage: seoImage,
      ogUrl: seoUrl,
      ogType: "website",
      ogSiteName: "سفر بلیط",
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
