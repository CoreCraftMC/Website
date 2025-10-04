<script setup lang="ts">
import Layout from "@/layouts/layout.vue";
</script>

<template>
  <Layout page-title="CoreCraft | Profile" page-description="User Profile">
    <div class="container">

      <div class="header">
        <NuxtImg class="avatar" src="/skull.gif" alt="Ryder Belserion's Banner"></NuxtImg>

        <NuxtImg class="avatar" src="/avatar.webp" alt="Ryder Belserion's Avatar"></NuxtImg>

        <p class="name">Ryder Belserion</p>
      </div>

      <div class="content">
        <div class="biography">
          <p class="bio-header">About Me</p>

          <p class="bio-text">gear grinding, bolt picking, copper veined, rust bucket looking motherfucker</p>
        </div>
      </div>

      <!--<div class="left-panel">
        <h1>Left</h1>
      </div>

      <div class="right-panel">
        <h1>Right</h1>
      </div>-->

      <!--<div class="chat">
        <textarea class="input" maxlength="100" placeholder="Send your message here!"/>
      </div>-->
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

.banner {
  height: 13rem;
  width: 100%;

  border-radius: 13px;

  margin: 0 auto;
  display: flex;

  flex: 0;
}

.header > .avatar {
  padding-top: 0.8rem;

  height: 128px;
  width: 128px;

  display: flex;
  margin: 0 auto;
}

.name {
  padding-top: 0.8rem;

  font-size: 1.5rem;

  justify-content: center;

  display: flex;
  margin: 0 auto;
}

.biography {
  background-color: var(--secondary-body);

  height: 100%;

  max-width: 20rem;
}

.bio-header {
  background-color: var(--darker-body);

  padding-top: 0.6rem;
  padding-bottom: 0.8rem;
  padding-left: 0.7rem;

  font-size: 1.2rem;
}

.bio-text {
  padding-left: 0.9rem;
  padding-right: 0.8rem;

  height: 100%;

  overflow: hidden;

  -webkit-line-clamp: 3;
}

/**.left-panel {
  width: 50%;
}

.right-panel {
  display: flex;
  justify-content: flex-end;
  flex: 1;
}**/

/**.chat {
  display: flex;
}

.chat > .input {
  max-height: 8.5rem;
  max-width: 25rem;

  height: 6.5rem;
  width: 17.5rem;

  background-color: var(--background-body);

  border-radius: 0.3rem;

  resize: none;
}

.chat > .input::selection {
  border-color: var(--hover-color);
}**/
</style>