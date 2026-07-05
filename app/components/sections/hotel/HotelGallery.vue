<template>
  <div class="hotel-gallery relative w-full" id="gallery">
    <div class="hotel-gallery__mobile block lg:hidden">
      <div class="hotel-gallery__hero relative h-64 w-full overflow-hidden">
        <a
          :href="hotel?.thumbnail"
          data-fancybox="hotel-gallery"
          :data-caption="hotel?.title"
        >
          <NuxtImg
            :src="hotel?.thumbnail"
            :alt="hotel?.title"
            class="hotel-gallery__image w-full h-full object-cover"
            loading="eager"
          />
        </a>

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
            @click="openGallery(0)"
          >
            <UIcon name="i-heroicons-photo" class="w-4 h-4 text-white" />
            <span class="text-xs text-white font-medium">
              {{ hotel?.gallery?.length ?? 0 }} عکس
            </span>
          </button>
        </div>
      </div>

      <div class="hotel-gallery__thumbs bg-white py-1">
        <div
          class="hotel-gallery__thumb-list flex gap-2 overflow-x-auto scrollbar-hide ps-2 py-1"
        >
          <a
            :href="hotel?.thumbnail"
            data-fancybox="hotel-gallery"
            :data-caption="hotel?.title"
            class="hotel-gallery__thumb flex-shrink-0 w-35 h-20 rounded-xl overflow-hidden"
          >
            <NuxtImg
              :src="hotel?.thumbnail"
              :alt="hotel?.title"
              class="w-full h-full object-cover"
            />
          </a>

          <a
            v-for="(img, index) in hotel?.gallery ?? []"
            :key="index"
            :href="img"
            data-fancybox="hotel-gallery"
            :data-caption="`${hotel?.title} - تصویر ${index + 1}`"
            class="hotel-gallery__thumb hotel-gallery__thumb--item flex-shrink-0 w-35 h-20 rounded-xl overflow-hidden"
          >
            <NuxtImg
              :src="img"
              :alt="hotel?.title"
              class="w-full h-full object-cover scale-[1.2]"
            />
          </a>
        </div>
      </div>
    </div>

    <div
      class="hotel-gallery__desktop hidden lg:flex flex-rowreverse gap-3 h-[420px]"
    >
      <VideoPlayer
        v-if="hotel?.video"
        :video-source="hotel?.video"
        :video-poster="hotel?.videoPoster"
        class="hotel-gallery__video hotel-video--large rounded-xl overflow-hidden flex-1 h-full"
      />

      <a
        v-else
        :href="allImages[0]"
        data-fancybox="hotel-gallery"
        :data-caption="hotel?.title"
        class="hotel-gallery__image hotel-gallery__image--large rounded-xl overflow-hidden flex-1 h-full block"
      >
        <NuxtImg
          :src="allImages[0]"
          class="w-full h-full object-cover scale-[1.2]"
        />
      </a>

      <div
        class="hotel-gallery__column hotel-gallery__column--right grid grid-cols-2 grid-rows-2 gap-3 w-[500px] h-full shrink-0"
      >
        <a
          v-if="allImages[1]"
          :href="allImages[1]"
          data-fancybox="hotel-gallery"
          :data-caption="`${hotel?.title} - تصویر 2`"
          class="hotel-gallery__image hotel-gallery__image--small rounded-xl overflow-hidden"
        >
          <NuxtImg
            :src="allImages[1]"
            class="w-full h-full object-cover scale-[1.2]"
          />
        </a>

        <a
          v-if="allImages[2]"
          :href="allImages[2]"
          data-fancybox="hotel-gallery"
          :data-caption="`${hotel?.title} - تصویر 3`"
          class="hotel-gallery__image hotel-gallery__image--small rounded-xl overflow-hidden"
        >
          <NuxtImg
            :src="allImages[2]"
            class="w-full h-full object-cover scale-[1.2]"
          />
        </a>

        <a
          v-if="allImages[3]"
          :href="allImages[3]"
          data-fancybox="hotel-gallery"
          :data-caption="`${hotel?.title} - تصویر 4`"
          class="hotel-gallery__image hotel-gallery__image--small rounded-xl overflow-hidden"
        >
          <NuxtImg
            :src="allImages[3]"
            class="w-full h-full object-cover scale-[1.2]"
          />
        </a>

        <a
          v-if="allImages[4]"
          :href="allImages[4]"
          data-fancybox="hotel-gallery"
          :data-caption="`${hotel?.title} - تصویر 5`"
          class="hotel-gallery__image hotel-gallery__image--small relative rounded-xl overflow-hidden"
        >
          <NuxtImg :src="allImages[4]" class="w-full h-full object-cover" />

          <div
            v-if="(hotel?.gallery?.length ?? 0) > 4"
            class="hotel-gallery__more absolute inset-0 bg-black/50 flex items-center justify-center pointer-events-none"
          >
            <span class="text-white text-sm font-bold">
              +{{ (hotel?.gallery?.length ?? 0) - 4 }}
            </span>
          </div>
        </a>
      </div>
    </div>

    <div class="hidden">
      <a
        v-for="(img, index) in remainingImages"
        :key="`hidden-${index}`"
        :href="img"
        data-fancybox="hotel-gallery"
        :data-caption="`${hotel?.title} - تصویر ${index + 6}`"
      ></a>
    </div>
  </div>
</template>

<script setup lang="ts">
import VideoPlayer from "~/components/ui/videoPlayer.vue";
import type { Hotel } from "~~/types/hotel";

const props = defineProps<{ hotel: Hotel }>();

const router = useRouter();
const { bind, unbind } = useFancybox();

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

function openGallery(startIndex: number) {
  const links = document.querySelectorAll('[data-fancybox="hotel-gallery"]');
  if (links[startIndex]) {
    (links[startIndex] as HTMLElement).click();
  }
}

const allImages = computed(() => [
  props.hotel?.thumbnail ?? "",
  ...(props.hotel?.gallery ?? []),
]);

const remainingImages = computed(() => {
  return allImages.value.slice(5);
});

onMounted(() => {
  bind('[data-fancybox="hotel-gallery"]');
});

onUnmounted(() => {
  unbind('[data-fancybox="hotel-gallery"]');
});
</script>
