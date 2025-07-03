// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      htmlAttrs: {
        lang: 'en'
      },
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },

  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  srcDir: 'src',

  ssr: true,

  css: ['~/assets/css/global.css'],

  robots: {
    blockNonSeoBots: true
  },

  site: {
    url: 'https://corecraft.me',
    name: 'CoreCraft'
  },

  /* makes working with scss more optimized */
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern'
        }
      }
    }
  },

  modules: ['@nuxt/icon', '@nuxtjs/sitemap', '@nuxtjs/robots']
})