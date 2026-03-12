<script setup lang="ts">
defineProps({
  current: {
    type: String,
    required: false,
    default: ''
  }
})
</script>

<template>
  <nav>
    <div class="links">
      <NuxtLink to="/" class="link"><span :class="{ 'is-empty': current === '' }">Home</span></NuxtLink>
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

.is-empty:before {
  background-color: red;

  width: 10px;
}

.links {
  display: flex;
  flex-direction: row;

  text-transform: uppercase;

  margin-right: clamp(0.5rem, 4vw, 3.4rem);

  max-height: 80%;
}

.link {
  color: white;

  text-decoration: none;

  line-height: 3rem;

  font-size: 0.9rem;
  font-weight: bold;
}

.link:before {
  background: red;
}

.link > span {
  padding: 0.4rem;
}

.link:hover {
  color: var(--default-button);
}
</style>