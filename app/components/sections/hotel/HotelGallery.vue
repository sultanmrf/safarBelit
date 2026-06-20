<template>
  <div class="hotel-gallery relative w-full" id="gallery">
    <div class="hotel-gallery__mobile block lg:hidden">
      <div class="hotel-gallery__hero relative h-64 w-full overflow-hidden">
        <NuxtImg
          :src="hotel.thumbnail"
          :alt="hotel.title"
          class="hotel-gallery__image w-full h-full object-cover"
          loading="eager"
        />

        <div
          class="hotel-gallery__overlay absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
        ></div>

        <div
          class="hotel-gallery__actions absolute top-4 right-4 left-4 flex items-center justify-between"
        >
          <button
            type="button"
            class="hotel-gallery__action-btn w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
            @click="router.back()"
          >
            <UIcon name="i-heroicons-arrow-right" class="w-5 h-5 text-white" />
          </button>

          <div class="hotel-gallery__action-group flex items-center gap-2">
            <button
              type="button"
              class="hotel-gallery__action-btn w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
              @click="onShare"
            >
              <UIcon name="i-heroicons-share" class="w-5 h-5 text-white" />
            </button>

            <button
              type="button"
              class="hotel-gallery__action-btn w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
              @click="onBookmark"
            >
              <UIcon
                :name="
                  isBookmarked
                    ? 'i-heroicons-bookmark-solid'
                    : 'i-heroicons-bookmark'
                "
                class="w-5 h-5 text-white"
              />
            </button>
          </div>
        </div>

        <div
          class="hotel-gallery__counter absolute bottom-4 right-4 flex items-end"
        >
          <button
            type="button"
            class="hotel-gallery__counter-btn flex items-center gap-1.5 bg-black/40 backdrop-blur-sm rounded-full px-3 py-1.5"
            @click="isGalleryOpen = true"
          >
            <UIcon name="i-heroicons-photo" class="w-4 h-4 text-white" />
            <span class="text-xs text-white font-medium"
              >{{ hotel.gallery.length }} عکس</span
            >
          </button>
        </div>
      </div>

      <div class="hotel-gallery__thumbs bg-white py-1">
        <div
          class="hotel-gallery__thumb-list flex gap-2 overflow-x-auto scrollbar-hide ps-2 py-1"
        >
          <button
            type="button"
            class="hotel-gallery__thumb flex-shrink-0 w-35 h-20 rounded-xl overflow-hidden"
            @click="selectImage(hotel.thumbnail, 0)"
          >
            <NuxtImg
              :src="hotel.thumbnail"
              :alt="hotel.title"
              class="w-full h-full object-cover"
            />
          </button>

          <button
            v-for="(img, index) in hotel.gallery"
            :key="index"
            type="button"
            class="hotel-gallery__thumb hotel-gallery__thumb--item flex-shrink-0 w-35 h-20 rounded-xl overflow-hidden ring-2 transition-all"
            :class="
              selectedIndex === index + 1
                ? 'hotel-gallery__thumb--active ring-primary'
                : 'ring-transparent'
            "
            @click="selectImage(img, index + 1)"
          >
            <NuxtImg
              :src="img"
              :alt="hotel.title"
              class="w-full h-full object-cover"
            />
          </button>
        </div>
      </div>
    </div>

    <div
      class="hotel-gallery__desktop hidden lg:grid grid-cols-12 gap-3 h-[420px]"
    >
      <div
        class="hotel-gallery__column hotel-gallery__column--right grid grid-rows-2 gap-3 col-span-3 h-[400px]"
      >
        <button
          v-if="allImages[1]"
          type="button"
          class="hotel-gallery__image hotel-gallery__image--small rounded-xl overflow-hidden"
          @click="selectImage(allImages[1], 1)"
        >
          <NuxtImg :src="allImages[1]" class="w-full h-full object-cover" />
        </button>

        <button
          v-if="allImages[2]"
          type="button"
          class="hotel-gallery__image hotel-gallery__image--small rounded-xl overflow-hidden"
          @click="selectImage(allImages[2], 2)"
        >
          <NuxtImg :src="allImages[2]" class="w-full h-full object-cover" />
        </button>
      </div>

      <button
        type="button"
        class="hotel-gallery__image hotel-gallery__image--large rounded-xl overflow-hidden col-span-6 h-[400px]"
        @click="selectImage(allImages[0], 0)"
      >
        <NuxtImg :src="allImages[0]" class="w-full h-full object-cover" />
      </button>

      <div
        class="hotel-gallery__column hotel-gallery__column--left grid grid-rows-2 gap-3 col-span-3 h-[400px]"
      >
        <button
          v-if="allImages[3]"
          type="button"
          class="hotel-gallery__image hotel-gallery__image--small rounded-xl overflow-hidden"
          @click="selectImage(allImages[3], 3)"
        >
          <NuxtImg :src="allImages[3]" class="w-full h-full object-cover" />
        </button>

        <button
          v-if="allImages[4]"
          type="button"
          class="hotel-gallery__image hotel-gallery__image--small relative rounded-xl overflow-hidden"
          @click="isGalleryOpen = true"
        >
          <NuxtImg :src="allImages[4]" class="w-full h-full object-cover" />

          <div
            v-if="hotel.gallery.length > 4"
            class="hotel-gallery__more absolute inset-0 bg-black/50 flex items-center justify-center"
          >
            <span class="text-white text-sm font-bold">
              +{{ hotel.gallery.length - 4 }}
            </span>
          </div>
        </button>
      </div>
    </div>

    <UModal v-model:open="isGalleryOpen" fullscreen>
      <template #content>
        <div
          class="hotel-gallery__modal relative h-full bg-black flex flex-col"
          dir="rtl"
        >
          <div
            class="hotel-gallery__modal-header flex items-center justify-between px-4 pt-4 pb-2"
          >
            <button
              type="button"
              class="hotel-gallery__modal-close w-9 h-9 rounded-full bg-white/10 flex items-center justify-center"
              @click="isGalleryOpen = false"
            >
              <UIcon name="i-heroicons-x-mark" class="w-5 h-5 text-white" />
            </button>

            <span class="text-sm text-white">
              {{ currentModalIndex + 1 }} / {{ allImages.length }}
            </span>
          </div>

          <div
            class="hotel-gallery__modal-image flex-1 flex items-center justify-center px-4"
          >
            <NuxtImg
              :src="allImages[currentModalIndex]"
              class="max-h-full w-full object-contain rounded-xl"
            />
          </div>

          <div
            class="hotel-gallery__modal-thumbs flex gap-2 px-4 pb-6 pt-3 overflow-x-auto scrollbar-hide"
          >
            <button
              v-for="(img, i) in allImages"
              :key="i"
              type="button"
              class="hotel-gallery__modal-thumb flex-shrink-0 w-14 h-12 rounded-lg overflow-hidden ring-2 transition-all"
              :class="
                currentModalIndex === i
                  ? 'ring-white'
                  : 'ring-transparent opacity-60'
              "
              @click="currentModalIndex = i"
            >
              <NuxtImg :src="img" class="w-full h-full object-cover" />
            </button>
          </div>
        </div>
      </template>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import type { Hotel } from "~~/types/hotel";

const props = defineProps<{ hotel: Hotel }>();

const router = useRouter();

const isBookmarked = ref(false);

function onBookmark() {
  isBookmarked.value = !isBookmarked.value;
}

async function onShare() {
  if (navigator.share) {
    await navigator.share({
      title: props.hotel.title,
      url: window.location.href,
    });
  }
}

const selectedIndex = ref(0);

function selectImage(src: string, index: number) {
  selectedIndex.value = index;
  currentModalIndex.value = index;
}

const isGalleryOpen = ref(false);

const currentModalIndex = ref(0);

const allImages = computed(() => [
  props.hotel.thumbnail,
  ...props.hotel.gallery,
]);
</script>
