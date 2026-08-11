import type { Blog } from "~~/types/blog"

export const useBlogSeo = (blog: Ref<Blog | null>, slug: Ref<string>) => {
  const seoTitle = computed(() => {
    if (!blog.value) return "مجله سفر بلیط"
    return `${blog.value.title} | مجله سفر بلیط`
  })

  const seoDescription = computed(() => {
    if (!blog.value) return "مقالات سفر و گردشگری در سفر بلیط"
    return blog.value.excerpt?.substring(0, 160) ?? blog.value.title
  })

  const seoImage = computed(() => {
    if (!blog.value?.thumbnail) {
      return "https://safarbelit.ir/images/banners/banner-home1.webp"
    }
    const thumb = blog.value.thumbnail
    return thumb.startsWith("http")
      ? thumb
      : `https://safarbelit.ir${thumb}`
  })

  const seoKeywords = computed(() => {
    if (!blog.value) return ""
    return [blog.value.title, blog.value.category, ...(blog.value.tags ?? [])]
      .filter(Boolean)
      .join("، ")
  })

  const breadcrumbItems = computed(() => [
    { label: "خانه", to: "/" },
    { label: "مجله سفر بلیط", to: "/blogs" },
    { label: blog.value?.title ?? "مقاله", to: `/blogs/${slug.value}` },
  ])

  const articleSchema = computed(() => {
    if (!blog.value) return null

    return {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: blog.value.title,
      description: blog.value.excerpt,
      image: seoImage.value,
      author: {
        "@type": "Organization",
        name: blog.value.author,
      },
      datePublished: blog.value.publishedAt,
      keywords: blog.value.tags?.join(", "),
    }
  })

  const setupSeo = () => {
    useSeoMeta({
      title: seoTitle,
      description: seoDescription,
      ogTitle: seoTitle,
      ogDescription: seoDescription,
      ogImage: seoImage,
      ogType: "article",
      ogUrl: computed(() => `https://safarbelit.ir/blogs/${slug.value}`),
      twitterCard: "summary_large_image",
      twitterTitle: seoTitle,
      twitterDescription: seoDescription,
      twitterImage: seoImage,
      keywords: seoKeywords,
    })

    useHead({
      link: [
        {
          rel: "canonical",
          href: computed(() => `https://safarbelit.ir/blogs/${slug.value}`),
        },
      ],
      script: [
        {
          type: "application/ld+json",
          children: computed(() => JSON.stringify(articleSchema.value)),
        },
      ],
    })
  }

  return {
    setupSeo,
    seoTitle,
    seoDescription,
    seoImage,
    breadcrumbItems,
  }
}
