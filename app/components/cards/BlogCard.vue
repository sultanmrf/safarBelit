<template>
  <ULink :to="link" class="blog-card block">
    <UCard
      :ui="{ body: 'sm:p-0 p-0' }"
      class="w-full overflow-hidden bg-white ring-0 rounded-2xl"
    >
      <NuxtImg
        :src="src"
        :alt="title"
        format="webp"
        class="blog-card__image w-full h-[250px] object-cover rounded-2xl mb-2"
      />

      <div
        class="blog-card__description rounded-xl bg-yellow-400 h-[150px] mask-multi-circles text-dark-main p-3 px-6"
      >
        <h3 class="my-1">پل طبیعت تهران + عکس و آدرس</h3>
        <p class="text-sm">
          مشهد یکی از مهم‌ترین قطب های سینمایی ایران محسوب می شود. این شهر به
          دلیل جمعیت بالا و حضور میلیون ها زائر و گردشگر، دارای چندین سینما و
          پردیس سینمایی فعال است.
        </p>
      </div>
    </UCard>
  </ULink>
</template>

<script setup lang="ts">
type VillaProps = {
  link: string;
  src: string;
  title: string;
  description: string;
};

const { link, src, title, description } = defineProps<VillaProps>();
</script>

<style scoped>
.mask-multi-circles {
  /* 9 دایره – فاصله‌ها قابل تنظیم */
  -webkit-mask-image:
    radial-gradient(circle 8px at right 5px, transparent 100%, black 100%),
    radial-gradient(circle 8px at right 30px, transparent 100%, black 100%),
    radial-gradient(circle 8px at right 50px, transparent 100%, black 100%),
    radial-gradient(circle 8px at right 70px, transparent 100%, black 100%),
    radial-gradient(circle 8px at right 90px, transparent 100%, black 100%),
    radial-gradient(circle 8px at right 110px, transparent 100%, black 100%),
    radial-gradient(circle 8px at right 130px, transparent 100%, black 100%),
    radial-gradient(circle 8px at right 150px, transparent 100%, black 100%),
    radial-gradient(circle 8px at right 170px, transparent 100%, black 100%);

  -webkit-mask-composite: destination-out;
  mask-composite: exclude;

  mask-image:
    radial-gradient(circle 8px at right 2px, transparent 100%, black 100%),
    radial-gradient(circle 8px at right 22px, transparent 100%, black 100%),
    radial-gradient(circle 8px at right 42px, transparent 100%, black 100%),
    radial-gradient(circle 8px at right 62px, transparent 100%, black 100%),
    radial-gradient(circle 8px at right 82px, transparent 100%, black 100%),
    radial-gradient(circle 8px at right 102px, transparent 100%, black 100%),
    radial-gradient(circle 8px at right 122px, transparent 100%, black 100%),
    radial-gradient(circle 8px at right 144px, transparent 100%, black 100%),
    radial-gradient(circle 8px at right 164px, transparent 100%, black 100%);
}
</style>
