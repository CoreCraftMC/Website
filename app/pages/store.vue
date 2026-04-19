<script setup>
import Layout from "~/layouts/layout.vue";

import tebex from '@tebexio/tebex.js';

const portal = () => {
  tebex.portal.init({
    token: "redacted",
    theme: "auto" // Optional
  })

  tebex.portal.launch();
};
</script>

<template>
  <Layout page-title="CoreCraft | Store" page-description="Donate to support our server!">
    <div>
      <button @click="portal">Pay with Tebex</button>
    </div>
  </Layout>
</template>