<template>
  <div class="relative w-full" dir="rtl">
    <!-- Hero Image + Overlay Actions -->
    <div class="relative h-64 w-full overflow-hidden">
      <NuxtImg
        :src="hotel.thumbnail"
        :alt="hotel.title"
        class="w-full h-full object-cover"
        loading="eager"
      />

      <!-- Gradient overlay bottom -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

      <!-- Top Actions -->
      <div class="absolute top-4 right-4 left-4 flex items-center justify-between">
        <!-- Back Button -->
        <button
          type="button"
          class="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
          @click="router.back()"
        >
          <UIcon name="i-heroicons-arrow-right" class="w-5 h-5 text-white" />
        </button>

        <!-- Share + Bookmark -->
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
            @click="onShare"
          >
            <UIcon name="i-heroicons-share" class="w-5 h-5 text-white" />
          </button>
          <button
            type="button"
            class="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
            @click="onBookmark"
          >
            <UIcon
              :name="isBookmarked ? 'i-heroicons-bookmark-solid' : 'i-heroicons-bookmark'"
              class="w-5 h-5 text-white"
            />
          </button>
        </div>
      </div>

      <!-- Bottom Info Overlay -->
      <div class="absolute bottom-4 right-4 left-4 flex items-end justify-between">
        <!-- Stars -->
        <div class="flex items-center gap-1">
          <UIcon
            v-for="i in hotel.stars"
            :key="i"
            name="i-heroicons-star-solid"
            class="w-3.5 h-3.5 text-yellow-400"
          />
        </div>

        <!-- Gallery Count -->
        <button
          type="button"
          class="flex items-center gap-1.5 bg-black/40 backdrop-blur-sm rounded-full px-3 py-1.5"
          @click="isGalleryOpen = true"
        >
          <UIcon name="i-heroicons-photo" class="w-4 h-4 text-white" />
          <span class="text-xs text-white font-medium">{{ hotel.gallery.length }} عکس</span>
        </button>
      </div>
    </div>

    <!-- Horizontal Thumbnail Strip -->
    <div class="bg-white px-4 py-3">
      <div class="flex gap-2 overflow-x-auto scrollbar-hide">
        <!-- Main thumbnail -->
        <button
          type="button"
          class="flex-shrink-0 w-20 h-16 rounded-xl overflow-hidden ring-2 ring-primary"
          @click="selectImage(hotel.thumbnail, 0)"
        >
          <NuxtImg
            :src="hotel.thumbnail"
            :alt="hotel.title"
            class="w-full h-full object-cover"
          />
        </button>

        <!-- Gallery thumbnails -->
        <button
          v-for="(img, index) in hotel.gallery"
          :key="index"
          type="button"
          class="flex-shrink-0 w-20 h-16 rounded-xl overflow-hidden ring-2 transition-all"
          :class="selectedIndex === index + 1 ? 'ring-primary' : 'ring-transparent'"
          @click="selectImage(img, index + 1)"
        >
          <NuxtImg
            :src="img"
            :alt="`${hotel.title} - تصویر ${index + 1}`"
            class="w-full h-full object-cover"
          />
        </button>

        <!-- Last item: show all -->
        <button
          v-if="hotel.gallery.length > 4"
          type="button"
          class="flex-shrink-0 w-20 h-16 rounded-xl overflow-hidden relative"
          @click="isGalleryOpen = true"
        >
          <NuxtImg
            :src="hotel.gallery[4]"
            alt="بیشتر"
            class="w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span class="text-white text-xs font-bold">+{{ hotel.gallery.length - 4 }}</span>
          </div>
        </button>
      </div>
    </div>

    <!-- Full Gallery Modal -->
    <UModal v-model:open="isGalleryOpen" fullscreen>
      <template #content>
        <div class="relative h-full bg-black flex flex-col" dir="rtl">
          <!-- Modal Header -->
          <div class="flex items-center justify-between px-4 pt-4 pb-2">
            <button
              type="button"
              class="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center"
              @click="isGalleryOpen = false"
            >
              <UIcon name="i-heroicons-x-mark" class="w-5 h-5 text-white" />
            </button>
            <span class="text-sm text-white">
              {{ currentModalIndex + 1 }} / {{ allImages.length }}
            </span>
          </div>

          <!-- Modal Image -->
          <div class="flex-1 flex items-center justify-center px-4">
            <NuxtImg
              :src="allImages[currentModalIndex]"
              :alt="hotel.title"
              class="max-h-full w-full object-contain rounded-xl"
            />
          </div>

          <!-- Modal Thumbnails -->
          <div class="flex gap-2 px-4 pb-6 pt-3 overflow-x-auto scrollbar-hide">
            <button
              v-for="(img, i) in allImages"
              :key="i"
              type="button"
              class="flex-shrink-0 w-14 h-12 rounded-lg overflow-hidden ring-2 transition-all"
              :class="currentModalIndex === i ? 'ring-white' : 'ring-transparent opacity-60'"
              @click="currentModalIndex = i"
            >
              <NuxtImg :src="img" :alt="`تصویر ${i + 1}`" class="w-full h-full object-cover" />
            </button>
          </div>
        </div>
      </template>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import type { Hotel } from '~~/types/hotel'

const props = defineProps<{
  hotel: Hotel
}>()

const router = useRouter()

// Bookmark state
const isBookmarked = ref(false)
function onBookmark() {
  isBookmarked.value = !isBookmarked.value
}

// Share
async function onShare() {
  if (navigator.share) {
    await navigator.share({
      title: props.hotel.title,
      url: window.location.href,
    })
  }
}

// Thumbnail selection
const selectedIndex = ref(0)
function selectImage(src: string, index: number) {
  selectedIndex.value = index
  currentModalIndex.value = index
}

// Gallery Modal
const isGalleryOpen = ref(false)
const currentModalIndex = ref(0)

const allImages = computed(() => [props.hotel.thumbnail, ...props.hotel.gallery])
</script>
