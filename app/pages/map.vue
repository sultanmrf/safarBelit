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
  hospital: {
    path: "/map-icons/poi/hospital.svg",
    className: "hospital",
    subclasses: ["hospital", "clinic"],
  },

  pharmacy: {
    path: "/map-icons/poi/pharmacy.svg",
    className: "pharmacy",
    subclasses: ["pharmacy"],
  },

  bus: {
    path: "/map-icons/poi/bus.svg",
    className: "bus",
    subclasses: ["bus_stop", "bus_station"],
  },

  railway: {
    path: "/map-icons/poi/railway.svg",
    className: "railway",
    subclasses: ["station"],
  },

  hotel: {
    path: "/map-icons/poi/hotel.svg",
    className: "hotel",
    subclasses: ["hotel", "hostel", "motel", "guest_house"],
  },

  restaurant: {
    path: "/map-icons/poi/restaurant.svg",
    className: "restaurant",
    subclasses: ["restaurant", "cafe", "fast_food"],
  },

  shopping: {
    path: "/map-icons/poi/shopping.svg",
    className: "shopping",
    subclasses: ["mall", "supermarket"],
  },

  school: {
    path: "/map-icons/poi/school.svg",
    className: "school",
    subclasses: ["school", "college", "university"],
  },

  bank: {
    path: "/map-icons/poi/bank.svg",
    className: "bank",
    subclasses: ["bank"],
  },

  fuel: {
    path: "/map-icons/poi/fuel.svg",
    className: "fuel",
    subclasses: ["fuel"],
  },

  police: {
    path: "/map-icons/poi/police.svg",
    className: "police",
    subclasses: ["police"],
  },

  "fire-station": {
    path: "/map-icons/poi/fire-station.svg",
    className: "fire-station",
    subclasses: ["fire_station"],
  },

  worship: {
    path: "/map-icons/poi/worship.svg",
    className: "worship",
    subclasses: ["place_of_worship"],
  },

  park: {
    path: "/map-icons/poi/park.svg",
    className: "park",
    subclasses: ["park", "garden"],
  },

  attraction: {
    path: "/map-icons/poi/attraction.svg",
    className: "attraction",
    subclasses: ["attraction", "viewpoint"],
  },
} as const;

/**
 * Load POI SVG icons into MapLibre.
 *
 * Icons are registered after the map is created because MapLibre
 * needs a map instance before addImage() can be used.
 */
