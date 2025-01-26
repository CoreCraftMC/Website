<script setup lang="ts">
definePageMeta({
  layout: 'dark'
})
</script>

<template>
  <div class="wrapper">
    <div class = "container">
      <h1 class="title">CoreCraft</h1>

      <p class="status">Welcome to the Official CoreCraft PvP Website! We are currently not open.</p>

      <NuxtLink to="https://discord.gg/xaWTAyk2bX" id="button" class="button-text" target="_blank" rel="noopener noreferrer">
        Discord
      </NuxtLink>

      <NuxtLink to="https://bsky.app/profile/corecraft.me" id="button" class="button-text" target="_blank" rel="noopener noreferrer">
        Twitter
      </NuxtLink>

      <NuxtLink to="https://corecraft.tebex.io" id="button" class="button-text" target="_blank" rel="noopener noreferrer">
        Store
      </NuxtLink>
    </div>

  </div>
</template>

<style scoped>
.wrapper {
  margin: 0 auto;

  border-radius: 6px;

  justify-content: center;
  align-items: center;

  max-width: 100vw;
  min-height: 100vh;
}

.container {
  max-width: 1280px;
  height: 1024px;
}

.title {
  font-size: 4rem;
}

.status {
  font-family: Monospaced,ui-rounded;
  font-weight: bold;

  background-image: linear-gradient(#F14149,#E43374);
  background-clip: text;
  -webkit-text-fill-color: transparent;
  -webkit-background-clip: text;
}

#button {
  border: #6121ff solid 2px;
  border-radius: 15px;

  margin: 7px;
  padding: 15px;
  display: inline-block;
}

#button:hover {

}

.button-text {
  color: white;
  text-align: center;
  text-decoration: none;
}
</style>