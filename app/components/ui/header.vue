<script setup lang="ts">
/**import { useColorMode } from '@vueuse/core'

const mode = useColorMode()

const isDark = computed(() => mode.value === 'dark');

const toggle = () => {
  mode.value = isDark.value ? 'light' : 'dark';
};**/
</script>

<template>
  <div class="container">
    <div class="left-grid">
      <Icon name="material-symbols:menu" class="icon disabled"/>
    </div>

    <div class="navigation-grid">
      <NuxtLink to="/" class="link text">Home</NuxtLink>

      <NuxtLink to="/" class="link text disabled">Staff</NuxtLink>

      <NuxtImg class="avatar" src="logo.png" alt="Logo" width="54" height="54" style="border-radius: 3rem"/>

      <NuxtLink to="/" class="link text disabled">Store</NuxtLink>
      <NuxtLink to="/vote" class="link text">Vote</NuxtLink>

      <!--<NuxtLink to="/history" class="link">History</NuxtLink>-->
    </div>

    <div class="right-grid">
      <!--<Icon :name="mode === 'dark' ? 'material-symbols:moon-stars' : 'material-symbols:clear-day-rounded'" class="icon"/>-->

      <span class="text disabled" style="padding-right: 0.4rem;">Sign In</span>

      <NuxtLink to="https://discord.gg/w7yCw4M9za" class="link"><Icon class="icon" name="ic:baseline-discord"/></NuxtLink>
      <NuxtLink to="https://twitter.com/CoreCraft_NW" class="link"><Icon class="icon" name="mdi:twitter"/></NuxtLink>
      <NuxtLink to="https://www.youtube.com/@CoreCraftNetwork" class="link"><Icon class="icon" name="mdi:youtube"/></NuxtLink>
      <Icon name="material-symbols:moon-stars" class="icon disabled"/>
    </div>
  </div>

  <!--<div class="secondary-container">
    <NuxtLink to="https://discord.gg/w7yCw4M9za" class="link"><Icon class="icon" name="ic:baseline-discord"/></NuxtLink>
    <NuxtLink to="https://twitter.com/CoreCraft_NW" class="link"><Icon class="icon" name="mdi:twitter"/></NuxtLink>
    <NuxtLink to="https://www.youtube.com/@CoreCraftNetwork" class="link"><Icon class="icon" name="mdi:youtube"/></NuxtLink>
  </div>-->
</template>

<style scoped>
.container {
  display: flex;
  place-items: center;

  height: 4rem;

  font-size: clamp(1.0rem, 1.4vw, 1.2rem);

  box-shadow: 0.0rem 0.1rem rgba(255, 255, 255, 0.6);
}

.container > .navigation-grid {
  display: flex;
  place-items: center;
  justify-content: center;

  height: 1.5rem;

  gap: 0.9rem;

  width: 50%;
}

.container > .left-grid {
  width: 25%;
}

.container > .right-grid {
  display: flex;
  justify-content: flex-end;
  flex: 1;

  place-items: center;

  gap: 0.4rem;

  width: 25%;
}

.link {
  color: white;

  text-decoration: none;
}

.icon {
  display: flex;

  height: clamp(1.5rem, 1.4vw, 1.9rem);
  width: clamp(1.5rem, 1.4vw, 1.9rem);
}

.icon:hover, .text:hover {
  color: var(--default-button);
}

.disabled {
  cursor: not-allowed;
}

.disabled:hover {
  color: currentColor;
}
</style>