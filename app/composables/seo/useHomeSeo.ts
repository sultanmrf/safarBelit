export const useHomeSeo = () => {
  const seoTitle = "رزرو هتل، تور و اجاره ویلا در ایران";

  const seoDescription =
    "سفر همیشه با خودش یک «حال خوش» داره، با لبریز از انرژی هستی و دل به جاده می‌زنی یا سفر می‌کنی تا این «حال خوش» را در جایی دورتر و زیر آسمانی آبی‌تر پیدا کنی. اگر اینجایی، یعنی به دنبال همین «حال خوش سفر» آمده‌ای! اینجا دستت برای اجاره ویلا در هر جای ایران، از شمال تا جنوب، از شرق تا غرب ایران زیبا و با هر امکاناتی باز است؛ به فکر اجاره ویلا در شمال برای خوشگذرانی لب دریا هستی؟ یک کلبه جنگلی دنج یا ویلا استخردار برای سفر با دوستان می‌خواهی؟…";

  const seoImage = "https://safarbelit.ir/images/banners/og-image.jpg";
  const seoUrl = "https://safarbelit.ir/";

  const seoKeywords =
    "رزرو هتل، اجاره ویلا، تور، هتل مشهد، هتل تهران، هتل کیش، هتل شیراز، هتل قشم، سفر بلیط";

  const setupSeo = () => {
    useSeoMeta({
      title: seoTitle,
      description: seoDescription,
      ogTitle: "سفر بلیط | رزرو هتل، تور و اجاره ویلا در ایران",
      ogDescription: seoDescription,
      ogImage: seoImage,
      ogUrl: seoUrl,
      ogType: "website",
      ogSiteName: "سفر بلیط",
      ogLocale: "fa_IR",
      twitterCard: "summary_large_image",
      twitterTitle: "سفر بلیط | رزرو هتل، تور و اجاره ویلا در ایران",
      twitterDescription: seoDescription,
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
    seoTitle,
    seoDescription,
  };
};
