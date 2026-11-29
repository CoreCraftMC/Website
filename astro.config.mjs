// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
    site: "https://www.corecraft.me",
    trailingSlash: "never",
    base: "/",

    redirects: {
      "/discord": "https://discord.gg/xaWTAyk2bX",
      "/twitter": "https://twitter.com/CoreCraft_NW",
      "/youtube": "https://youtube.com/@CoreCraftNetwork",
      "/store": "https://corecraft.tebex.io/"
    },

    adapter: cloudflare(),

    integrations: [
      icon()
    ]
});