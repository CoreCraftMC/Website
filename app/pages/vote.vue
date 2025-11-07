<script setup>
import Layout from "@/layouts/layout.vue";
</script>

<template>
  <Layout page-title="CoreCraft | Vote" page-description="Shows active vote sites with information about any vote rewards">
    <div class="title">
      <h1>Vote to support the server!</h1>
    </div>

    <div class="vote-container">
      <div class="vote-rewards">
        <h1 class="vote-rewards-title">Vote Rewards</h1>
        <h2 class="vote-rewards-description">For every vote, you will automatically receive a key to open the Vote crate, <br> In addition, at the end of every month. the 3 players with the highest votes will receive the following rewards. <br>
          <br> Rewards <br> 1) Lorem <br> 2) Ipsum
        </h2>
      </div>

      <div class="vote-grid">
        <NuxtLink to="https://www.planetminecraft.com/server/corecraft-pvp-152/" class="vote-item">
          <p>PlanetMinecraft</p>
          <!--<Icon name=""></Icon>-->
        </NuxtLink>
        <NuxtLink class="unavailable">
          <p>TBD</p>
        </NuxtLink>
        <NuxtLink class="unavailable">
          <p>TBD</p>
        </NuxtLink>
        <NuxtLink class="unavailable">
          <p>TBD</p>
        </NuxtLink>
        <NuxtLink class="unavailable">
          <p>TBD</p>
        </NuxtLink>
        <NuxtLink class="unavailable">
          <p>TBD</p>
        </NuxtLink>
      </div>
    </div>
  </Layout>
</template>

<style scoped>
.title {
  border-color: white;
  border-style: solid;
  padding: 0.7rem;

  width: 50%;

  display: flex;
  justify-content: center;

  margin: 0 auto;

  box-sizing: border-box;
}

.vote-container {
  display: block;
}

.vote-rewards {
  display: block;
}

.vote-grid {
  display: grid;
}

.vote-item, .unavailable {
  height: 2.5rem;
  width: 10rem;

  margin-top: 2.3rem;

  color: white;

  border-radius: 0.4rem;

  background-color: var(--button-color);

  justify-content: center;
  align-items: center;
  display: flex;
}

.vote-item:hover {
  border-color: var(--button-color);
  border-style: solid;
  border-width: 1px;
  border-radius: 0.4rem;

  background-color: transparent;

  cursor: pointer;
}

.unavailable:hover {
  cursor: not-allowed;
}

.vote-rewards {
  display: grid;

  background-color: #273644;

  border-radius: 10px;

  max-width: 31.25rem;
  width: 31.25rem;
}

.vote-rewards-title {
  font-size: 1.4rem;
}

.vote-rewards-description {
  font-size: 0.8rem;
}
</style>