// @ts-check
import { defineConfig } from 'astro/config';

import vue from '@astrojs/vue';

import sitemap from '@astrojs/sitemap';

import vercel from '@astrojs/vercel';

import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  site: 'https://corecraft.me',
  base: '/',
  integrations: [vue(), sitemap(), icon()],
  adapter: vercel()
});