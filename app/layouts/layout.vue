<script setup lang="ts">
import Header from "@/components/ui/header.vue";
import Footer from "@/components/ui/footer.vue";

/**import { useColorMode } from "@vueuse/core";

useColorMode({
  initialValue: "dark",
})**/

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
/**.dark body {
  background-color: var(--default-background-body);

  color: white;
}**/

.layout {
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;

  margin: 0 auto;

  min-height: 100svh;
  max-width: var(--layout-wrap);

  user-select: none;
}

.main {
  flex: 1;
}
</style>