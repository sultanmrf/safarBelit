<script setup lang="ts">
import type {
  Map as MaplibreMap,
  LngLatLike,
  StyleSpecification,
  ExpressionSpecification,
} from "maplibre-gl";

import type { MapHotelMarker, VectorTileStatus } from "~~/types/map";

import "maplibre-gl/dist/maplibre-gl.css";

useSeoMeta({
  title: "تست نقشه وکتوری",
  robots: "noindex, nofollow",
});

const VECTOR_TILE_URL = "/maps/iran/{z}/{x}/{y}";
const VECTOR_SOURCE_ID = "iran";
const VECTOR_SOURCE_MAX_ZOOM = 16;

/**
 * MapLibre:
 * [longitude, latitude]
 */
const MASHHAD_CENTER: LngLatLike = [59.606, 36.297];
const DEFAULT_ZOOM = 13;

const hotels: MapHotelMarker[] = [
  {
    name: "هتل درویشی",
    lat: 36.2865,
    lng: 59.6082,
  },
  {
    name: "هتل قصر طلایی",
    lat: 36.2869,
    lng: 59.6005,
  },
  {
    name: "هتل فضیلت",
    lat: 36.2878,
    lng: 59.6142,
  },
];

const statusLabels: Record<VectorTileStatus, string> = {
  disabled: "غیرفعال (آدرس تنظیم نشده)",
  loading: "در حال بارگذاری...",
  loaded: "بارگذاری شد",
  empty: "داده‌ای دریافت نشد (تایل خالی یا 404)",
  error: "خطا در بارگذاری",
};

const mapEl = ref<HTMLDivElement | null>(null);

const currentZoom = ref(DEFAULT_ZOOM);

const clickedLatLng = ref<{
  lat: string;
  lng: string;
} | null>(null);

const vectorStatus = ref<VectorTileStatus>(
  VECTOR_TILE_URL ? "loading" : "disabled",
);

let map: MaplibreMap | null = null;

/**
 * رنگ خیابان‌ها
 */
const roadColor: ExpressionSpecification = [
  "match",
  ["get", "class"],

  "trunk",
  "#777777",

  "primary",
  "#888888",

  "secondary",
  "#999999",

  "tertiary",
  "#aaaaaa",

  ["minor", "service"],
  "#bbbbbb",

  "#999999",
];

/**
 * ضخامت خیابان‌ها
 */
const roadWidth: ExpressionSpecification = [
  "match",
  ["get", "class"],

  "trunk",
  3,

  "primary",
  2.5,

  "secondary",
  2,

  "tertiary",
  1.6,

  1,
];

/**
 * Vector Map Style
 */
const buildVectorStyle = (tileUrl: string): StyleSpecification => ({
  version: 8,

  sources: {
    [VECTOR_SOURCE_ID]: {
      type: "vector",

      tiles: [tileUrl],

      minzoom: 0,

      maxzoom: VECTOR_SOURCE_MAX_ZOOM,

      attribution: "&copy; OpenStreetMap",
    },
  },

  layers: [
    /**
     * Background
     */
    {
      id: "background",

      type: "background",

      paint: {
        "background-color": "#ffffff",
      },
    },

    /**
     * Water
     */
    {
      id: "water",

      type: "fill",

      source: VECTOR_SOURCE_ID,

      "source-layer": "water",

      paint: {
        "fill-color": "#d9edf7",

        "fill-opacity": 0.9,

        "fill-outline-color": "#9ccfe8",
      },
    },

    /**
     * Waterway
     */
    {
      id: "waterway",

      type: "line",

      source: VECTOR_SOURCE_ID,

      "source-layer": "waterway",

      paint: {
        "line-color": "#9ccfe8",

        "line-width": 1.5,

        "line-opacity": 0.9,
      },
    },

    /**
     * Aeroway
     */
    {
      id: "aeroway",

      type: "line",

      source: VECTOR_SOURCE_ID,

      "source-layer": "aeroway",

      paint: {
        "line-color": "#999999",

        "line-width": 1,

        "line-opacity": 0.8,
      },
    },

    /**
     * Transportation / Roads
     */
    {
      id: "transportation",

      type: "line",

      source: VECTOR_SOURCE_ID,

      "source-layer": "transportation",

      layout: {
        "line-join": "round",

        "line-cap": "round",
      },

      paint: {
        "line-color": roadColor,

        "line-width": roadWidth,

        "line-opacity": 1,
      },
    },
  ],
});

/**
 * Initialize Map
 */
