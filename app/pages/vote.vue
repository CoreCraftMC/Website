<script setup>
import Layout from "@/layouts/layout.vue";
import Button from "~/components/buttons/custom/button.vue";
import VoteGrid from "~/components/vote/votegrid.vue";

const to_be_decided = ref('Unknown')
</script>

<template>
  <Layout page-title="CoreCraft | Vote" page-description="Shows active vote sites with information about any vote rewards">
    <div class="container">
      <h1 class="title">Vote to support the server!</h1>

      <VoteGrid/>

      <div class="top-voters">
        <span class="vote-user-2 vote-user">1. ryderbelserion 120 votes</span>
        <span class="vote-user-2 vote-user">2. Violators 50 votes</span>
        <span class="vote-user-2 vote-user">3. PugsForLife 37 votes</span>
        <span class="vote-user-2 vote-user">4. Ashrune 20 votes</span>
        <span class="vote-user-2 vote-user">5. Rukkhadevata 10 votes</span>
      </div>

      <div class="vote-rewards">
        <div class="per-vote">
          <span>Per Vote</span>
          <ul>
            <li>1x Vote Key</li>
            <li>5 Coins</li>
          </ul>
        </div>
        <div class="monthly-vote">
          <span>Monthly Vote</span>
          <ul>
            <li>25x Vote Keys</li>
            <li>100k In-game Cash</li>
            <li>500 Coins</li>
          </ul>
        </div>
      </div>

      <!--<div class="vote-rewards-grid">
        <h2 class="title">Vote Rewards</h2>
        <h3 class="description">For every vote, you will automatically receive 1x Vote Key and 5 Coins, <br> In addition, at the end of every month. the 3 players with the highest votes will receive the following rewards. <br>
          <br> Rewards: <br> 1) 500 Coins <br> 2) 25 Vote Keys <br> 3) 100k In-Game Cash
        </h3>
      </div>

      <div class="vote-grid">
        <NuxtLink to="https://www.planetminecraft.com/server/corecraft-pvp-152/" class="vote-item">
          <span class="icon"><Icon name="mdi:external-link"/>PlanetMinecraft</span>
        </NuxtLink>

       <div v-text="to_be_decided" class="unavailable"/>
      </div>

      <div class="vote-lb">
        <div class="vote-header">
          <h2>Top 5 Voting Players</h2>

          <span>Monthly</span>
          <span>Weekly</span>
        </div>

        <div class="vote-users">
          <span class="vote-user-2 vote-user">1. ryderbelserion 120 votes</span>
          <span class="vote-user-2 vote-user">2. Violators 50 votes</span>
          <span class="vote-user-2 vote-user">3. PugsForLife 37 votes</span>
          <span class="vote-user-2 vote-user">4. Ashrune 20 votes</span>
          <span class="vote-user-2 vote-user">5. Rukkhadevata 10 votes</span>
        </div>
      </div>-->
    </div>
  </Layout>
</template>

<style scoped>
.container {
  display: grid;

  grid-template-areas:
      "title title"
      "vote vote"
  ;

  /**display: grid;
  grid-template-areas:
   "title title"
   "rewards leaderboards"
   "links placeholder";
   ;**/
}

.container > .title {
  grid-area: title;
  text-align: center;

  /**grid-area: title;

  font-size: clamp(1rem, 0.8vw + 1.4rem, 2.5rem);

  text-align: center;**/
}

/**.container > .vote-rewards-grid {
  place-items: center;
  text-align: center;

  background-color: var(--default-secondary-body);
  border-radius: 0.5rem;

  width: 70%;
}

.container > .vote-grid {
  display: flex;
  flex-direction: column;

  border-radius: 0.5rem;

  place-items: center;

  grid-area: links;

  gap: 0.8rem;
  width: 70%;

  padding-top: 2rem;
}

.container > .vote-grid > .vote-item, .unavailable {
  height: clamp(2rem, 4vw, 2.5rem);

  width: 30%;

  color: white;

  border-radius: 0.4rem;

  background-color: var(--default-button);

  font-size: clamp(0.4rem, 1.3vw, 1.1rem);

  text-decoration: none;

  display: grid;
  place-items: center;
}

.container > .vote-grid > .vote-item:hover {
  border-color: var(--default-button);
  border-style: solid;
  border-width: 1px;
  border-radius: 0.4rem;

  background-color: transparent;

  cursor: pointer;
}

.container > .vote-lb {

}

.container > .vote-lb > .vote-header {
  text-align: center;
}

.container > .vote-lb > .vote-users {
  flex-direction: column;
  display: flex;
  place-items: center;

  width: 100%;

  gap: 1.3rem;
}

.container > .vote-lb > .vote-users > .vote-user {
  box-shadow: 0.0rem 0.1rem rgba(255, 255, 255, 0.6);
}

.container > .vote-grid > .vote-item > .icon {
  place-items: center;
  display: flex;
  gap: 0.2rem;
}

.container > .vote-grid > .unavailable {
  cursor: not-allowed;
}

.container > .vote-lb {
  grid-area: leaderboards;
}**/
</style>