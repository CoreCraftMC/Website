<script setup lang="ts">
definePageMeta({
  layout: 'dark'
})

const route = useRoute()
</script>

<template>
  <div>
    <h1>The voting Page!</h1>
    <p>Current route: {{ route.path }}</p>

    <NuxtLink to="/vuejs/public">Home Page</NuxtLink>
  </div>
</template>