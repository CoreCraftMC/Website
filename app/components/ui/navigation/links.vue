<template>
  <nav>
    <div class="links">
      <NuxtLink to="/" class="link">Home</NuxtLink>
      <NuxtLink to="/vote" class="link">Vote</NuxtLink>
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
  display: inherit;
  text-transform: uppercase;
  margin-right: 2.5rem;
}

.link {
  color: white;

  text-decoration: none;

  margin-right: 1.3rem;

  line-height: 3rem;

  font-size: 0.9rem;
  font-weight: bold;
}

.link:hover {
  color: var(--button-color);
}
</style>