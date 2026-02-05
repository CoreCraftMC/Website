<script setup lang="ts">
import Layout from "@/layouts/layout.vue";
import Social from "@/components/buttons/social.vue";
</script>

<template>
  <Layout page-title="CoreCraft | Home" page-description="CoreCraft is modern Minecraft server where you can interact with other players, bring your friends, and climb your way to the top of the server. Don't be shy!">
    <div class="container">
      <div class="info">
        <span class="title">Welcome to <span class="subtext"></span></span>

        <Social flex-type="row"/>

        <div class="news-feed" style="float: left;">
          <h1>Hello</h1>
        </div>

        <div class="right-sidebar" style="float: right;">
          <div class="top_container">
            <p>Hello</p>
          </div>

          <div class="top_container">
            <p>Hello</p>
          </div>

          <div class="top_container">
            <p>Hello</p>
          </div>
        </div>
      </div>
    </div>
  </Layout>
</template>

<style scoped>
.news-feed {
  background-color: var(--darker-body);

  display: flex;
  flex-direction: column;

  width: 60%;
}

.right-sidebar {
  background-color: var(--darker-body);

  display: flex;
  flex-direction: column;

  width: 40%;
}

.top_container {
  background-color: var(--secondary-body);

  width: 70%;

  display: flex;
  justify-content: center;
  align-self: center;
}

.container {
  display: flex;
  flex-direction: column;

  margin: 0 auto;
  width: 70%;
}

.info {
  /**border-color: white;
  border-style: solid;**/
  box-sizing: border-box;
  padding: 0.7rem;

  text-align: center;
}

.title {
  font-weight: bold;

  font-size: clamp(1rem, 0.8vw + 1.4rem, 2.5rem);
}

.subtext::before {
  content: 'Core';
  color: var(--button-color);
}

.subtext::after {
  content: 'Craft';
}
</style>