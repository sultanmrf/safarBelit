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

  "#ffffff",

  "primary",

  "#ffffff",

  "secondary",

  "#ffffff",

  "tertiary",

  "#ffffff",

  "minor",

  "#ffffff",

  "service",

  "#f8f8f8",

  "#ffffff",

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

const POI_ICON_DEFINITIONS = {

  "bus-stop": {

    path: "/map-icons/poi/bus-stop.svg",

    className: "bus",

    subclass: "bus_stop",

  },

  "bus-station": {

    path: "/map-icons/poi/bus-station.svg",

    className: "bus",

    subclass: "bus_station",

  },

  hospital: {

    path: "/map-icons/poi/hospital.svg",

    className: "hospital",

    subclass: "hospital",

  },

  clinic: {

    path: "/map-icons/poi/clinic.svg",

    className: "hospital",

    subclass: "clinic",

  },

  "nursing-home": {

    path: "/map-icons/poi/nursing-home.svg",

    className: "hospital",

    subclass: "nursing_home",

  },

  "railway-station": {

    path: "/map-icons/poi/railway-station.svg",

    className: "railway",

    subclass: "station",

  },

  attraction: {

    path: "/map-icons/poi/attraction.svg",

    className: "attraction",

    subclass: "attraction",

  },

  viewpoint: {

    path: "/map-icons/poi/viewpoint.svg",

    className: "attraction",

    subclass: "viewpoint",

  },

} as const;


/**
 * Load POI SVG icons into MapLibre.
 *
 * Icons are registered after the map is created because MapLibre
 * needs a map instance before addImage() can be used.
 */
async function loadPoiIcons(map: MaplibreMap): Promise<void> {
  for (const [iconId, definition] of Object.entries(
    POI_ICON_DEFINITIONS,
  )) {
    if (map.hasImage(iconId)) {
      continue;
    }

    try {
      const image = await map.loadImage(definition.path);

      map.addImage(iconId, image.data, {
        pixelRatio: 2,
      });
    } catch (error) {
      console.error(
        `POI icon could not be loaded: ${definition.path}`,
        error,
      );
    }
  }
}

