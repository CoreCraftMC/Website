// https://nuxt.com/docs/api/configuration/nuxt-config
// noinspection TypeScriptUnresolvedReference
// noinspection JSUnusedGlobalSymbols
export default defineNuxtConfig({
    app: {
        head: {
            charset: 'utf-8',
            viewport: 'width=device-width, initial-scale=1',

            htmlAttrs: {
                lang: 'en'
            },

            link: [
                {
                    rel: 'icon',
                    type: 'image/x-icon',
                    href: '/favicon.ico'
                }
            ]
        }
    },

    compatibilityDate: '2025-07-15',

    devtools: {
        enabled: true
    },

    image: {
        format: ['webp', 'gif'],
        inject: true
    },

    ssr: true,

    css: ['~/assets/css/global.css'],

    site: {
        url: 'https://corecraft.me',
        name: 'CoreCraft'
    },

    robots: {
        blockNonSeoBots: true
    },

    viewport: {
        breakpoints: {
            tablet: 768
        }
    },

    modules: [
        '@nuxtjs/sitemap',
        '@nuxtjs/robots',
        '@nuxt/image',
        '@nuxt/icon',
        '@vueuse/nuxt',
        'nuxt-viewport'
    ]
})