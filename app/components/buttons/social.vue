<script setup lang="ts">
defineProps({
  flexType: {
    type: String,
    required: false,
    default: 'row'
  }
})
</script>

<template>
  <div class="buttons">
    <NuxtLink to="https://discord.com/invite/xaWTAyk2bX" aria-label="corecraft_discord_server"><Icon name="ic:sharp-discord" class="button"/></NuxtLink>
    <NuxtLink to="https://www.youtube.com/@CoreCraftNetwork" aria-label="corecraft_youtube_channel"><Icon name="uil:youtube" class="button"/></NuxtLink>
    <NuxtLink to="https://twitter.com/CoreCraftRealms" aria-label="corecraft_twitter"><Icon name="uil:twitter" class="button"/></NuxtLink>
  </div>
</template>

<style scoped>
.buttons {
  display: flex;
  flex-direction: v-bind(flexType);

  margin: 0 auto;

  justify-content: center;
}

.button {
  color: white;

  text-align: center;

  height: 32px;
  width: 32px;

  margin: auto 0.438rem auto 0.563rem;

  padding-bottom: 1.3rem;
}

.button:hover {
  color: var(--default-button);
}
</style>