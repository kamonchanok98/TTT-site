<script setup lang="ts">
import { ref, watch } from 'vue'

interface HeroSlide {
  image?: string
  headline: string
  subheading?: string
}

const props = defineProps<{ slides: HeroSlide[] }>()
const emit = defineEmits<{ (e: 'slide-change', index: number): void }>()

const activeSlide = ref(0)
const autoPlayInterval = ref<number | null>(null)

watch(activeSlide, (newIndex) => {
  autoPlayInterval.value = setInterval(() => {
    emit('slide-change', (newIndex + 1) % props.slides.length)
  }, 6000)
}, { immediate: true })

const stopAutoPlay = () => {
  if (autoPlayInterval.value) clearInterval(autoPlayInterval.value)
}

const prevSlide = () => {
  emit('slide-change', (activeSlide.value - 1 + props.slides.length) % props.slides.length)
}

const nextSlide = () => {
  emit('slide-change', (activeSlide.value + 1) % props.slides.length)
}
</script>

<template>
  <div class="relative overflow-hidden" @click.capture.stop="stopAutoPlay">
    <!-- Slides -->
    <TransitionGroup name="fade" tag="div" class="w-full h-full relative">
      <div
        v-for="(slide, index) in slides"
        :key="index"
        :class="[
          'absolute inset-0',
          index === activeSlide ? 'opacity-100' : 'opacity-0'
        ]"
        transition:duration-1000,ease-in-out
      >
        <img v-if="slide.image" :src="slide.image" :alt="`Hero slide ${index + 1}`" class="w-full h-full object-cover" />
      </div>
    </TransitionGroup>

    <!-- Overlay gradient -->
    <div class="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-900/75 to-transparent pointer-events-none"></div>

    <!-- Prev button -->
    <button
      @click.stop="prevSlide"
      aria-label="Previous slide"
      class="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border border-white/30 shadow-lg group transition-all"
    >
      <svg class="w-5 h-5 translate-x-0.5 group-hover:-translate-x-0 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
    </button>

    <!-- Next button -->
    <button
      @click.stop="nextSlide"
      aria-label="Next slide"
      class="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border border-white/30 shadow-lg group transition-all"
    >
      <svg class="w-5 h-5 -translate-x-0.5 group-hover:translate-x-0 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
    </button>

    <!-- Dots nav -->
    <div class="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
      <button
        v-for="(_slide, index) in slides"
        :key="index"
        @click="activeSlide = index; emit('slide-change', index)"
        :aria-label="`Go to slide ${index + 1}`"
        :class="[
          'w-3 h-3 rounded-full border-2 transition-all',
          index === activeSlide ? 'bg-white scale-110' : 'bg-transparent border-white/50'
        ]"
      />
    </div>
  </div>
</template>

<style scoped>
@reference "tailwindcss";

.fade-enter-active,
.fade-leave-active {
  transition: opacity 1s ease-in-out;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>