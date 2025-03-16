<script>

</script>

<template>
  <header>
    <div class="navigation-bar">
      <Icon name="ic:outline-menu" class="icon"/>

      <div class="social-links">
        <a href="https://discord.com/invite/xaWTAyk2bX" aria-label="corecraft_discord_server"><Icon name="mdi:discord" class="icon"/></a>
        <a href="https://www.youtube.com/@CoreCraftNetwork" aria-label="corecraft_youtube_channel"><Icon name="uil:youtube" class="icon"/></a>
        <a href="https://twitter.com/CoreCraftRealms" aria-label="corecraft_twitter"><Icon name="uil:twitter" class="icon"/></a>
      </div>
    </div>
  </header>
</template>

<style scoped>
header {
  height: 35em;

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
  .icon {
    color: red;
  }
}

.navigation-bar {
  flex-direction: column;
  display: flex;

  padding: 1em 2em;

  user-select: none;
}

.social-links {
  padding-top: 2.5em;
}
</style>