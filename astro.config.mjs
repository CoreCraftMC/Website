// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    site: "https://www.corecraft.me",
    trailingSlash: "never",
    base: "/",

    redirects: {
        "/discord": "https://discord.gg/xaWTAyk2bX",
        "/store": "https://corecraft.tebex.io/"
    }
});