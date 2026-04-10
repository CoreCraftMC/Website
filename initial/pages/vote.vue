<script setup>
import Layout from "@/layouts/layout.vue";
import VoteGrid from "~/components/vote/votegrid.vue";
</script>

<template>
  <Layout page-title="CoreCraft | Vote" page-description="Shows active vote sites with information about any vote rewards">
    <div class="container">
      <h1 class="title">Vote to support the server!</h1>

      <VoteGrid/>

      <div class="top-voters">
        <span class="vote-user-1 vote-user">1. ryderbelserion 120 votes</span>
        <span class="vote-user-2 vote-user">2. Violators 50 votes</span>
        <span class="vote-user-3 vote-user">3. PugsForLife 37 votes</span>
        <span class="vote-user-4 vote-user">4. Ashrune 20 votes</span>
        <span class="vote-user-5 vote-user">5. Rukkhadevata 10 votes</span>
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

  @media screen and (max-width: 600px) {
    .container {
      display: flex;
      flex-direction: column;

      background-color: red;
    }
  }

  .title {
    grid-area: title;
    text-align: center;

    /**font-size: clamp(1rem, 0.8lvw + 1.4rem, 2.5rem);**/
  }

  .top-voters {
    display: flex;
    flex-direction: column;

    .vote-user {

    }
  }

  .vote-rewards {
    display: flex;
    flex-direction: row;

    background-color: rebeccapurple;

    .per-vote {
      span {

      }
    }
  }

  /**display: grid;
  grid-template-areas:
   "title title"
   "rewards leaderboards"
   "links placeholder";
   ;**/
}

/**.container > .vote-rewards-grid {
  place-items: center;
  text-align: center;

  background-color: var(--bg-extra);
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
  height: clamp(2rem, 4lvw, 2.5rem);

  width: 30%;

  color: white;

  border-radius: 0.4rem;

  background-color: var(--primary);

  font-size: clamp(0.4rem, 1.3lvw, 1.1rem);

  text-decoration: none;

  display: grid;
  place-items: center;
}

.container > .vote-grid > .vote-item:hover {
  border-color: var(--primary);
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