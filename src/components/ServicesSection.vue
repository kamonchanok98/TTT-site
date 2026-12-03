<script setup lang="ts"></script>

<script setup lang="ts">
import { ref } from 'vue'

const servicesSectionRef = ref(null)
</script>

<template>
  <section ref="servicesSection" id="services" class="py-32 px-6">
    <div class="mb-8">
      <h2 class="text-xl sm:text-2xl font-semibold leading-tight">Our Services</h2>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
      <article ref="serviceCard1" class="p-6 rounded-lg bg-slate-50 hover:-translate-y-1 hover:bg-white/10 transition-all duration-200 ease-out group cursor-default select-none">
        <h3 class="text-base sm:text-lg font-medium text-slate-800">Engineering Solutions</h3>
        <p class="mt-2 text-sm text-slate-600 leading-relaxed">Custom infrastructure design, systems integration, and technical consulting for complex challenges.</p>
      </article>
      <article ref="serviceCard2" class="p-6 rounded-lg bg-slate-50 hover:-translate-y-1 hover:bg-white/10 transition-all duration-200 ease-out group cursor-default select-none">
        <h3 class="text-base sm:text-lg font-medium text-slate-800">Digital Transformation</h3>
        <p class="mt-2 text-sm text-slate-600 leading-relaxed">Modernize your operations with cutting-edge technology solutions tailored to your business needs.</p>
      </article>
      <article ref="serviceCard3" class="p-6 rounded-lg bg-slate-50 hover:-translate-y-1 hover:bg-white/10 transition-all duration-200 ease-out group cursor-default select-none">
        <h3 class="text-base sm:text-lg font-medium text-slate-800">Technology Consulting</h3>
        <p class="mt-2 text-sm text-slate-600 leading-relaxed">Strategic IT advisory, cloud migration, and digital strategy development for sustainable growth.</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
@reference "tailwindcss"

.services-section:enter {
  --tw-enter-opacity: initial;
}
</style>