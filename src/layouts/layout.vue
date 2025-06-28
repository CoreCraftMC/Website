<script setup>
import Header from "@/components/ui/header.vue";
import Footer from "@/components/ui/footer.vue";
import Sidebar from "@/components/sidebar.vue";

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
  ogImage: "https://ryderbelserion.com/assets/img/characters/beidou.webp",
  ogUrl: "https://corecraft.me",
  ogDescription: props.pageDescription,

  twitterDescription: props.pageDescription,
  twitterSite: "@CoreCraftRealms",
  twitterTitle: props.pageTitle,
  twitterImage: "https://ryderbelserion.com/assets/img/characters/beidou.webp",
  twitterCard: "summary_large_image",
})
</script>

<template>
  <Sidebar/>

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
}

main {
  margin: 0 auto;

  width: var(--wrap);

  max-width: 100%;
  min-height: 100%;
  background-color: var(--secondary-body);
}
</style>