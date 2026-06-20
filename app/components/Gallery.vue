<script setup>
import { onMounted, onUnmounted } from "vue";
import lightGallery from "lightgallery";
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";

import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-thumbnail.css";
import "lightgallery/css/lg-zoom.css";

const props = defineProps({
  images: { type: Array, required: true },
});

let lgInstance;
const galleryRef = ref(null);

onMounted(() => {
  lgInstance = lightGallery(galleryRef.value, {
    plugins: [lgThumbnail, lgZoom],
    speed: 400,
    selector: "a",
  });
});

onUnmounted(() => {
  lgInstance?.destroy();
});
</script>

<template>
  <div ref="galleryRef" class="grid grid-cols-3 gap-2">
    <a v-for="(img, i) in images" :key="i" :href="img.thumbnail" :data-src="img.thumbnail">
      <img
        :src="img.thumbnail"
        :alt="img.alt"
        loading="lazy"
        class="w-full h-auto"
      />
    </a>
  </div>
</template>
