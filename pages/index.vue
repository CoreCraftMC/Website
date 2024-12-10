<script setup lang="ts">
definePageMeta({
  layout: 'dark'
})

const route = useRoute()
</script>

<template>
  <div>
    <h1>The home page!</h1>
    <p>Current route: {{ route.path }}</p>

    <NuxtLink to="/vote">Vote Page</NuxtLink>
  </div>
</template>