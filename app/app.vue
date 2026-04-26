<template>
  
  <div>
    <NuxtRouteAnnouncer />
    <NuxtWelcome />
  </div>

<div class="w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] overflow-hidden rounded-lg">
  <NuxtImg
    src="/10.webp"
    sizes="300px sm:400px md:500px"
    format="webp"
    quality="85"
    class="w-full h-full object-cover"
  />
</div>


<div class="w-[300px] h-[400px] overflow-hidden rounded-lg mt-10">
  <NuxtImg
    src="/10.webp"
    sizes="500px"
    format="webp"
    quality="85"
    class="w-full h-full object-cover object-bottom"
  />
</div>
</template>
