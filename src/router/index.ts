import { createRouter, createWebHistory } from 'vue-router'
import App from '../App.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/products', name: 'products', component: Products },
  { path: '/services', name: 'services', component: Services },
  { path: '/about', name: 'about', component: About },
  { path: '/contact', name: 'contact', component: Contact }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

function Home() { return App; }
function Products() { return App; }
function Services() { return App; }
function About() { return App; }
function Contact() { return App; }
