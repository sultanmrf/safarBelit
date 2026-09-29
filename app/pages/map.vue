<script setup lang="ts">
import type { Map as LeafletMap, GridLayer, LatLngTuple } from "leaflet";

import type { MapHotelMarker, VectorTileStatus } from "~/types/map";

import "leaflet/dist/leaflet.css";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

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

const FALLBACK_RASTER_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";

const MASHHAD_CENTER: LatLngTuple = [36.297, 59.606];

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

let map: LeafletMap | null = null;

onMounted(async () => {
  const L = (await import("leaflet")).default;

  // leaflet.vectorgrid به L سراسری وابسته است
  (window as unknown as { L: typeof L }).L = L;

  await import("leaflet.vectorgrid");

  if (!mapEl.value) return;

  map = L.map(mapEl.value, {
    center: MASHHAD_CENTER,
    zoom: DEFAULT_ZOOM,
    minZoom: 5,
    maxZoom: 14,
    zoomControl: true,
  });

  if (VECTOR_TILE_URL) {
    const vectorLayer: GridLayer = L.vectorGrid.protobuf(VECTOR_TILE_URL, {
      rendererFactory: L.canvas.tile,
      interactive: false,
      maxZoom: 14,
      vectorTileLayerStyles: {
        // =========================
        // ROADS
        // =========================
        transportation: (properties) => {
          const className = properties?.class;

          switch (className) {
            case "trunk":
              return {
                color: "#777777",
                weight: 3,
                opacity: 1,
              };

            case "primary":
              return {
                color: "#888888",
                weight: 2.5,
                opacity: 1,
              };

            case "secondary":
              return {
                color: "#999999",
                weight: 2,
                opacity: 1,
              };

            case "tertiary":
              return {
                color: "#aaaaaa",
                weight: 1.6,
                opacity: 1,
              };

            case "minor":
            case "service":
              return {
                color: "#bbbbbb",
                weight: 1,
                opacity: 1,
              };

            default:
              return {
                color: "#999999",
                weight: 1,
                opacity: 1,
              };
          }
        },

        // =========================
        // WATER
        // =========================
        water: {
          fill: true,
          fillColor: "#d9edf7",
          fillOpacity: 0.9,
          color: "#9ccfe8",
          weight: 1,
          opacity: 1,
        },

        // =========================
        // WATERWAYS
        // =========================
        waterway: {
          color: "#9ccfe8",
          weight: 1.5,
          opacity: 0.9,
        },

        // =========================
        // AIRPORT / AEROWAY
        // =========================
        aeroway: {
          color: "#999999",
          weight: 1,
          opacity: 0.8,
        },

        // =========================
        // HIDE OTHER LAYERS
        // =========================
        place: {
          opacity: 0,
          fillOpacity: 0,
        },

        poi: {
          opacity: 0,
          fillOpacity: 0,
        },

        housenumber: {
          opacity: 0,
          fillOpacity: 0,
        },

        transportation_name: {
          opacity: 0,
          fillOpacity: 0,
        },

        water_name: {
          opacity: 0,
          fillOpacity: 0,
        },

        aerodrome_label: {
          opacity: 0,
          fillOpacity: 0,
        },

        mountain_peak: {
          opacity: 0,
          fillOpacity: 0,
        },

        building: {
          opacity: 0,
          fillOpacity: 0,
        },

        boundary: {
          opacity: 0,
          fillOpacity: 0,
        },

        park: {
          opacity: 0,
          fillOpacity: 0,
        },

        landuse: {
          opacity: 0,
          fillOpacity: 0,
        },

        landcover: {
          opacity: 0,
          fillOpacity: 0,
        },
      },
    });

    vectorLayer.on("loading", () => (vectorStatus.value = "loading"));

    vectorLayer.on("load", () => (vectorStatus.value = "loaded"));

    vectorLayer.on("tileerror", () => (vectorStatus.value = "error"));

    vectorLayer.addTo(map);
  } else {
    L.tileLayer(FALLBACK_RASTER_URL, {
      maxZoom: 14,
      attribution: "&copy; OpenStreetMap",
    }).addTo(map);
  }

  const icon = L.icon({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,

    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });

  hotels.forEach((hotel) => {
    L.marker([hotel.lat, hotel.lng], { icon })
      .bindPopup(
        `
        <div dir="rtl" class="font-bold">
          ${hotel.name}
        </div>

        <div dir="rtl">
          مشهد مقدس
        </div>
        `,
      )
      .addTo(map!);
  });

  map.on("zoomend", () => (currentZoom.value = map!.getZoom()));

  map.on("click", (e) => {
    clickedLatLng.value = {
      lat: e.latlng.lat.toFixed(6),
      lng: e.latlng.lng.toFixed(6),
    };
  });
});

onBeforeUnmount(() => {
  map?.off();
  map?.remove();
  map = null;
});

const flyToMashhad = () => {
  map?.flyTo(MASHHAD_CENTER, DEFAULT_ZOOM);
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
