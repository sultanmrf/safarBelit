<template>
  <div
    class="video-container-wrapper relative w-full overflow-hidden rounded-xl shadow-lg"
  >
    <video
      ref="videoElement"
      class="video-player-element h-full w-full object-cover transition-opacity duration-500"
      muted
      controls
      playsinline
      preload="metadata"
      :poster="videoPoster"
    >
      <source :src="videoSource" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  </div>
</template>

<script setup lang="ts">
interface Props {
  videoSource?: string;
  videoPoster?: string;
}

defineProps<Props>();
</script>
