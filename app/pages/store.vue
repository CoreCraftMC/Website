<script setup>
import tebex from "@tebexio/tebex.js";
import Layout from "~/layouts/layout.vue";

const ident = ref("");

// something to fetch the ident here

tebex.checkout.on("payment:open", (event) => {
  console.log("Payment menu opened!", event);
});
</script>

<template>
  <Layout page-title="CoreCraft | Store" page-description="Donate to support our server!">
    {{ tebex.checkout }}
  </Layout>
</template>