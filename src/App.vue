<script setup lang="ts">
import { provide } from 'vue'
import NavHeader from './components/NavHeader.vue'
import Footer from './components/Footer.vue'
import AboutSection from './components/AboutSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'

// Route matcher placeholder for RouterLink fallback (use router.matcher if available)
function createRouteMatcher() {
  return {
    path: '/'
  }
}

const route = createRouteMatcher()

provide('route', route)
</script>

<template>
  <div class="page-shell font-inter">
    <NavHeader />
    <main>
      <section id="about" class="container about-section about-container">
        <AboutSection />
      </section>

      <section id="services" class="services-section services-bg">
        <ServicesSection />
      </section>

      <section id="projects" class="container projects-container">
        <ProjectsSection />
      </section>

      <section id="contact" ref="contactSectionRef" class="container contact-container contact-bg">
        <div class="section-layout">
          <div class="section-content">
            <h1 class="heading-h1">Ready to Collaborate?</h1>
            <p>Contact our team to discuss your project requirements and explore how we can help bring your vision to life.</p>
            <a href="mailto:hello@ttteng.com" class="btn btn-primary">Contact Us</a>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer component -->
    <Footer />
  </div>
</template>