onMounted(async () => {
  if (!mapEl.value) {
    return;
  }

  /**
   * MapLibre را فقط در Client لود می‌کنیم.
   * اینجا دیگر maplibregl نداریم.
   */
  const { Map, Marker, Popup, NavigationControl, setWorkerUrl } = await import("maplibre-gl");

  setWorkerUrl("/maplibre-gl-worker.mjs");

  /**
   * Vector tile URL
   *
   * /maps/iran/{z}/{x}/{y}
   *
   * تبدیل می‌شود به:
   *
   * https://safarbelit.ir/maps/iran/{z}/{x}/{y}
   */
  const tileUrl = `${window.location.origin}${VECTOR_TILE_URL}`;

  const style = buildVectorStyle(tileUrl);

  /**
   * Create Map
   */
  map = new Map({
    container: mapEl.value,

    style,

    center: MASHHAD_CENTER,

    zoom: DEFAULT_ZOOM,

    minZoom: 5,

    maxZoom: 16,

    attributionControl: true,
  });

  /**
   * Navigation
   */
  map.addControl(
    new NavigationControl({
      showCompass: false,
    }),
    "top-left",
  );

  /**
   * Vector Tile loading
   */
  map.on("sourcedataloading", (event) => {
    if (event.sourceId !== VECTOR_SOURCE_ID) {
      return;
    }

    vectorStatus.value = "loading";
  });

  /**
   * MapLibre error
   */
  map.on("error", (event) => {
    console.error("MapLibre error:", event);

    const sourceId = (
      event as {
        sourceId?: string;
      }
    ).sourceId;

    if (sourceId === VECTOR_SOURCE_ID) {
      vectorStatus.value = "error";
    }
  });

  /**
   * بعد از آماده شدن نقشه،
   * بررسی می‌کنیم Feature دریافت شده یا نه.
   */
  map.on("idle", () => {
    if (!map) {
      return;
    }

    if (vectorStatus.value === "error") {
      return;
    }

    try {
      const features = map.querySourceFeatures(VECTOR_SOURCE_ID, {
        sourceLayer: "transportation",
      });

      vectorStatus.value = features.length > 0 ? "loaded" : "empty";
    } catch (error) {
      console.error("Vector source query error:", error);

      vectorStatus.value = "error";
    }
  });

  /**
   * Marker color
   */
  const markerColor = getComputedStyle(document.documentElement)
    .getPropertyValue("--primary-color")
    .trim();

  /**
   * Hotel markers
   */
  hotels.forEach((hotel) => {
    const popup = new Popup({
      offset: 25,
    }).setHTML(`
      <div
        dir="rtl"
        class="font-bold"
      >
        ${hotel.name}
      </div>

      <div
        dir="rtl"
      >
        مشهد مقدس
      </div>
    `);

    new Marker({
      color: markerColor || undefined,
    })
      .setLngLat([hotel.lng, hotel.lat])
      .setPopup(popup)
      .addTo(map!);
  });

  /**
   * Zoom
   */
  map.on("zoomend", () => {
    if (!map) {
      return;
    }

    currentZoom.value = Number(map.getZoom().toFixed(1));
  });

  /**
   * Click
   */
  map.on("click", (event) => {
    clickedLatLng.value = {
      lat: event.lngLat.lat.toFixed(6),
      lng: event.lngLat.lng.toFixed(6),
    };
  });
});

/**
 * Cleanup
 */
onBeforeUnmount(() => {
  map?.remove();

  map = null;
});

/**
 * Go to Mashhad
 */
const flyToMashhad = () => {
  map?.flyTo({
    center: MASHHAD_CENTER,
    zoom: DEFAULT_ZOOM,
  });
};
</script>

<template>
  <div class="container mx-auto px-4 py-6">
    <h1 class="mb-4 text-xl font-bold text-dark-main">تست نقشه وکتوری</h1>

    <div class="mb-4 flex flex-wrap items-center gap-3 text-sm">
      <UButton
        color="primary"
        icon="i-lucide-locate-fixed"
        @click="flyToMashhad"
      >
        مرکز مشهد
      </UButton>

      <UBadge color="neutral" variant="soft">
        زوم فعلی:
        {{ currentZoom }}
      </UBadge>

      <UBadge
        :color="
          vectorStatus === 'error'
            ? 'error'
            : vectorStatus === 'loaded'
              ? 'success'
              : vectorStatus === 'empty'
                ? 'warning'
                : 'neutral'
        "
        variant="soft"
      >
        وضعیت Vector Tile:
        {{ statusLabels[vectorStatus] }}
      </UBadge>

      <UBadge v-if="clickedLatLng" color="secondary" variant="soft" dir="ltr">
        {{ clickedLatLng.lat }},
        {{ clickedLatLng.lng }}
      </UBadge>

      <span v-else class="text-muted">
        برای دیدن مختصات روی نقشه کلیک کنید
      </span>
    </div>

    <div
      ref="mapEl"
      dir="ltr"
      class="z-0 h-[70vh] w-full overflow-hidden rounded-xl border border-default"
    />
  </div>
</template>
