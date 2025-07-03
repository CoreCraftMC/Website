<script setup lang="ts">
import Links from "@/components/ui/navigation/links.vue";
</script>

<template>
  <header>
    <NuxtLink to="/"><img src="/graphics/avatar.png" alt="Avatar"/></NuxtLink>

    <Links/>
  </header>
</template>

<style scoped>
header {
  display: flex;

  margin-top: 1.5rem;
}

img {
  height: 3rem;
  width: 3rem;

  border-radius: 50%;
  align-self: center;
  margin-left: 1rem;
}
</style>