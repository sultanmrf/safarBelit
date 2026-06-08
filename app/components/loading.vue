<template>
  <div
    v-if="isLoading"
    class="fixed inset-0 bg-black/20 backdrop-blur-md flex flex-col items-center justify-center z-[9999] gap-8"
  >
    <div class="loader">
      <div class="cube"></div>
      <div class="cube"></div>
      <div class="cube"></div>
      <div class="cube"></div>
    </div>

    <div class="brand">
      <span class="brand-fa">سفر بلیط</span>
      <span class="brand-en">safarbelit</span>
    </div>
  </div>
</template>

<script setup>
const { isLoading } = useLoading();
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Vazirmatn:wght@700;900&display=swap");

.loader {
  display: grid;
  grid-template-columns: repeat(2, 50px);
  grid-template-rows: repeat(2, 50px);
  gap: 16px;
  perspective: 1000px;
}

.cube {
  width: 50px;
  height: 50px;
  background-color: #2563eb;
  position: relative;
  border-radius: 8px;
  transform-style: preserve-3d;
  animation: rotate 1.8s cubic-bezier(0.68, -0.55, 0.27, 1.55) infinite;
}

.cube::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 8px;
  background: linear-gradient(135deg, #3b82f6aa 0%, transparent 60%);
}

.cube:nth-child(1) { animation-delay: 0s;   background-color: #1d4ed8; }
.cube:nth-child(2) { animation-delay: 0.2s; background-color: #2563eb; }
.cube:nth-child(3) { animation-delay: 0.4s; background-color: #3b82f6; }
.cube:nth-child(4) { animation-delay: 0.6s; background-color: #60a5fa; }

@keyframes rotate {
  0%   { transform: rotateX(0deg) rotateY(0deg); }
  100% { transform: rotateX(360deg) rotateY(360deg); }
}

.brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  font-family: "Vazirmatn", sans-serif;
  animation: pulseBrand 2s ease-in-out infinite;
}

.brand-fa {
  font-size: 22px;
  font-weight: 900;
  color: #ffffff;
  direction: rtl;
  letter-spacing: -0.5px;
}

.brand-en {
  font-size: 11px;
  font-weight: 700;
  color: #93c5fd;
  letter-spacing: 3px;
  text-transform: uppercase;
}

@keyframes pulseBrand {
  0%, 100% { opacity: 0.6; }
  50%       { opacity: 1; }
}
</style>