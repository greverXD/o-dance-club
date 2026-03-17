<script setup>
import { ref, onMounted, onUnmounted, computed } from "vue";
import BlockInf from "./BlockInf.vue";

const scrollY = ref(0);
const viewportHeight = ref(1);

const handleScroll = () => {
  scrollY.value = window.scrollY;
};

onMounted(() => {
  viewportHeight.value = window.innerHeight;


  requestAnimationFrame(() => {
    scrollY.value = window.scrollY;
  });

  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});

const progress = computed(() =>
  Math.min(scrollY.value / viewportHeight.value, 1)
);

const heroStyle = computed(() => ({
  opacity: 1 - progress.value,
  transform: `
    translateY(-${progress.value * 120}px)
    scale(${1 - progress.value * 0.1})
  `,
}));
</script>

<template>
  <div class="h-[200vh]">
    <section
      class="w-full h-screen sticky top-0 
             flex justify-center items-center 
             bg-[#690022] flex-col gap-6
             will-change-transform"
      :style="heroStyle"
    >
      <h1 class="text-5xl md:text-7xl mb-4 font-semibold tracking-tight text-white">
        Elizaveta Pakizh
      </h1>

      <h2 class="text-xl md:text-2xl text-white">
        Dancer, Choreographer
      </h2>

      <h2 class="text-xl md:text-2xl text-white">
        I've been dancing for over 14 years
      </h2>
    </section>

    <BlockInf class="relative z-10"/>
    
  </div>
</template>