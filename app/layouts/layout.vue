<script setup>
import Header from "@/components/ui/header.vue";
import Footer from "@/components/ui/footer.vue";

import { useDark } from "@vueuse/core";

const isDark = useDark(
    {
      selector: "body",
      attribute: "theme",
      valueDark: "custom-dark",
      valueLight: "custom-light"
    }
);

const props = defineProps({
  pageTitle: {
    type: String,
    required: true
  },

  pageDescription: {
    type: String,
    required: true
  }
})

useSeoMeta({
  title: props.pageTitle,
  description: props.pageDescription,

  ogTitle: props.pageTitle,
  ogSiteName: "CoreCraft",
  ogImage: "https://raw.githubusercontent.com/ryderbelserion/Branding/refs/heads/main/orgs/corecraft/logos/CoreCraft.webp",
  ogUrl: "https://corecraft.me",
  ogDescription: props.pageDescription,

  twitterDescription: props.pageDescription,
  twitterSite: "@CoreCraftRealms",
  twitterTitle: props.pageTitle,
  twitterImage: "https://raw.githubusercontent.com/ryderbelserion/Branding/refs/heads/main/orgs/corecraft/logos/CoreCraft.webp",
  twitterCard: "summary_large_image",
})

useHead({
  title: props.pageTitle
})
</script>

<template>
  <div class="layout">
    <Header/>

    <div class="main">
      <slot></slot>
    </div>

    <Footer/>
  </div>
</template>

<style>
[theme="custom-dark"] {
  background: #16171d;
  color: #fff;
}

body {
  background-color: var(--primary-light-body);

  font-family: var(--font-family-serif), serif;
}

.layout {
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;

  margin: 0 auto;

  min-height: 100vh;
  max-width: var(--layout-wrap);

  user-select: none;
}

.main {
  flex: 1;
}
</style>