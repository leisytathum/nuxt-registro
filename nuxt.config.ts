// Configuración de Nuxt 3
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Registro de usuario',
      htmlAttrs: { lang: 'es' }
    }
  }
})
