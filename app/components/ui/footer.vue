<script setup lang="ts">
</script>
<template>
  <footer>
    <NuxtLink to="https://github.com/ryderbelserion" aria-label="corecraft_github"><Icon name="uil:github" class="button"/></NuxtLink>

    <span>
        &copy; 2015-<NuxtTime :datetime="Date.now()" year="numeric"/> | CoreCraft Network
    </span>
  </footer>
</template>

<style scoped>
footer {
  display: flex;
  flex-direction: column;

  font-size: clamp(0.8rem, 1.5lvw, 1rem);

  border-top: 0.125rem solid rgba(255, 255, 255, 0.6);

  padding-bottom: 0.7rem;
  padding-top: 0.7rem;

  place-items: center;
}

.button {
  color: white;

  height: 1.5rem;
  width: 1.5rem;
}

.button:hover {
  color: var(--primary);
}
</style>