async function loadPoiIcons(map: MaplibreMap): Promise<void> {
  for (const [iconId, definition] of Object.entries(POI_ICON_DEFINITIONS)) {
    if (map.hasImage(iconId)) {
      continue;
    }

    try {
      const response = await fetch(definition.path);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${definition.path}`);
      }

      const svgText = await response.text();

      const svgBlob = new Blob([svgText], {
        type: "image/svg+xml",
      });

      const svgUrl = URL.createObjectURL(svgBlob);

      try {
        const image = await new Promise<HTMLImageElement>((resolve, reject) => {
          const img = new Image();

          img.onload = () => resolve(img);

          img.onerror = () => {
            reject(
              new Error(`SVG image could not be decoded: ${definition.path}`),
            );
          };

          img.src = svgUrl;
        });

        map.addImage(iconId, image, {
          pixelRatio: 2,
        });
      } finally {
        URL.revokeObjectURL(svgUrl);
      }
    } catch (error) {
      console.error(`POI icon could not be loaded: ${definition.path}`, error);
    }
  }
}

const poiIconImage: ExpressionSpecification = [
  "match",
  ["concat", ["get", "class"], ":", ["get", "subclass"]],

  "hospital:hospital",
  "hospital",

  "hospital:clinic",
  "hospital",

  "amenity:pharmacy",
  "pharmacy",

  "bus:bus_stop",
  "bus",

  "bus:bus_station",
  "bus",

  "railway:station",
  "railway",

  "lodging:hotel",
  "hotel",

  "lodging:hostel",
  "hotel",

  "lodging:motel",
  "hotel",

  "lodging:guest_house",
  "hotel",

  "amenity:restaurant",
  "restaurant",

  "cafe:cafe",
  "restaurant",

  "fast_food:fast_food",
  "restaurant",

  "shop:mall",
  "shopping",

  "grocery:supermarket",
  "shopping",

  "school:school",
  "school",

  "college:college",
  "school",

  "college:university",
  "school",

  "amenity:bank",
  "bank",

  "amenity:fuel",
  "fuel",

  "amenity:police",
  "police",

  "amenity:fire_station",
  "fire-station",

  "amenity:place_of_worship",
  "worship",

  "park:park",
  "park",

  "leisure:garden",
  "park",

  "attraction:attraction",
  "attraction",

  "attraction:viewpoint",
  "attraction",

  "tourism:museum",
  "attraction",

  "historic:monument",
  "attraction",

  "",
];

/**

 * Vector Map Style

 */

const poiLayer: any = {
  id: "poi",
  type: "symbol",
  source: VECTOR_SOURCE_ID,
  "source-layer": "poi",

  minzoom: 13,
  filter: [
    "match",
    ["concat", ["get", "class"], ":", ["get", "subclass"]],
    [
      "hospital:hospital",
      "hospital:clinic",
      "amenity:pharmacy",

      "bus:bus_stop",
      "bus:bus_station",

      "railway:station",

      "lodging:hotel",
      "lodging:hostel",
      "lodging:motel",
      "lodging:guest_house",

      "amenity:restaurant",
      "cafe:cafe",
      "fast_food:fast_food",

      "shop:mall",
      "grocery:supermarket",

      "school:school",
      "college:college",
      "college:university",

      "amenity:bank",
      "amenity:fuel",
      "amenity:police",
      "amenity:fire_station",
      "amenity:place_of_worship",

      "park:park",
      "leisure:garden",

      "attraction:attraction",
      "attraction:viewpoint",
      "tourism:museum",
      "historic:monument",
    ],
    true,
    false,
  ],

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
};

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
    // =========================================================
    // Background
    // =========================================================

    {
      id: "background",

      type: "background",

      paint: {
        "background-color": "#ffffff",
      },
    },

    // =========================================================
    // Landcover - Grass
    // =========================================================

    {
      id: "landcover-grass",
      type: "fill",
      source: VECTOR_SOURCE_ID,
      "source-layer": "landcover",
      minzoom: 8,

      filter: ["match", ["get", "class"], ["grass"], true, false],

      paint: {
        "fill-color": [
          "interpolate",
          ["linear"],
          ["zoom"],

          8,
          "#c8dfae",
          12,
          "#b8d69b",
          16,
          "#a5cc87",
        ],

        "fill-opacity": [
          "interpolate",
          ["linear"],
          ["zoom"],

          8,
          0.6,
          12,
          0.68,
          16,
          0.76,
        ],
      },
    },

    // =========================================================
    // Landcover - Wood
    // =========================================================

    {
      id: "landcover-wood",

      type: "fill",

      source: VECTOR_SOURCE_ID,

      "source-layer": "landcover",

      minzoom: 8,

      filter: ["match", ["get", "class"], ["wood"], true, false],

      paint: {
        "fill-color": [
          "interpolate",
          ["linear"],
          ["zoom"],

          8,
          "#dfead9",

          12,
          "#d3e4cb",

          16,
          "#c8ddbf",
        ],

        "fill-opacity": [
          "interpolate",
          ["linear"],
          ["zoom"],

          8,
          0.68,

          12,
          0.76,

          16,
          0.84,
        ],
      },
    },

    // =========================================================
    // Landcover - Farmland
    // Very subtle so the map does not become too green.
    // =========================================================

    {
      id: "landcover-farmland",

      type: "fill",

      source: VECTOR_SOURCE_ID,

      "source-layer": "landcover",

      minzoom: 9,

      filter: ["match", ["get", "class"], ["farmland"], true, false],

      paint: {
        "fill-color": "#edf0df",

        "fill-opacity": [
          "interpolate",
          ["linear"],
          ["zoom"],

          9,
          0.2,

          12,
          0.28,

          16,
          0.36,
        ],
      },
    },

    // =========================================================
    // Landcover - Wetland
    // =========================================================

    {
      id: "landcover-wetland",

      type: "fill",

      source: VECTOR_SOURCE_ID,

      "source-layer": "landcover",

      minzoom: 9,

      filter: ["match", ["get", "class"], ["wetland"], true, false],

      paint: {
        "fill-color": "#dceee8",

        "fill-opacity": [
          "interpolate",
          ["linear"],
          ["zoom"],

          9,
          0.35,

          13,
          0.45,

          16,
          0.55,
        ],
      },
    },

    // =========================================================
    // Landcover - Sand
    // =========================================================

    {
      id: "landcover-sand",

      type: "fill",

      source: VECTOR_SOURCE_ID,

      "source-layer": "landcover",

      minzoom: 9,

      filter: ["match", ["get", "class"], ["sand"], true, false],

      paint: {
        "fill-color": "#f1e7c8",

        "fill-opacity": [
          "interpolate",
          ["linear"],
          ["zoom"],

          9,
          0.35,

          13,
          0.45,

          16,
          0.55,
        ],
      },
    },

    // =========================================================
    // Water
    // =========================================================

    {
      id: "water",

      type: "fill",

      source: VECTOR_SOURCE_ID,

      "source-layer": "water",

      minzoom: 6,

      paint: {
        "fill-color": [
          "interpolate",
          ["linear"],
          ["zoom"],

          6,
          "#dbeef7",

          10,
          "#d5ebf6",

          16,
          "#c9e6f3",
        ],

        "fill-opacity": 0.96,
      },
    },

    // =========================================================
    // Landuse
    // =========================================================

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

          // Residential
          "residential",
          "#f5f2eb",

          // Commercial
          "commercial",
          "#f3eee5",

          // Industrial
          "industrial",
          "#ebe7e0",

          // School
          "school",
          "#eee9d8",

          // College / University
          "college",
          "#eee9d8",

          "university",
          "#eee9d8",

          // Hospital
          "hospital",
          "#f0e4e4",

          // Railway
          "railway",
          "#e9e9e7",

          // Military
          "military",
          "#e8ebe3",

          // Cemetery
          "cemetery",
          "#e2eadf",

          // Sports
          "pitch",
          "#dfeedd",

          "playground",
          "#e4f0df",

          "stadium",
          "#dcebd9",

          // Theme park
          "theme_park",
          "#e3efdc",

          // Bus station
          "bus_station",
          "#e8e8e5",

          // Default
          "#f5f2eb",
        ],

        "fill-opacity": [
          "interpolate",
          ["linear"],
          ["zoom"],

          9,
          0.25,

          12,
          0.38,

          16,
          0.52,
        ],
      },
    },

    // =========================================================
    // Park
    // =========================================================

    {
      id: "park",
      type: "fill",
      source: VECTOR_SOURCE_ID,
      "source-layer": "park",
      minzoom: 9,

      paint: {
        "fill-color": [
          "interpolate",
          ["linear"],
          ["zoom"],

          9,
          "#b9d99b",
          12,
          "#a8cf88",
          16,
          "#92c477",
        ],

        "fill-opacity": [
          "interpolate",
          ["linear"],
          ["zoom"],

          9,
          0.65,
          12,
          0.72,
          16,
          0.8,
        ],
      },
    },
    // =========================================================
    // Waterway
    // =========================================================

    {
      id: "waterway",

      type: "line",

      source: VECTOR_SOURCE_ID,

      "source-layer": "waterway",

      minzoom: 9,

      layout: {
        "line-cap": "round",

        "line-join": "round",
      },

      paint: {
        "line-color": [
          "interpolate",
          ["linear"],
          ["zoom"],

          9,
          "#b9ddeb",

          12,
          "#a9d5e7",

          16,
          "#92cce2",
        ],

        "line-width": [
          "interpolate",
          ["linear"],
          ["zoom"],

          9,
          0.7,

          11,
          1.2,

          13,
          2,

          15,
          3,

          16,
          4,
        ],

        "line-opacity": [
          "interpolate",
          ["linear"],
          ["zoom"],

          9,
          0.65,

          12,
          0.8,

          16,
          0.95,
        ],
      },
    },

    // =========================================================
    // Buildings
    // =========================================================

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
          "#f3f2ee",
          14,
          "#eeece7",
          16,
          "#e7e5df",
        ],

        "fill-opacity": [
          "interpolate",
          ["linear"],
          ["zoom"],

          13,
          0.22,
          14,
          0.32,
          15,
          0.42,
          16,
          0.52,
        ],

        "fill-outline-color": [
          "interpolate",
          ["linear"],
          ["zoom"],

          13,
          "#e7e5df",
          14,
          "#dedcd6",
          16,
          "#d2d0c9",
        ],
      },
    },

    // =========================================================
    // Aeroway
    // =========================================================

    {
      id: "aeroway",

      type: "line",

      source: VECTOR_SOURCE_ID,

      "source-layer": "aeroway",

      minzoom: 9,

      layout: {
        "line-cap": "round",

        "line-join": "round",
      },

      paint: {
        "line-color": "#a3a3a3",

        "line-width": [
          "interpolate",
          ["linear"],
          ["zoom"],

          9,
          0.8,

          13,
          1.2,

          16,
          1.8,
        ],

        "line-opacity": 0.75,
      },
    },

    // =========================================================
    // Boundary
    // =========================================================

    {
      id: "boundary",

      type: "line",

      source: VECTOR_SOURCE_ID,

      "source-layer": "boundary",

      minzoom: 5,

      paint: {
        "line-color": [
          "interpolate",
          ["linear"],
          ["zoom"],

          5,
          "#b6b9bd",

          10,
          "#a6a9ad",

          16,
          "#96999e",
        ],

        "line-width": [
          "interpolate",
          ["linear"],
          ["zoom"],

          5,
          0.8,

          8,
          1,

          11,
          1.3,

          14,
          1.8,

          16,
          2.2,
        ],

        "line-opacity": [
          "interpolate",
          ["linear"],
          ["zoom"],

          5,
          0.45,

          10,
          0.6,

          16,
          0.75,
        ],

        "line-dasharray": [3, 2],
      },
    },

    // =========================================================
    // Road casing
    // =========================================================

    {
      id: "transportation-casing",
      type: "line",
      source: VECTOR_SOURCE_ID,
      "source-layer": "transportation",

      minzoom: 5,

      layout: {
        "line-cap": "round",
        "line-join": "round",
      },

      paint: {
        "line-color": [
          "match",
          ["get", "class"],

          "motorway",
          "#c4c4c0",
          "trunk",
          "#c7c7c3",
          "primary",
          "#ccccca",
          "secondary",
          "#d0d0cc",
          "tertiary",
          "#d5d5d1",
          "minor",
          "#ddddda",
          "service",
          "#e2e2de",

          "#d5d5d1",
        ],

        "line-width": [
          "interpolate",
          ["linear"],
          ["zoom"],

          5,
          [
            "match",
            ["get", "class"],
            "motorway",
            4.5,
            "trunk",
            4,
            "primary",
            3.6,
            "secondary",
            3.1,
            "tertiary",
            2.6,
            "minor",
            1.9,
            "service",
            1.5,
            1.5,
          ],

          10,
          [
            "match",
            ["get", "class"],
            "motorway",
            7,
            "trunk",
            6,
            "primary",
            5.5,
            "secondary",
            4.6,
            "tertiary",
            3.7,
            "minor",
            2.4,
            "service",
            1.8,
            1.8,
          ],

          14,
          [
            "match",
            ["get", "class"],
            "motorway",
            10,
            "trunk",
            9,
            "primary",
            7.5,
            "secondary",
            6,
            "tertiary",
            4.5,
            "minor",
            3,
            "service",
            2.2,
            2.2,
          ],

          16,
          [
            "match",
            ["get", "class"],
            "motorway",
            12,
            "trunk",
            10.5,
            "primary",
            8.5,
            "secondary",
            6.8,
            "tertiary",
            5,
            "minor",
            3.5,
            "service",
            2.5,
            2.5,
          ],
        ],

        "line-opacity": [
          "interpolate",
          ["linear"],
          ["zoom"],
          5,
          0.65,
          10,
          0.78,
          14,
          0.9,
          16,
          0.95,
        ],
      },
    },

    // =========================================================
    // Roads
    // =========================================================

    {
      id: "transportation",
      type: "line",
      source: VECTOR_SOURCE_ID,
      "source-layer": "transportation",

      minzoom: 5,

      layout: {
        "line-cap": "round",
        "line-join": "round",
      },

      paint: {
        "line-color": [
          "match",
          ["get", "class"],

          "motorway",
          "#fff7d9",
          "trunk",
          "#fff8df",
          "primary",
          "#fffdf5",

          "secondary",
          "#ffffff",
          "tertiary",
          "#ffffff",

          "minor",
          "#fbfbfa",
          "service",
          "#f5f5f3",

          "#ffffff",
        ],

        "line-width": [
          "interpolate",
          ["linear"],
          ["zoom"],

          5,
          [
            "match",
            ["get", "class"],
            "motorway",
            3,
            "trunk",
            2.7,
            "primary",
            2.3,
            "secondary",
            1.8,
            "tertiary",
            1.3,
            "minor",
            0.75,
            "service",
            0.5,
            0.8,
          ],

          10,
          [
            "match",
            ["get", "class"],
            "motorway",
            5.2,
            "trunk",
            4.6,
            "primary",
            4,
            "secondary",
            3.1,
            "tertiary",
            2.2,
            "minor",
            1.4,
            "service",
            0.9,
            1,
          ],

          14,
          [
            "match",
            ["get", "class"],
            "motorway",
            7.5,
            "trunk",
            6.8,
            "primary",
            5.8,
            "secondary",
            4.5,
            "tertiary",
            3.2,
            "minor",
            1.9,
            "service",
            1.3,
            1.2,
          ],

          16,
          [
            "match",
            ["get", "class"],
            "motorway",
            9,
            "trunk",
            8,
            "primary",
            6.8,
            "secondary",
            5.2,
            "tertiary",
            3.8,
            "minor",
            2.3,
            "service",
            1.6,
            1.4,
          ],
        ],

        "line-opacity": [
          "interpolate",
          ["linear"],
          ["zoom"],

          5,
          0.82,
          10,
          0.92,
          14,
          1,
        ],
      },
    },

    // =========================================================
    // Street Names
    // =========================================================

    {
      id: "transportation-name",

      type: "symbol",

      source: VECTOR_SOURCE_ID,

      "source-layer": "transportation_name",

      minzoom: 10,

      layout: {
        "text-field": ["coalesce", ["get", "name:latin"], ["get", "name"], ""],

        "symbol-placement": "line",

        "text-size": [
          "interpolate",
          ["linear"],
          ["zoom"],

          10,
          8,

          12,
          9,

          14,
          10,

          16,
          12,
        ],

        "text-padding": 3,

        "text-max-angle": 30,

        "text-allow-overlap": false,

        "text-ignore-placement": false,

        "symbol-spacing": [
          "interpolate",
          ["linear"],
          ["zoom"],

          10,
          300,

          13,
          250,

          16,
          180,
        ],
      },

      paint: {
        "text-color": "#4b5563",

        "text-halo-color": "#ffffff",

        "text-halo-width": 1.5,

        "text-halo-blur": 0.2,
      },
    },

    // =========================================================
    // Water Names
    // =========================================================

    {
      id: "water-name",

      type: "symbol",

      source: VECTOR_SOURCE_ID,

      "source-layer": "water_name",

      minzoom: 10,

      layout: {
        "text-field": ["coalesce", ["get", "name:latin"], ["get", "name"], ""],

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

    // =========================================================
    // Mountain Peaks
    // =========================================================

    {
      id: "mountain-peak",

      type: "symbol",

      source: VECTOR_SOURCE_ID,

      "source-layer": "mountain_peak",

      minzoom: 10,

      layout: {
        "text-field": ["coalesce", ["get", "name:latin"], ["get", "name"], ""],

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

        "text-halo-blur": 0.3,
      },
    },

    // =========================================================
    // Places / Cities / Neighborhoods
    // =========================================================

    {
      id: "place-city",
      type: "symbol",
      source: VECTOR_SOURCE_ID,
      "source-layer": "place",

      minzoom: 5,

      filter: ["match", ["get", "class"], ["city", "town"], true, false],

      layout: {
        "text-field": ["coalesce", ["get", "name:latin"], ["get", "name"], ""],

        "text-size": [
          "interpolate",
          ["linear"],
          ["zoom"],
          5,
          9,
          7,
          10,
          9,
          11,
          11,
          12,
          13,
          13,
          16,
          15,
        ],

        "text-font": ["Open Sans Regular"],

        "text-anchor": "center",
        "text-padding": 6,

        "text-allow-overlap": false,
        "text-ignore-placement": false,
      },

      paint: {
        "text-color": [
          "match",
          ["get", "class"],
          "city",
          "#111827",
          "town",
          "#374151",
          "#374151",
        ],

        "text-halo-color": "#ffffff",
        "text-halo-width": 2,
        "text-halo-blur": 0.2,
      },
    },

    {
      id: "place-suburb",
      type: "symbol",
      source: VECTOR_SOURCE_ID,
      "source-layer": "place",

      minzoom: 11,

      filter: [
        "match",
        ["get", "class"],
        ["suburb", "neighbourhood", "quarter"],
        true,
        false,
      ],

      layout: {
        "text-field": ["coalesce", ["get", "name:latin"], ["get", "name"], ""],

        "text-size": [
          "interpolate",
          ["linear"],
          ["zoom"],
          11,
          9,
          13,
          10,
          15,
          11,
          16,
          12,
        ],

        "text-font": ["Open Sans Regular"],

        "text-anchor": "center",
        "text-padding": 5,

        "text-allow-overlap": false,
        "text-ignore-placement": false,
      },

      paint: {
        "text-color": "#59616d",

        "text-halo-color": "#ffffff",
        "text-halo-width": 1.7,
        "text-halo-blur": 0.2,
      },
    },

    {
      id: "place-village",
      type: "symbol",
      source: VECTOR_SOURCE_ID,
      "source-layer": "place",

      minzoom: 9,

      filter: [
        "match",
        ["get", "class"],
        ["village", "hamlet", "locality"],
        true,
        false,
      ],

      layout: {
        "text-field": ["coalesce", ["get", "name:latin"], ["get", "name"], ""],

        "text-size": [
          "interpolate",
          ["linear"],
          ["zoom"],
          9,
          8,
          11,
          9,
          13,
          10,
          16,
          11,
        ],

        "text-font": ["Open Sans Regular"],

        "text-anchor": "center",
        "text-padding": 4,

        "text-allow-overlap": false,
        "text-ignore-placement": false,
      },

      paint: {
        "text-color": "#606872",

        "text-halo-color": "#ffffff",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.2,
      },
    },

    // =========================================================
    // Airport Labels
    // =========================================================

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

          "",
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

  setWorkerUrl("/maplibre-gl-worker.mjs"); /**

   * Vector tile URL

   *

   * /maps/iran/{z}/{x}/{y}

   *

   * تبدیل می‌شود به:

   *

   * https://safarbelit.ir/maps/iran/{z}/{x}/{y}

   */

  const tileUrl = `${window.location.origin}${VECTOR_TILE_URL}`;

  const style = buildVectorStyle(tileUrl); /**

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

  await new Promise<void>((resolve) => {
    map!.once("load", () => resolve());
  });

  const water = map.querySourceFeatures("iran", {
    sourceLayer: "water",
  });

  const waterway = map.querySourceFeatures("iran", {
    sourceLayer: "waterway",
  });

  const landcover = map.querySourceFeatures("iran", {
    sourceLayer: "landcover",
  });

  console.log("WATER:", water.length);
  console.log("WATERWAY:", waterway.length);
  console.log("LANDCOVER:", [
    ...new Set(landcover.map((f) => f.properties?.class).filter(Boolean)),
  ]);

  await loadPoiIcons(map);

  // بعد از ثبت SVG ها، لایه POI را به نقشه اضافه می‌کنیم
  if (!map.getLayer("poi")) {
    map.addLayer(poiLayer, "aerodrome-label");
  }

  /**
   * Navigation
   */

  map.addControl(
    new NavigationControl({
      showCompass: false,
    }),

    "top-left",
  ); /**

   * Vector Tile loading

   */

  map.on("sourcedataloading", (event) => {
    if (event.sourceId !== VECTOR_SOURCE_ID) {
      return;
    }

    vectorStatus.value = "loading";
  }); /**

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
  }); /**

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

          .map((feature) => {
            const properties = feature.properties;

            return `${properties?.class} → ${properties?.subclass ?? "-"}`;
          })

          .filter(Boolean),
      ),
    ];

    console.log("POI CLASS / SUBCLASS:", poiDetails);
  }); /**

   * Marker color

   */

  const markerColor = getComputedStyle(document.documentElement)
    .getPropertyValue("--primary-color")

    .trim(); /**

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

  یعنی: map.on("zoomend", () => {
    if (!map) {
      return;
    }

    currentZoom.value = Number(map.getZoom().toFixed(1));
  }); /**

   * Click

   */

  map.on("click", (event) => {
    clickedLatLng.value = {
      lat: event.lngLat.lat.toFixed(6),

      lng: event.lngLat.lng.toFixed(6),
    };

    const features = map!.queryRenderedFeatures(event.point);

    console.log("MAP FEATURES:", features);

    features.forEach((feature) => {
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
