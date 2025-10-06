<script setup>
import Header from "@/components/ui/header.vue";
import Footer from "@/components/ui/footer.vue";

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
</script>

<template>
  <div class="layout">
    <Header/>

    <main>
      <slot></slot>
    </main>

    <Footer/>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;

  margin: 0 auto;

  min-height: 100vh;
  max-width: 100vw;

  width: var(--layout-width);

  user-select: none;
}
</style>