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

</script>

<template>
  <Head>
    <Title>{{ props.pageTitle }}</Title>

    <Meta name="description" :content="props.pageDescription" />
  </Head>

  <Header/>

  <Footer/>
</template>