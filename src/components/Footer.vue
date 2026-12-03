<script setup lang="ts">
const socialLinks = [
  { name: 'LinkedIn', url: '#' },
  { name: 'Facebook', url: '#' },
  { name: 'Twitter', url: '#' }
]
</script>

<template>
  <footer class="site-footer bg-[var(--primary)]">
    <div class="footer-content max-w-7xl mx-auto px-6">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        <!-- About -->
        <div>
          <h3 class="text-white text-sm font-semibold uppercase tracking-wide mb-2">About</h3>
          <p class="text-white/70 text-xs leading-relaxed">Full-service engineering and technology solutions provider specializing in innovative infrastructure development and digital transformation.</p>
        </div>

        <!-- Products -->
        <div>
          <h3 class="text-white text-sm font-semibold uppercase tracking-wide mb-2">Products</h3>
          <nav class="space-y-1.5">
            <a href="#engineering" class="block text-xs leading-relaxed hover:text-[#60A5FA] transition-colors">Engineering Solutions</a>
            <a href="#digital" class="block text-xs leading-relaxed hover:text-[#60A5FA] transition-colors">Digital Transformation</a>
            <a href="#consulting" class="block text-xs leading-relaxed hover:text-[#60A5FA] transition-colors">Technology Consulting</a>
            <a href="#automation" class="block text-xs leading-relaxed hover:text-[#60A5FA] transition-colors">Automated Systems</a>
          </nav>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="text-white text-sm font-semibold uppercase tracking-wide mb-2">Contact</h3>
          <nav class="space-y-1.5">
            <a href="#contact" class="block text-xs leading-relaxed hover:text-[#60A5FA] transition-colors">Contact Us</a>
            <a href="mailto:hello@ttteng.com" class="block text-xs leading-relaxed hover:text-[#60A5FA] transition-colors">Email</a>
            <a href="#location" class="block text-xs leading-relaxed hover:text-[#60A5FA] transition-colors">Location</a>
          </nav>
        </div>

        <!-- Legal -->
        <div>
          <h3 class="text-white text-sm font-semibold uppercase tracking-wide mb-2">Legal</h3>
          <nav class="space-y-1.5">
            <a href="#privacy" class="block text-xs leading-relaxed hover:text-[#60A5FA] transition-colors">Privacy Policy</a>
            <a href="#terms" class="block text-xs leading-relaxed hover:text-[#60A5FA] transition-colors">Terms of Service</a>
            <a href="#cookies" class="block text-xs leading-relaxed hover:text-[#60A5FA] transition-colors">Cookie Policy</a>
          </nav>
        </div>

        <!-- Social -->
        <div>
          <h3 class="text-white text-sm font-semibold uppercase tracking-wide mb-2">Connect With Us</h3>
          <div class="space-y-1.5">
            <a href="#" aria-label="LinkedIn" class="block text-xs leading-relaxed hover:text-[#60A5FA] transition-colors">{{ socialLinks[0].name }}</a>
            <a href="#" aria-label="Facebook" class="block text-xs leading-relaxed hover:text-[#60A5FA] transition-colors">{{ socialLinks[1].name }}</a>
            <a href="#" aria-label="Twitter" class="block text-xs leading-relaxed hover:text-[#60A5FA] transition-colors">{{ socialLinks[2].name }}</a>
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p class="text-xs text-white/60 m-0">&copy; 2026 Triple T Engineering & Services. All rights reserved.</p>
        <nav class="flex gap-3">
          <a href="#privacy" class="text-xs text-white/50 hover:text-[#60A5FA] transition-colors">Privacy</a>
          <a href="#terms" class="text-xs text-white/50 hover:text-[#60A5FA] transition-colors">Terms</a>
        </nav>
      </div>
    </div>
  </footer>
</template>

