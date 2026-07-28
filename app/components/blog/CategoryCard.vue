<template>
  <article class="blog-card rounded-2xl overflow-hidden bg-background h-full">
    <NuxtLink
      :to="`/blog/${post.slug}`"
      class="blog-card__link flex flex-col h-full no-underline"
    >
      <div class="blog-card__image-wrapper relative overflow-hidden">
        <NuxtImg
          :src="post.image"
          :alt="post.title"
          class="blog-card__image w-full h-40 object-cover rounded-2xl transition-transform duration-300 group-hover:scale-105"
          width="280"
          height="160"
          loading="lazy"
        />
        <span
          v-if="post.category"
          class="blog-card__category absolute top-2 right-2 bg-primary text-white text-xs px-2 py-1 rounded-full"
        >
          {{ post.category }}
        </span>
      </div>

      <div class="blog-card__body flex flex-col gap-2 p-3 flex-1">
        <h3
          class="blog-card__title text-sm font-semibold text-dark-main line-clamp-2 leading-relaxed line-clamp-2"
        >
          {{ post.title }}
        </h3>

        <div class="blog-card__meta mt-auto flex items-center gap-2">
          <IconsDateEdit size="xs" icon-color="text-gray-500" />
          <time
            class="blog-card__date text-xs text-gray-2"
            :datetime="post.date"
          >
            {{ post.date }}
          </time>
        </div>
      </div>
    </NuxtLink>
  </article>
</template>

<script setup lang="ts">
interface BlogPost {
  slug: string;
  title: string;
  image: string;
  category?: string;
  date: string;
}

defineProps<{ post: BlogPost }>();
</script>
