export interface SearchResult {
  id: number;
  title: string;
  type: "hotel" | "tour" | "villa";
  slug: string;
  image?: string;
}

export interface SearchResponse {
  hotels: SearchResult[];
  tours: SearchResult[];
  villas: SearchResult[];
}

export function useGlobalSearch() {
  const { get } = useHttp();

  const query = ref("");
  const results = ref<SearchResponse | null>(null);
  const isLoading = ref(false);

  const debouncedSearch = useDebounceFn(async () => {
    if (!query.value.trim()) {
      results.value = null;
      return;
    }

    isLoading.value = true;
    const data = await get("/search", { q: query.value });
    results.value = data ?? null;
    isLoading.value = false;
  }, 500);

  watch(query, debouncedSearch);

  const router = useRouter();

  const routeMap: Record<SearchResult["type"], string> = {
    hotel: "/hotels",
    tour: "/tours",
    villa: "/villas",
  };

  function goToResult(item: SearchResult) {
    router.push(`${routeMap[item.type]}/${item.slug}`);
  }

  function clearSearch() {
    query.value = "";
    results.value = null;
  }

  const allResults = computed<SearchResult[]>(() => {
    if (!results.value) return [];
    return [
      ...results.value.hotels,
      ...results.value.tours,
      ...results.value.villas,
    ];
  });

  const hasResults = computed(() => allResults.value.length > 0);

  return {
    query,
    results,
    allResults,
    hasResults,
    isLoading,
    goToResult,
    clearSearch,
  };
}