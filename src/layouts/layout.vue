<script setup>
import Header from "~/components/ui/header.vue";
import Footer from "~/components/ui/footer.vue";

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
  ogTitle: props.pageTitle,
  ogSiteName: "CoreCraft",
  description: props.pageDescription,
  ogDescription: props.pageDescription,

  twitterDescription: "One of the oldest Minecraft servers to date, founded in 1.5.2 with a heavy pvp environment. That hasn't changed.",
  twitterSite: "@CoreCraftRealms",
  twitterCard: "summary",
})

</script>

<template>
  <Header/>

  <Footer/>
</template>