<script setup lang="ts">
</script>
<template>
  <nav>
    <div class="links">
      <NuxtLink to="/" class="link"><span>Home</span></NuxtLink>
      <NuxtLink to="/vote" class="link"><span>Vote</span></NuxtLink>
      <!--<NuxtLink to="/history" class="link">History</NuxtLink>-->
    </div>
  </nav>
</template>

<style scoped>
nav {
  display: flex;
  justify-content: flex-end;
  flex: 1;
}

.links {
  display: flex;
  flex-direction: row;

  align-items: center;

  text-transform: uppercase;

  margin-right: clamp(0.5rem, 4vw, 1.3rem);
}

.link {
  color: white;

  text-decoration: none;

  line-height: 3rem;

  font-size: 0.9rem;
  font-weight: bold;
}

.link > span {
  padding: 0.5rem;
}

.link:hover {
  color: var(--button-color);
}
</style>