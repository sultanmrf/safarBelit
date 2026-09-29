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

/**
 * Vector Tiles
 *
 * Browser:
 * /maps/iran/{z}/{x}/{y}.pbf
 *
 * Nginx:
 * /maps/iran/*  ->  http://127.0.0.1:3001/iran/*
 */
const VECTOR_TILE_URL = "/maps/iran/{z}/{x}/{y}";
const VECTOR_SOURCE_ID = "iran";
// تایل‌های OpenMapTiles معمولاً تا زوم 16 تولید می‌شوند؛ زوم‌های بالاتر overzoom می‌شوند
const VECTOR_SOURCE_MAX_ZOOM = 16;

// MapLibre ترتیب [lng, lat] دارد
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
    {
      id: "background",
      type: "background",
      paint: { "background-color": "#ffffff" },
    },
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

const buildRasterStyle = (): StyleSpecification => ({
  version: 8,
  sources: {
    osm: {
      type: "raster",
      tileSize: 256,
      maxzoom: 19,
      attribution: "&copy; OpenStreetMap",
    },
  },
  layers: [{ id: "osm", type: "raster", source: "osm" }],
});

onMounted(async () => {
  const { Map, Marker, Popup, NavigationControl } = await import("maplibre-gl");

  if (!mapEl.value) return;

  // Web Worker مپ‌لیبر آدرس نسبی را resolve نمی‌کند
  const style = buildVectorStyle(`${window.location.origin}${VECTOR_TILE_URL}`);

  map = new Map({
    container: mapEl.value,
    style,
    center: MASHHAD_CENTER,
    zoom: DEFAULT_ZOOM,
    minZoom: 5,
    maxZoom: 19,
  });

  map.addControl(new NavigationControl({ showCompass: false }), "top-left");

  if (VECTOR_TILE_URL) {
    map.on("sourcedataloading", (e) => {
      if (e.sourceId === VECTOR_SOURCE_ID) vectorStatus.value = "loading";
    });

    // مپ‌لیبر تایل 404 را بدون خطا نادیده می‌گیرد؛ وجود داده بعد از idle بررسی می‌شود
    map.on("idle", () => {
      if (vectorStatus.value === "error") return;

      const hasFeatures =
        map!.querySourceFeatures(VECTOR_SOURCE_ID, {
          sourceLayer: "transportation",
        }).length > 0;

      vectorStatus.value = hasFeatures ? "loaded" : "empty";
    });

    map.on("error", (e) => {
      if ((e as { sourceId?: string }).sourceId === VECTOR_SOURCE_ID) {
        vectorStatus.value = "error";
      }
    });
  }

  const markerColor = getComputedStyle(document.documentElement)
    .getPropertyValue("--primary-color")
    .trim();

  hotels.forEach((hotel) => {
    const popup = new Popup({ offset: 25 }).setHTML(
      `
      <div dir="rtl" class="font-bold">
        ${hotel.name}
      </div>

      <div dir="rtl">
        مشهد مقدس
      </div>
      `,
    );

    new Marker({ color: markerColor || undefined })
      .setLngLat([hotel.lng, hotel.lat])
      .setPopup(popup)
      .addTo(map!);
  });

  map.on("zoomend", () => {
    currentZoom.value = Number(map!.getZoom().toFixed(1));
  });

  map.on("click", (e) => {
    clickedLatLng.value = {
      lat: e.lngLat.lat.toFixed(6),
      lng: e.lngLat.lng.toFixed(6),
    };
  });
});

onBeforeUnmount(() => {
  map?.remove();
  map = null;
});

const flyToMashhad = () => {
  map?.flyTo({ center: MASHHAD_CENTER, zoom: DEFAULT_ZOOM });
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
        زوم فعلی: {{ currentZoom }}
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
        {{ clickedLatLng.lat }}, {{ clickedLatLng.lng }}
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
