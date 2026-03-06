<script setup>
import Layout from "~/layouts/layout.vue";
</script>

<template>
  <Layout page-title="CoreCraft | Home" page-description="CoreCraft is modern Minecraft server where you can interact with other players, bring your friends, and climb your way to the top of the server. Don't be shy!">
    <div class="container">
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
.servers {
  display: flex;

  width: 50%;
}

.server {
  border-color: var(--button-color);
  border-radius: 30px;
  border-style: solid;

  width: 20rem;
  height: 7.5rem;

  font-size: 0.8rem;

  text-align: center;
}
</style>