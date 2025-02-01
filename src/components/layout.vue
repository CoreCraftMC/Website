<script lang="ts">
import Header from "~/components/ui/header.vue";
import Footer from "~/components/ui/footer.vue";

export default {
  components: {Footer},
  props: {
    title: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: false
    }
  }
}
</script>

<template>
  <Head>
    <Title>{{ title }}</Title>

    <Meta name="description" :content="description" />
  </Head>

  <Header/>

  <Footer/>
</template>