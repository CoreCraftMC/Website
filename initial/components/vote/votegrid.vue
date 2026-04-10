<script lang="ts">
import {defineComponent, ref } from 'vue'

import Button from "~/components/buttons/custom/button.vue";

export default defineComponent({
  name: "VoteGrid",
  components: {
    Button
  }
})

</script>

<template>
  <div class="vote-container">
    <div class="vote-name">
      <input type="text" id="name" size="20" placeholder="Enter your player name!" spellcheck="false"/>
    </div>

    <div class="vote-category">
      <h2 class="category-title">Minecraft</h2>

      <div class="vote-wrapper">
        <div class="vote-item">
          <h2 class="vote-title">PlanetMinecraft</h2>

          <span class="vote-desc">Reward: Vote Crate <span class="vote-sub">Cooldown: 24 Hours</span></span>

          <Button text="Vote Now"
                  font-size="1.2rem"
                  color="green"
                  is-link
                  url="https://www.planetminecraft.com/server/corecraft-pvp-152/"
          />
        </div>
        <div class="vote-item">
          <h2 class="vote-title">PlanetMinecraft</h2>

          <span class="vote-desc">Reward: Vote Crate <span class="vote-sub">Cooldown: 24 Hours</span></span>

          <Button text="Vote Now"
                  font-size="1.2rem"
                  color="green"
                  is-link
                  url="https://www.planetminecraft.com/server/corecraft-pvp-152/"
          />
        </div>
      </div>
    </div>

    <div class="vote-category">
      <h2 class="category-title">Discord</h2>

      <div class="vote-wrapper">
        <div class="vote-item">
          <h2 class="vote-title">TopG.org</h2>

          <span class="vote-desc">Reward: Vote Crate <span class="vote-sub">Cooldown: 24 Hours</span></span>

          <Button text="Vote Now"
                  font-size="1.2rem"
                  color="green"
                  is-link
                  url="https://www.planetminecraft.com/server/corecraft-pvp-152/"
          />
        </div>
        <div class="vote-item">
          <h2 class="vote-title">TopG.org</h2>

          <span class="vote-desc">Reward: Vote Crate <span class="vote-sub">Cooldown: 24 Hours</span></span>

          <Button text="Vote Now"
                  font-size="1.2rem"
                  color="green"
                  is-link
                  url="https://www.planetminecraft.com/server/corecraft-pvp-152/"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.vote-container {
  background-color: var(--bg-dark);

  display: flex;
  flex-direction: column;
  place-items: center;

  grid-area: vote;
}

.vote-category {
  .vote-wrapper {
    display: flex;
    flex-direction: row;

    gap: 20px;

    min-width: 100%;
  }

  .vote-item {
    background-color: var(--bg-extra);

    width: 100%;

    place-items: center;
    text-align: center;
  }

  @media screen and (max-width: 600px) {
    .vote-wrapper {
      flex-direction: column;
    }
  }

  .vote-title {
    font-size: clamp(0.5rem, 3llvw, 1rem);
  }

  .vote-desc {
    display: flex;
    flex-direction: column;

    gap: 10px;

    font-size: clamp(50%, 3llvw, 1rem);
  }

  display: flex;
  flex-direction: column;
  place-items: center;

  min-width: 30%;

  gap: 20px;
}
</style>