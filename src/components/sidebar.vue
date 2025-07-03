<template>
  <div class="wrapper">
    <NuxtLink to="/" aria-label="home_button"><Icon name="ic:home" class="button"/></NuxtLink>
    <NuxtLink to="https://discord.com/invite/xaWTAyk2bX" aria-label="corecraft_discord_server"><Icon name="ic:sharp-discord" class="button"/></NuxtLink>
    <NuxtLink to="https://www.youtube.com/@CoreCraftNetwork" aria-label="corecraft_youtube_channel"><Icon name="uil:youtube" class="button"/></NuxtLink>
    <NuxtLink to="https://twitter.com/CoreCraftRealms" aria-label="corecraft_twitter"><Icon name="uil:twitter" class="button"/></NuxtLink>
  </div>
</template>

<style scoped>
.wrapper {
  width: 2.813rem;
  max-width: 4.063rem;

  background-color: var(--secondary-body);

  flex-direction: column;
  display: flex;

  padding: 2rem 1rem 1rem 1.563rem;

  user-select: none;

  float: left;
}

.button {
  color: white;

  height: 2rem;
  width: 2rem;

  padding-bottom: 1.3em;
}

.button:hover {
  color: var(--button-color);
}
</style>
<script setup lang="ts">
</script>