const poiIconImage: ExpressionSpecification = [

  "match",

  ["concat", ["get", "class"], ":", ["get", "subclass"]],

  "bus:bus_stop",

  "bus-stop",

  "bus:bus_station",

  "bus-station",

  "hospital:hospital",

  "hospital",

  "hospital:clinic",

  "clinic",

  "hospital:nursing_home",

  "nursing-home",

  "railway:station",

  "railway-station",

  "attraction:attraction",

  "attraction",

  "attraction:viewpoint",

  "viewpoint",

  "",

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

    {

      id: "background",

      type: "background",

      paint: {

        "background-color": "#ffffff",

      },

    },

    {

      id: "landcover",

      type: "fill",

      source: VECTOR_SOURCE_ID,

      "source-layer": "landcover",

      minzoom: 7,

      paint: {

        "fill-color": [

          "match",

          ["get", "class"],

          "wood",

          "#d9ead3",

          "grass",

          "#e3f0dc",

          "wetland",

          "#dceee8",

          "sand",

          "#f1e7c8",

          "farmland",

          "#e8efd5",

          "ice",

          "#eaf5f8",

          "#e3f0dc",

        ],

        "fill-opacity": [

          "interpolate",

          ["linear"],

          ["zoom"],

          7,

          0.25,

          10,

          0.35,

          13,

          0.45,

          16,

          0.55,

        ],

      },

    },

    {

      id: "landuse",

      type: "fill",

      source: VECTOR_SOURCE_ID,

      "source-layer": "landuse",

      minzoom: 9,

      paint: {

        "fill-color": [

          "match",

          ["get", "class"],

          "residential",

          "#f5f2eb",

          "commercial",

          "#f3eee5",

          "industrial",

          "#ebe7e0",

          "school",

          "#eee9d8",

          "hospital",

          "#f0e4e4",

          "park",

          "#e4f0df",

          "#f5f2eb",

        ],

        "fill-opacity": 0.55,

      },

    },

    {

      id: "park",

      type: "fill",

      source: VECTOR_SOURCE_ID,

      "source-layer": "park",

      minzoom: 9,

      paint: {

        "fill-color": "#dcebd7",

        "fill-opacity": [

          "interpolate",

          ["linear"],

          ["zoom"],

          9,

          0.35,

          12,

          0.5,

          16,

          0.7,

        ],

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

     * building

     */

    {

      id: "building",

      type: "fill",

      source: VECTOR_SOURCE_ID,

      "source-layer": "building",

      minzoom: 13,

      paint: {

        "fill-color": [

          "interpolate",

          ["linear"],

          ["zoom"],

          13,

          "#f3f3f1",

          15,

          "#ebebe8",

          16,

          "#e5e5e1",

        ],

        "fill-opacity": [

          "interpolate",

          ["linear"],

          ["zoom"],

          13,

          0.25,

          15,

          0.45,

          16,

          0.6,

        ],

        "fill-outline-color": [

          "interpolate",

          ["linear"],

          ["zoom"],

          13,

          "#e5e5e2",

          15,

          "#d7d7d3",

          16,

          "#ccccca",

        ],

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

     * boundary

     */

    {

      id: "boundary",

      type: "line",

      source: VECTOR_SOURCE_ID,

      "source-layer": "boundary",

      minzoom: 5,

      paint: {

        "line-color": "#9ca3af",

        "line-width": [

          "interpolate",

          ["linear"],

          ["zoom"],

          5,

          1,

          8,

          1.2,

          11,

          1.5,

          14,

          2,

          16,

          2.5,

        ],

        "line-opacity": 0.7,

        "line-dasharray": [3, 2],

      },

    },

    {

      id: "transportation-casing",

      type: "line",

      source: VECTOR_SOURCE_ID,

      "source-layer": "transportation",

      minzoom: 5,

      layout: {

        "line-join": "round",

        "line-cap": "round",

      },

      paint: {

        "line-color": "#d6d6d6",

        "line-width": [

          "interpolate",

          ["linear"],

          ["zoom"],

          5,

          [

            "match",

            ["get", "class"],

            "trunk",

            3.5,

            "primary",

            3,

            "secondary",

            2.5,

            "tertiary",

            2,

            1,

          ],

          10,

          [

            "match",

            ["get", "class"],

            "trunk",

            5.5,

            "primary",

            4.5,

            "secondary",

            3.5,

            "tertiary",

            2.8,

            "minor",

            2,

            "service",

            1.5,

            1.5,

          ],

          14,

          [

            "match",

            ["get", "class"],

            "trunk",

            8,

            "primary",

            6.5,

            "secondary",

            5,

            "tertiary",

            3.5,

            "minor",

            2.5,

            "service",

            2,

            2,

          ],

          16,

          [

            "match",

            ["get", "class"],

            "trunk",

            10,

            "primary",

            8,

            "secondary",

            6,

            "tertiary",

            4,

            "minor",

            3,

            "service",

            2.2,

            2,

          ],

        ],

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

      minzoom: 5,

      layout: {

        "line-join": "round",

        "line-cap": "round",

      },

      paint: {

        "line-color": [

          "match",

          ["get", "class"],

          "trunk",

          "#d1d5db",

          "primary",

          "#d1d5db",

          "secondary",

          "#d1d5db",

          "tertiary",

          "#d1d5db",

          "minor",

          "#e5e7eb",

          "service",

          "#f3f4f6",

          "#d1d5db",

        ],

        "line-width": [

          "interpolate",

          ["linear"],

          ["zoom"],

          // -------------------------

          // Zoom 5

          // -------------------------

          5,

          [

            "match",

            ["get", "class"],

            "trunk",

            2.5,

            "primary",

            2,

            "secondary",

            1.5,

            "tertiary",

            1,

            0.5,

          ],

          // -------------------------

          // Zoom 10

          // -------------------------

          10,

          [

            "match",

            ["get", "class"],

            "trunk",

            4,

            "primary",

            3,

            "secondary",

            2.5,

            "tertiary",

            1.8,

            "minor",

            1.2,

            "service",

            0.8,

            1,

          ],

          // -------------------------

          // Zoom 14

          // -------------------------

          14,

          [

            "match",

            ["get", "class"],

            "trunk",

            6,

            "primary",

            4.5,

            "secondary",

            3.5,

            "tertiary",

            2.5,

            "minor",

            1.7,

            "service",

            1.2,

            1,

          ],

          // -------------------------

          // Zoom 16

          // -------------------------

          16,

          [

            "match",

            ["get", "class"],

            "trunk",

            8,

            "primary",

            6,

            "secondary",

            4.5,

            "tertiary",

            3,

            "minor",

            2,

            "service",

            1.4,

            1,

          ],

        ],

        "line-opacity": [

          "interpolate",

          ["linear"],

          ["zoom"],

          5,

          0.75,

          10,

          0.9,

          14,

          1,

        ],

      },

    },

    /**

     * transportation-name

     */

    {

      id: "transportation-name",

      type: "symbol",

      source: VECTOR_SOURCE_ID,

      "source-layer": "transportation_name",

      minzoom: 10,

      layout: {

        "text-field": ["get", "name:latin"],

        "symbol-placement": "line",

        "text-size": [

          "interpolate",

          ["linear"],

          ["zoom"],

          10,

          9,

          12,

          10,

          14,

          11,

          16,

          13,

        ],

        "text-padding": 3,

        "text-max-angle": 30,

        "text-allow-overlap": false,

        "text-ignore-placement": false,

        "symbol-spacing": 250,

      },

      paint: {

        "text-color": "#4b5563",

        "text-halo-color": "#ffffff",

        "text-halo-width": 1.5,

        "text-halo-blur": 0.2,

      },

    },

    {

      id: "water-name",

      type: "symbol",

      source: VECTOR_SOURCE_ID,

      "source-layer": "water_name",

      minzoom: 10,

      layout: {

        "text-field": ["get", "name:latin"],

        "text-size": [

          "interpolate",

          ["linear"],

          ["zoom"],

          10,

          10,

          12,

          11,

          14,

          12,

          16,

          14,

        ],

        "text-anchor": "center",

        "text-allow-overlap": false,

        "text-ignore-placement": false,

        "text-padding": 4,

      },

      paint: {

        "text-color": "#3b82a8",

        "text-halo-color": "#ffffff",

        "text-halo-width": 1.5,

        "text-halo-blur": 0.2,

      },

    },

    {

      id: "mountain-peak",

      type: "symbol",

      source: VECTOR_SOURCE_ID,

      "source-layer": "mountain_peak",

      minzoom: 10,

      layout: {

        "text-field": ["get", "name:latin"],

        "text-size": [

          "interpolate",

          ["linear"],

          ["zoom"],

          10,

          9,

          12,

          10,

          14,

          12,

          16,

          14,

        ],

        "text-anchor": "top",

        "text-offset": [0, 0.6],

        "text-allow-overlap": false,

        "text-ignore-placement": false,

        "text-padding": 4,

      },

      paint: {

        "text-color": "#57534e",

        "text-halo-color": "#ffffff",

        "text-halo-width": 1.5,

        "text-halo-blur": 0.2,

      },

    },

    {

      id: "place",

      type: "symbol",

      source: VECTOR_SOURCE_ID,

      "source-layer": "place",

      layout: {

        "text-field": ["get", "name:latin"],

        "text-size": [

          "interpolate",

          ["linear"],

          ["zoom"],

          8,

          10,

          10,

          11,

          12,

          12,

          14,

          14,

          16,

          16,

        ],

        "text-font": ["Open Sans Regular"],

        "text-anchor": "center",

        "text-allow-overlap": false,

        "text-ignore-placement": false,

        "text-padding": 4,

      },

      paint: {

        "text-color": [

          "match",

          ["get", "class"],

          "neighbourhood",

          "#6b7280",

          "locality",

          "#6b7280",

          "suburb",

          "#374151",

          "#1f2937",

        ],

        "text-halo-color": "#ffffff",

        "text-halo-width": 2,

        "text-halo-blur": 0.3,

      },

    },

    {

      id: "poi",

      type: "symbol",

      source: VECTOR_SOURCE_ID,

      "source-layer": "poi",

      minzoom: 13,

      layout: {

        "icon-image": poiIconImage,

        "icon-size": [

          "interpolate",

          ["linear"],

          ["zoom"],

          13,

          0.55,

          14,

          0.65,

          15,

          0.75,

          16,

          0.85,

        ],

        "icon-anchor": "center",

        "icon-allow-overlap": false,

        "icon-ignore-placement": false,

        "icon-padding": 4,

        "text-field": ["coalesce", ["get", "name:latin"], ["get", "name"], ""],

        "text-size": [

          "interpolate",

          ["linear"],

          ["zoom"],

          13,

          8,

          14,

          9,

          15,

          10,

          16,

          11,

        ],

        "text-anchor": "top",

        "text-offset": [0, 1.1],

        "text-padding": 4,

        "text-max-width": 10,

        "text-allow-overlap": false,

        "text-ignore-placement": false,

        "symbol-spacing": 180,

      },

      paint: {

        "text-color": "#374151",

        "text-halo-color": "#ffffff",

        "text-halo-width": 1.5,

        "text-halo-blur": 0.2,

        "icon-opacity": [

          "interpolate",

          ["linear"],

          ["zoom"],

          13,

          0.85,

          14,

          0.95,

          15,

          1,

        ],

      },

    },

    {

      id: "aerodrome-label",

      type: "symbol",

      source: VECTOR_SOURCE_ID,

      "source-layer": "aerodrome_label",

      minzoom: 9,

      layout: {

        "text-field": [

          "coalesce",

          ["get", "name:latin"],

          ["get", "name"],

          ["get", "iata"],

        ],

        "text-size": [

          "interpolate",

          ["linear"],

          ["zoom"],

          9,

          10,

          11,

          11,

          13,

          13,

          16,

          15,

        ],

        "text-anchor": "center",

        "text-allow-overlap": false,

        "text-ignore-placement": false,

        "text-padding": 5,

      },

      paint: {

        "text-color": "#374151",

        "text-halo-color": "#ffffff",

        "text-halo-width": 2,

        "text-halo-blur": 0.3,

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

  const { Map, Marker, Popup, NavigationControl, setWorkerUrl } =

    await import("maplibre-gl");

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

  map.on("sourcedataloading", event => {

    if (event.sourceId !== VECTOR_SOURCE_ID) {

      return;

    }

    vectorStatus.value = "loading";

  });

  /**

   * MapLibre error

   */

  map.on("error", event => {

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

    if (!map) return;

    const poiFeatures = map.querySourceFeatures(VECTOR_SOURCE_ID, {

      sourceLayer: "poi",

    });

    const poiDetails = [

      ...new Set(

        poiFeatures

          .map(feature => {

            const properties = feature.properties;

            return `${properties?.class} → ${properties?.subclass ?? "-"}`;

          })

          .filter(Boolean),

      ),

    ];

    console.log("POI CLASS / SUBCLASS:", poiDetails);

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

یعنی:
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

  map.on("click", event => {

    clickedLatLng.value = {

      lat: event.lngLat.lat.toFixed(6),

      lng: event.lngLat.lng.toFixed(6),

    };

    const features = map!.queryRenderedFeatures(event.point);

    console.log("MAP FEATURES:", features);

    features.forEach(feature => {

      console.log(

        "LAYER:",

        feature.layer?.id,

        "SOURCE:",

        feature.sourceLayer,

        "PROPERTIES:",

        feature.properties,

      );

    });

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
