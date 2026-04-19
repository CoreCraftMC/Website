// https://nuxt.com/docs/api/configuration/nuxt-config
// noinspection TypeScriptUnresolvedReference
// noinspection JSUnusedGlobalSymbols
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
    routeRules: {
        '/discord': { redirect: 'https://discord.gg/xaWTAyk2bX' }
        //'/store': { redirect: 'https://corecraft.tebex.io/' }
    },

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

    vue: {
        compilerOptions: {
            isCustomElement: (tag) => tag.startsWith('tebex-checkout')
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

    css: ['~/assets/styles/main.css'],

    vite: {
        plugins: [
            tailwindcss(),
        ],
    },

    site: {
        url: 'https://corecraft.me',
        name: 'CoreCraft'
    },

    robots: {
        blockNonSeoBots: true
    },

    viewport: {
        breakpoints: {
            desktop: 1024,

            mobile: 425,

            tablet: 768
        },

        defaultBreakpoints: {
            desktop: 'desktop',
            mobile: 'mobile',
            tablet: 'tablet',
        },

        fallbackBreakpoint: 'desktop'
    },

    modules: [
        '@nuxtjs/sitemap',
        '@nuxtjs/robots',

        '@nuxt/content',
        '@nuxt/image',
        '@nuxt/icon',

        '@vueuse/nuxt',

        'nuxt-viewport'
    ]
})