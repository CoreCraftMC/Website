<script>

</script>

<template>
  <header>
    <div class="navigation-bar">
      <Icon name="ic:outline-menu" class="icon"/>

      <NuxtLink to="https://discord.com/invite/xaWTAyk2bX" class="button" aria-label="corecraft_discord_server"><Icon name="mdi:discord" class="icon"/></NuxtLink>
      <NuxtLink to="https://www.youtube.com/@CoreCraftNetwork" class="button" aria-label="corecraft_youtube_channel"><Icon name="uil:youtube" class="icon"/></NuxtLink>
      <NuxtLink to="https://twitter.com/CoreCraftRealms" class="button" aria-label="corecraft_twitter"><Icon name="uil:twitter" class="icon"/></NuxtLink>
    </div>
  </header>
</template>

<style scoped>
header {
  height: 15em;

  display: flex;
}

.icon {
  color: white;

  height: 2.1em;
  width: 2.1em;

  display: flex;

  padding-bottom: 0.8em;
}

.icon:hover {
  color: var(--button-color);
}

@media only screen and (max-width: 1000px) {
  .button {
    display: none;
  }
}

.navigation-bar {
  flex-direction: column;
  display: flex;

  padding: 1em 2em;

  user-select: none;
}
</style>