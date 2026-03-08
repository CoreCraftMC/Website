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

  text-align: center;
  align-self: center;

  font-size: clamp(0.8rem, 1.3vw, 1rem);

  margin-top: 1rem;

  width: 100%;
}

.button {
  color: white;

  height: 1.5rem;
  width: 1.5rem;
}

.button:hover {
  color: var(--default-button);
}
</style>