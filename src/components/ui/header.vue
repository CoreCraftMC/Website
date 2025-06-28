<script setup>
import SearchBox from '@/components/searchbox.vue';
</script>

<template>
  <header>
    <div class="search-container">
      <!--<div class="ip_address">
        <h1>PLAY.CORECRAFT.ME</h1>
      </div>-->

      <SearchBox/>
    </div>
  </header>
</template>

<style scoped>
header {
  height: 8em;

  background-color: var(--secondary-body);

  display: flex;
}

.search-container {
  margin: 0 auto;
}

.ip_address {
  font-size: 8px;

  font-family: "JetBrains Mono Thin", sans-serif;

  background-color: var(--button-color);

  text-align: center;

  margin-left: 3em;

  border-radius: 5px;
  width: 25em;
  height: 5em;
}
</style>