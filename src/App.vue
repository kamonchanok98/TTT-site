<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import solutionImage from './assets/banner-images/solution.svg'
import teamImage from './assets/banner-images/team.svg'
import technologyImage from './assets/banner-images/technology.svg'
import Pricing from './components/Pricing.vue'
import Testimonials from './components/Testimonials.vue'

const stats = [
  { value: '300+', label: 'เครื่องมือและฟังก์ชัน' },
  { value: '24/7', label: 'เข้าถึงได้ทุกเมื่อ' },
  { value: '100%', label: 'ใช้งานง่ายและรวดเร็ว' },
]

const tools = [
  {
    title: 'Text Cleaner',
    description: 'ลบช่องว่าง แปลงตัวอักษร และจัดข้อความให้สะอาดและอ่านง่าย',
    badge: 'Popular',
  },
  {
    title: 'Unit Converter',
    description: 'แปลงหน่วยระหว่างน้ำหนัก ความยาว พลังงาน และค่าต่าง ๆ ได้ทันที',
    badge: 'Fast',
  },
  {
    title: 'QR Generator',
    description: 'สร้าง QR code สำหรับลิงก์ข้อความหรือข้อมูลแบบเรียลไทม์',
    badge: 'New',
  },
  {
    title: 'Color Picker',
    description: 'ช่วยเลือกสีและแปลงโค้ดสีระหว่าง HEX, RGB และ HSL',
    badge: 'Useful',
  },
]

const steps = [
  {
    title: 'เลือกเครื่องมือ',
    text: 'เลือกฟังก์ชันที่ต้องการจากชุดเครื่องมือที่จัดเตรียมไว้ให้ครบครัน',
  },
  {
    title: 'กรอกข้อมูล',
    text: 'ใส่ข้อมูลที่ต้องการและปรับแต่งค่าตามความต้องการของคุณ',
  },
  {
    title: 'รับผลลัพธ์',
    text: 'ดูผลลัพธ์ทันทีและใช้งานต่อได้เลยโดยไม่ต้องติดตั้งอะไร',
  },
]

const bannerItems = [
  { title: 'โซลูชันครบวงจร', subtitle: 'ออกแบบและพัฒนางานให้ตอบโจทย์ทุกความต้องการ', image: solutionImage },
  { title: 'ทีมงานมืออาชีพ', subtitle: 'ให้บริการด้วยความรวดเร็วและความใส่ใจในรายละเอียด', image: teamImage },
  { title: 'เทคโนโลยีทันสมัย', subtitle: 'สร้างสรรค์ผลงานด้วยแนวคิดและเครื่องมือที่ทันสมัย', image: technologyImage },
]

const currentSlide = ref(0)
let autoplayTimer: number | undefined

const goToSlide = (index: number) => (currentSlide.value = index)
const nextSlide = () => (currentSlide.value = (currentSlide.value + 1) % bannerItems.length)
const prevSlide = () => (currentSlide.value = (currentSlide.value - 1 + bannerItems.length) % bannerItems.length)
onMounted(() => {
  autoplayTimer = window.setInterval(nextSlide, 8000)
})
onBeforeUnmount(() => {
  autoplayTimer && window.clearInterval(autoplayTimer)
})
</script>

<template>
  <div class="page-shell">
    <header class="topbar">
      <a class="brand" href="#">
        <span class="brand-mark">
          <img src="./assets/croped_logo.jpg" alt="Logo" />
        </span>
        Triple T Engineering & Services
      </a>
      <nav class="nav-links">
        <a href="#tools">เครื่องมือ</a>
        <a href="#pricing">ราคา</a>
        <a href="#features">ฟีเจอร์</a>
        <a href="#contact">ติดต่อ</a>
      </nav>
      <a class="nav-cta" href="#tools">เริ่มใช้งาน</a>
    </header>

    <section class="banner-strip" aria-label="Company highlights">
      <div class="banner-slider">
        <button class="banner-nav banner-nav-left" type="button" aria-label="Previous slide" @click="prevSlide">‹</button>
        <div class="banner-track" :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
          <template v-for="item in bannerItems" :key="item.title">
            <img :src="item.image" :alt="item.title" />
            <div class="banner-overlay">
              <h3>{{ item.title }}</h3>
              <p>{{ item.subtitle }}</p>
            </div>
          </template>
        </div>
        <button class="banner-nav banner-nav-right" type="button" aria-label="Next slide" @click="nextSlide">›</button>
      </div>
      <div class="banner-dots">
        <template v-for="(item, index) in bannerItems" :key="item.title">
          <button class="banner-dot" :class="{ active: currentSlide === index }" :aria-label="`Go to slide ${index + 1}`" @click="goToSlide(index)" />
        </template>
      </div>
    </section>

    <main>
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">เครื่องมือออนไลน์สำหรับทุกวัน</p>
          <h1>สร้างงานให้เสร็จเร็วขึ้นด้วยเครื่องมือที่ใช้งานง่าย</h1>
          <p class="hero-text">จัดการข้อความ แปลงหน่วย สร้าง QR code ใช้งานได้ทันทีในเบราว์เซอร์</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#tools">เริ่มใช้งาน</a>
            <a class="btn btn-secondary" href="#features">ดูฟีเจอร์</a>
          </div>
          <div class="stats">
            <template v-for="item in stats" :key="item.label">
              <div class="stat-card">
                <strong>{{ item.value }}</strong>
                {{ item.label }}
              </div>
            </template>
          </div>
        </div>
        <div class="hero-card" aria-label="Preview utilities">
          <div class="preview-top">
            <span class="dot"></span>
            <span class="dot"></span>
            <span class="dot"></span>
          </div>
          <div class="preview-body">
            <div class="preview-pill">Instant tools</div>
            <h2>พร้อมใช้งานทันที</h2>
            <ul>
              <li>จัดข้อความให้สั้นและชัดเจน</li>
              <li>แปลงค่าและคำนวนอย่างรวดเร็ว</li>
              <li>สร้างผลลัพธ์ให้พร้อมใช้งาน</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="tools" class="tools-section">
        <div class="section-head">
          <p class="eyebrow">Featured utilities</p>
          <h2>เลือกเครื่องมือที่คุณต้องการ</h2>
        </div>
        <div class="tool-grid">
          <template v-for="tool in tools" :key="tool.title">
            <div class="tool-card">
              <span class="tool-badge">{{ tool.badge }}</span>
              <h3>{{ tool.title }}</h3>
              <p>{{ tool.description }}</p>
              <a href="#">เปิดใช้งาน</a>
            </div>
          </template>
        </div>
      </section>

      <section id="features" class="feature-section">
        <div class="section-head">
          <p class="eyebrow">Why it works</p>
          <h2>ทำงานได้สะดวกทุกที่ทุกเวลา</h2>
        </div>
        <div class="feature-grid">
          <template v-for="step in steps" :key="step.title">
            <div class="feature-card">
              <h3>{{ step.title }}</h3>
              <p>{{ step.text }}</p>
            </div>
          </template>
        </div>
      </section>

      <section id="contact" class="cta">
        <h2>พร้อมเริ่มใช้งานแล้วหรือยัง?</h2>
        <p>ทดลองใช้เครื่องมือที่ช่วยให้งานง่ายขึ้นและเร็วขึ้นในเวลาอันสั้น</p>
        <a class="btn btn-primary" href="#">ลองใช้ตอนนี้</a>
      </section>

      <Pricing />
      <Testimonials />
    </main>

    <footer class="footer">
      © 2026 Triple T Engineering & Services
    </footer>
  </div>
</template>
