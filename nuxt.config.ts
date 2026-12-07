import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/fonts', '@nuxt/image', '@nuxt/test-utils/module'],
  fonts: {
    families: [
      { name: 'Geist Mono', provider: 'google' },
      // 300: the /stack lead is Inter Light
      { name: 'Inter', provider: 'google', weights: ['300 700'] }
    ]
  },
  // no IPX: the VPS CPU can't run sharp, so photos are pre-sized WebP files in public/ served as they are
  image: {
    provider: 'none'
  },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()]
  },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: '%s · Ana Balieieva',
      title: 'Ana Balieieva',
      meta: [
        {
          name: 'description',
          content:
            'FinTech dashboards, MetaTrader systems and trade copiers — built end to end by a developer who trades.'
        },
        { name: 'theme-color', content: '#15110f' }
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
    }
  },
  runtimeConfig: {
    resend_mail: process.env.RESEND_MAIL,
    resend_api: process.env.RESEND_API_KEY,
    // sender; onboarding@resend.dev only delivers to the Resend account's own address
    resend_from: process.env.RESEND_FROM,
    public: {
      // Metricool web analytics: tracker hash of the anabalvdev brand, empty = off
      metricoolHash: 'a26e684ee7cae1f2f951f4f081a6d049'
    }
  }
})
