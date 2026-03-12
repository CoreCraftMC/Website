<script lang="ts">
import {defineComponent} from 'vue'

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
      <input type="text" id="name" size="20" placeholder="Enter your player name!" spellcheck="false">
    </div>

    <div class="vote-category">
      <h2 class="category-title">Minecraft</h2>

      <div class="vote-item-container">
        <div class="vote-item">
          <h3 class="vote-title">PlanetMinecraft</h3>

          <span class="vote-desc">Reward: Vote Crate <span class="vote-sub">Cooldown: 24 Hours</span></span>

          <Button text="Vote Now"
                  font-size="1.2rem"
                  color="green"
                  is-link
                  url="https://www.planetminecraft.com/server/corecraft-pvp-152/"
          />
        </div>
        <div class="vote-item">
          <h3 class="vote-title">PlanetMinecraft</h3>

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

      <div class="vote-item-container">
        <div class="vote-item">
          <h3 class="vote-title">TopG.org</h3>

          <span class="vote-desc">Reward: Vote Crate <span class="vote-sub">Cooldown: 24 Hours</span></span>

          <Button text="Vote Now"
                  font-size="1.2rem"
                  color="green"
                  is-link
                  url="https://www.planetminecraft.com/server/corecraft-pvp-152/"
          />
        </div>
        <div class="vote-item">
          <h3 class="vote-title">TopG.org</h3>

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
  background-color: var(--default-darker-body);

  display: flex;
  flex-direction: column;
  place-items: center;

  grid-area: vote;
}

.vote-category {
  /**display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  column-gap: 6%;**/

  display: flex;
  flex-direction: column;
  place-items: center;

  width: 30%;

  gap: 19px;
}

.vote-item-container {
  display: flex;
  flex-direction: row;

  gap: 22px;
}

.vote-item {
  background-color: var(--default-secondary-body);

  place-items: center;
  text-align: center;
}

.vote-title {
  font-size: 29px;
}
</style>