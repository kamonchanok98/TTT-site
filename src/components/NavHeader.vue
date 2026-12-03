<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'Products', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' }
]

const mobileMenuOpen = ref(false)
const currentPath = ref('/')
const activeSection = ref('')

// Intersection Observer for scroll-based active link detection
onMounted(() => {
  const sections = document.querySelectorAll('section[id]')

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        activeSection.value = entry.target.id
        currentPath.value = `#${entry.target.id}`
      }
    })
  }, observerOptions)

  sections.forEach(section => {
    observer.observe(section)
  })
})

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-50 bg-white border-b border-slate-200">
    <div class="container mx-auto px-4 lg:px-6">
      <div class="flex items-center justify-between h-16 md:h-20">
        <!-- Brand Logo -->
        <a href="#hero" class="nav-logo flex-shrink-0 flex items-center gap-2">
          <img src="../assets/croped_logo.jpg" alt="Triple T Logo" />
        </a>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-y-[--spacing-sm]">
          <template v-for="link in navLinks" :key="link.name">
            <a
              :href="link.href"
              class="nav-link inline-flex"
              :data-target="link.href.replace('#', '')"
              :aria-label="'Navigate to ' + link.name"
              :class="{ 'active': activeSection === '' && link.href === '#hero' || activeSection === link.dataTarget }"
            >
              {{ link.name }}
              <span class="nav-active-indicator" v-if="activeSection === '' && link.href === '#hero' || activeSection === link.dataTarget" />
            </a>
          </template>
        </nav>

        <!-- Mobile Menu Button -->
        <button
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="md:hidden p-2 text-[var(--nav-text)] hover:bg-slate-100 rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          <svg class="w-6 h-6" fill="none" stroke="#1E40AF" viewBox="0 0 24 24">
            <path v-show="!mobileMenuOpen" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            <circle v-show="mobileMenuOpen" cx="12" cy="12" r="2" fill="#0F172A" />
          </svg>
        </button>
      </div>

      <!-- Mobile Navigation -->
      <nav
        v-show="mobileMenuOpen"
        class="md:hidden py-4 border-t border-slate-100 transition-all duration-200 ease-out opacity-0 -translate-y-8"
        :class="{ 'opacity-100 translate-y-0': mobileMenuOpen }"
      >
        <div class="flex flex-col gap-[--spacing-sm]">
          <a
            v-for="link in navLinks"
            :key="link.name"
            :href="link.href"
            @click="closeMobileMenu"
            class="px-4 py-3 text-sm font-medium text-slate-700 hover:bg-[#60A5FA]/10 hover:text-[var(--nav-hover)] rounded-lg transition-colors duration-200 flex items-center justify-between group cursor-pointer select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            <span>{{ link.name }}</span>
            <svg class="w-4 h-4 text-slate-400 group-hover:text-[var(--nav-hover)] transition-colors" fill="none" stroke="#1E40AF" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </nav>
    </div>
  </header>
</template>
