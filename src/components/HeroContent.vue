<script setup lang="ts">
import { ref } from 'vue'

interface HeroSlide {
  image: string
  headline: string
  subheading?: string
}

const props = defineProps<{ slides: HeroSlide[] }>()
const emit = defineEmits<{ (e: 'slide-change', index: number): void }>()

const activeSlide = ref(0)
</script>

<template>
  <div class="hero-content-overlay">
    <h1 class="hero-headline">{{ slides[activeSlide].headline }}</h1>
    <p v-if="slides[activeSlide].subheading" class="hero-subheading max-w-[60ch]">
      {{ slides[activeSlide].subheading }}
    </p>

    <div class="cta-section">
      <button type="button" @click="$emit('slide-change', activeSlide)" class="btn-primary inline-flex items-center justify-center rounded-lg bg-blue-800 px-7 py-3 font-semibold text-base text-white hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 active:scale-[0.98] transition-transform">
        Get Started
      </button>
      <a href="#services" @click.stop class="btn-secondary inline-flex items-center justify-center rounded-lg border-[2px] px-7 py-3 font-semibold text-base text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 transition-all">
        Learn More
      </a>
    </div>
  </div>
</template>

<style scoped>
.hero-content-overlay {
  position: absolute;
  inset: auto 0 auto 0;
  padding: clamp(2rem, 5vw, 4rem);
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.hero-headline {
  font-size: clamp(2.5rem, 6vw, 4rem);
  font-weight: 700;
  line-height: 1.2;
  margin: 0 0 1rem;
  letter-spacing: -0.01em;
}

.hero-subheading {
  font-size: clamp(1rem, 3vw, 1.25rem);
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.9);
}

.cta-section {
  display: flex;
  gap: clamp(1rem, 3vw, 2rem);
  align-items: center;
}

.btn-primary:hover {
  background: #3B82F6;
}

.btn-secondary:hover {
  background: rgba(30, 64, 175, 0.2);
  border-color: #3B82F6;
}

@media (max-width: 768px) {
  .cta-section {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
