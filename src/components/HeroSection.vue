<script setup lang="ts">
import HeroCarousel from './HeroCarousel.vue'
import HeroContent from './HeroContent.vue'

interface HeroSlide {
  image: string
  headline: string
  subheading?: string
}

const props = defineProps<{ slides: HeroSlide[] }>()
</script>

<template>
  <section id="hero" class="relative w-full" aria-label="Hero section">
    <div class="mx-auto h-[60vh] md:h-[70vh] lg:h-[80vh] w-full overflow-hidden rounded-lg px-8 sm:px-12">
      <HeroCarousel :slides="props.slides" />
      <HeroContent :slides="props.slides" />
    </div>
  </section>
</template>

<style scoped>
</style>