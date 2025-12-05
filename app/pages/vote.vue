<script setup>
import Layout from "@/layouts/layout.vue";

const to_be_decided = ref('Unknown')
</script>

<template>
  <Layout page-title="CoreCraft | Vote" page-description="Shows active vote sites with information about any vote rewards">
    <div class="title">
      <h1>Vote to support the server!</h1>
    </div>

    <div class="vote-container">
      <div class="vote-rewards">
        <h1 class="vote-rewards-title">Vote Rewards</h1>
        <h2 class="vote-rewards-description">For every vote, you will automatically receive 1x Vote Key and 25 Coins, <br> In addition, at the end of every month. the 3 players with the highest votes will receive the following rewards. <br>
          <br> Rewards: <br> 1) 500 Coins <br> 2) 25 Vote Keys <br> 3) 100k In-Game Cash
        </h2>
      </div>

      <div class="vote-grid">
        <NuxtLink to="https://www.planetminecraft.com/server/corecraft-pvp-152/" style="text-decoration: none">
          <div class="vote-item">
            <span><Icon name="mdi:external-link" class="icon"/>PlanetMinecraft</span>
          </div>
        </NuxtLink>

        <div v-text="to_be_decided" class="unavailable"/>
        <div v-text="to_be_decided" class="unavailable"/>
        <div v-text="to_be_decided" class="unavailable"/>
        <div v-text="to_be_decided" class="unavailable"/>
        <div v-text="to_be_decided" class="unavailable"/>
      </div>
    </div>
  </Layout>
</template>

<style scoped>
.title {
  width: 100%;

  margin: 0 auto;

  font-size: clamp(1rem, 0.8vw + 1.4rem, 2.5rem);

  text-align: center;
}

.vote-rewards {
  background-color: #273644;

  border-radius: 10px;

  margin: 0 auto;

  padding: min(0.9rem, 8%);

  max-width: 55%;

  font-size: clamp(0.50rem, 1.3vw + 0.5rem, 0.60rem);

  align-content: center;
  text-align: center;
}

.vote-grid {
  display: grid;
  place-items: center;
  grid-template-columns: repeat(auto-fit, minmax(min(50%, 14rem), 2fr));

  justify-self: center;

  width: 50%;

  margin-top: 0.8rem;

  justify-content: center;

  gap: 0.5rem;
}

.vote-item, .unavailable {
  height: clamp(2rem, 4vw, 2.5rem);
  width: 10rem;

  margin-top: 1.8rem;

  color: white;

  border-radius: 0.4rem;

  background-color: var(--button-color);

  font-size: clamp(0.8rem, 1.3vw, 0.65rem);

  text-decoration: none;

  display: grid;
  place-items: center;
}

.unavailable:hover {
  cursor: not-allowed;
}

.vote-item:hover {
  border-color: var(--button-color);
  border-style: solid;
  border-width: 1px;
  border-radius: 0.4rem;

  background-color: transparent;

  cursor: pointer;
}

.icon {
  display: flex;
  float: left;
  margin-top: 0.05rem;
  margin-right: 0.2rem;
}
</style>