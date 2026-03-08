<script setup>
import Layout from "~/layouts/layout.vue";
</script>

<template>
  <Layout page-title="CoreCraft | Home" page-description="CoreCraft is modern Minecraft server where you can interact with other players, bring your friends, and climb your way to the top of the server. Don't be shy!">
    <div class="container">
      <div class="info">
        <span class="title">Welcome to <span class="subtext"></span></span>

        <p>A word from our sponsor! Testing... testing, is this thing on? If it isn't, oh well. If you are reading this.. It must work!</p>
      </div>
      <!--<div class="servers">
        <div class="server">
          <h1>Prison</h1>
          <p>1/100 Players</p>
          <p>Uptime: 24 days, 7 hours, and 36 minutes</p>
        </div>

        <div class="server">
          <h1>Lobby</h1>
          <p>1/100 Players</p>
          <p>Uptime: 24 days, 7 hours, and 36 minutes</p>
        </div>
      </div>-->
    </div>
  </Layout>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;

  place-items: center;

  padding-top: 0.3rem;

  width: 100%;
}

.info {
  border-color: white;
  border-style: solid;
  box-sizing: border-box;
  padding: 0.7rem;

  text-align: center;
}

.title {
  font-weight: bold;

  font-size: clamp(1.3rem, 3vw, 2rem);
}

.subtext::before {
  content: 'Core';
  color: var(--default-button);
}

.subtext::after {
  content: 'Craft';
}

/**.servers {
  display: grid;
  padding-top: 1.2rem;
  gap: 0.8rem;
}

.server {
  border-radius: 30px;
  border-style: solid;

  width: 20rem;
  height: 7.5rem;

  font-size: 0.8rem;

  text-align: center;
}**/
</style>