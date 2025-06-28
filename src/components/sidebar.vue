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
  width: 45px;
  max-width: 65px;

  background-color: var(--secondary-body);

  flex-direction: column;
  display: flex;

  padding: 2em 1em 1em 25px;

  user-select: none;

  float: left;
}

.button {
  color: white;

  height: 32px;
  width: 32px;

  padding-bottom: 1.3em;
}

.button:hover {
  color: var(--button-color);
}
</style>
<script setup lang="ts">
</script>