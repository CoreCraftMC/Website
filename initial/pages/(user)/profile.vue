<script setup lang="ts">
import Layout from "@/layouts/layout.vue";
</script>

<template>
  <Layout page-title="CoreCraft | Profile" page-description="User Profile">
    <div class="container">

      <div class="header">
        <NuxtImg class="banner" src="banner.gif" preload alt="Ryder Belserion's Banner"></NuxtImg>

        <NuxtImg class="avatar" src="avatar.webp" alt="Ryder Belserion's Avatar"></NuxtImg>

        <p class="name">Ryder Belserion</p>
      </div>

      <div class="about-me">
        <p class="about-header">About Me</p>

        <p class="about-text">gear grinding, bolt picking, copper veined, rust bucket looking motherfucker</p>
      </div>

      <div class="chat-box">

      </div>
    </div>
  </Layout>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;

  margin: 0 auto;

  width: 65%;
  height: 45rem;
}

.header {
  display: flex;
  flex-direction: column;

  height: 25rem;
}

.header > .banner {
  height: 13rem;
  width: 100%;

  border-radius: 13px;

  margin: 0 auto;
}

.header > .avatar {
  padding-top: 0.8rem;

  height: 128px;
  width: 128px;

  margin: 0 auto;

  border-radius: 50%;
}

.header > .name {
  padding-top: 0.8rem;

  font-size: 1.5rem;

  justify-content: center;

  display: flex;
  margin: 0 auto;
}

.about-me {
  background-color: var(--bg-extra);

  height: 10em;

  max-width: 20rem;
}

.about-header {
  background-color: var(--bg-dark);

  padding-top: 0.6rem;
  padding-bottom: 0.8rem;
  padding-left: 0.7rem;

  margin: 0;

  font-size: 1.2rem;
}

.about-text {
  padding-top: 1.2rem;
  padding-left: 0.9rem;
  padding-right: 0.8rem;

  height: 100%;

  overflow: hidden;

  line-clamp: 3;

  -webkit-line-clamp: 3;
}
</style>