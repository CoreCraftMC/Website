<script>

</script>

<template>
  <header>
    <div class="navigation-bar">
      <img src="~/assets/ui/menu.svg" alt="The menu icon which shows extra options" class="menu-icon"/>

      <div class="social-links">
        <a href="https://discord.com/invite/xaWTAyk2bX" aria-label="corecraft_discord_server"><img src="~/assets/ui/social/discord.svg" alt="The discord logo"/></a>
        <a href="https://www.youtube.com/@CoreCraftNetwork" aria-label="corecraft_youtube_channel"><img src="~/assets/ui/social/youtube.svg" alt="The youtube logo"/></a>
        <a href="https://twitter.com/CoreCraftRealms" aria-label="corecraft_twitter"><img src="~/assets/ui/social/twitter.svg" alt="The twitter logo"/> </a>
      </div>
    </div>
  </header>
</template>

<style scoped>
header {
  height: 35em;

  display: flex;
}

.navigation-bar, .social-links > a > img {
  height: 2.1em;
  width: 2.1em;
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