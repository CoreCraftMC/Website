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
  margin-top: auto;
  width: 100%;
}

span {
  font-size: 1rem;
}

.button {
  color: white;

  height: 1.5rem;
  width: 1.5rem;
}

.button:hover {
  color: var(--button-color);
}
</style>