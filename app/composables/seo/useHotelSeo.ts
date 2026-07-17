export const useHotelSeo = (hotel: Ref<any>, slug: Ref<string>) => {
  const seoTitle = computed(() => {
    if (!hotel.value) return "رزرو هتل | سفر بلیط";
    const hotelName = hotel.value.title;
    const stars = hotel.value.stars ? `${hotel.value.stars} ستاره` : "";
    const city = hotel.value.location?.city || "";
    return `رزرو ${hotelName} ${stars} ${city} | سفر بلیط`;
  });

  const seoDescription = computed(() => {
    if (!hotel.value) return "رزرو آنلاین هتل با بهترین قیمت";
    const desc = hotel.value.description?.substring(0, 155) || "";
    const address = hotel.value.location?.address || "";
    return (
      desc ||
      `رزرو آنلاین ${hotel.value.title} واقع در ${address} با بهترین قیمت و امکانات`
    );
  });

  const seoImage = computed(() => {
    if (!hotel.value?.images?.[0]) {
      return "https://safarbelit.ir/images/og-hotel-default.jpg";
    }
    return hotel.value.images[0].url || hotel.value.images[0];
  });

  const amenitiesList = computed(() => {
    if (!hotel.value?.amenities) return "";
    return hotel.value.amenities
      .map((a: any) => a.title || a.name)
      .slice(0, 10)
      .join("، ");
  });

  const seoKeywords = computed(() => {
    if (!hotel.value) return "";
    const hotelName = hotel.value.title;
    const city = hotel.value.location?.city || "";
    return `رزرو ${hotelName}, ${hotelName} ${city}, هتل ${city}, ${amenitiesList.value}, رزرو آنلاین هتل`;
  });

  const breadcrumbSchema = computed(() => {
    if (!hotel.value) return null;
    const city = hotel.value.location?.city || "ایران";
    return {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "خانه",
          item: "https://safarbelit.ir",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "هتل‌ها",
          item: "https://safarbelit.ir/hotels",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: city,
          item: `https://safarbelit.ir/hotels/${city}`,
        },
        {
          "@type": "ListItem",
          position: 4,
          name: hotel.value.title,
          item: `https://safarbelit.ir/hotels/${slug.value}`,
        },
      ],
    };
  });

  const mapPersianCityToEnglish = (persianCity: string): string | undefined => {
    const cityMap: Record<string, string> = {
     'mashhad': 'مشهد',
     'tehran':  'تهران',
      'kish': 'کیش',
      'shiraz': 'شیراز',
       'isfehan':'اصفهان'
    };

    const normalizedCity = persianCity.trim();
    debugger;

    return cityMap[normalizedCity];
};

   const breadcrumbItems = [
    { label: "رزرو هتل", to: "/" },
    { label: `هتل های ${mapPersianCityToEnglish(hotel.value?.city)}`, to: `/hotels/${hotel.value?.city}` },
    { label: `${hotel.value?.title}`, to: `/hotels/${hotel.value?.slug}` },
  ];

  const hotelSchema = computed(() => {
    if (!hotel.value) return null;
    return {
      "@context": "https://schema.org",
      "@type": "Hotel",
      name: hotel.value.title,
      description: hotel.value.description,
      image: seoImage.value,
      starRating: {
        "@type": "Rating",
        ratingValue: hotel.value.stars,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: hotel.value.location?.address,
        addressLocality: hotel.value.location?.city,
        addressCountry: "IR",
      },
      geo: hotel.value.location?.coordinates
        ? {
            "@type": "GeoCoordinates",
            latitude: hotel.value.location.coordinates.lat,
            longitude: hotel.value.location.coordinates.lng,
          }
        : undefined,
      amenityFeature: hotel.value.amenities?.map((a: any) => ({
        "@type": "LocationFeatureSpecification",
        name: a.title || a.name,
      })),
    };
  });

  const setupSeo = () => {
    useSeoMeta({
      title: seoTitle,
      description: seoDescription,
      ogTitle: seoTitle,
      ogDescription: seoDescription,
      ogImage: seoImage,
      ogType: "website",
      ogUrl: computed(() => `https://safarbelit.ir/hotels/${slug.value}`),
      twitterCard: "summary_large_image",
      twitterTitle: seoTitle,
      twitterDescription: seoDescription,
      twitterImage: seoImage,
      keywords: seoKeywords,
    });

    useHead({
      link: [
        {
          rel: "canonical",
          href: computed(() => `https://safarbelit.ir/hotels/${slug.value}`),
        },
      ],
      script: [
        {
          type: "application/ld+json",
          children: computed(() => JSON.stringify(breadcrumbSchema.value)),
        },
        {
          type: "application/ld+json",
          children: computed(() => JSON.stringify(hotelSchema.value)),
        },
      ],
    });
  };

  return {
    setupSeo,
    seoTitle,
    seoDescription,
    seoImage,
    breadcrumbItems
  };
};
