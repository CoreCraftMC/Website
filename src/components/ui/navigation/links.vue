<template>
  <nav>
    <div class="links">
      <NuxtLink to="/" class="link">Home</NuxtLink>
      <NuxtLink to="/history" class="link">History</NuxtLink>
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
  display: inherit;
  text-transform: uppercase;
  margin-right: 2.5rem;
}

.link {
  color: white;

  text-align: center;

  text-decoration: none;

  height: 3.5rem;
  width: 3.8rem;

  line-height: 3rem;

  font-size: 0.9rem;
  font-weight: bold;
}

.link:hover {
  color: var(--button-color);
}
</style>