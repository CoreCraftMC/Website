<script setup lang="ts">
import { useDark, useToggle } from "@vueuse/core";

const isDark = useDark();
const toggleDark = useToggle(isDark);
</script>

<template>
  <div class="container">
    <Icon name="material-symbols:menu" class="icon" style="cursor: not-allowed"></Icon>

    <div class="navigation-grid">
      <span class="text" style="cursor: pointer">Home</span>

      <NuxtImg class="avatar" src="logo.png" alt="Logo" width="54" height="54" style="border-radius: 3rem"/>

      <span class="text" style="cursor: not-allowed">Vote</span>
    </div>

    <div class="right-grid">
      <!--<div v-if="$viewport.isLessOrEquals('tablet')">Mobile</div> if equals 768, it's mobile.
      <div v-else>Current breakpoint: {{ $viewport.breakpointValue('tablet') }}</div>-->

      <NuxtImg src="social/twitter.svg" class="social-link" alt="Twitter" height="28" width="28"></NuxtImg>
      <NuxtImg src="social/youtube.svg" class="social-link" alt="YouTube" height="28" width="28"></NuxtImg>
      <NuxtImg src="social/discord.svg" class="social-link" alt="Discord" height="28" width="28"></NuxtImg>

      <Icon :name="isDark ? 'material-symbols:moon-stars' : 'material-symbols:clear-day-rounded'" class="icon" style="cursor:pointer;" @click="toggleDark()"></Icon>
    </div>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  align-items: center;
  height: 4rem;

  box-shadow: 0.0rem 0.1rem rgba(0, 0, 0, 0.2);

  padding: 0 0.5rem;
}

.navigation-grid {
  display: flex;

  justify-content: center;
  place-items: center;

  height: 1.5rem;

  width: 100%;
}

.navigation-grid > .text {
  padding: 0 0.9rem;
}

.right-grid {
  display: flex;
  justify-content: flex-end;
  flex: 1;
}

.right-grid > .social-link {
  display: flex;
  padding-left: 0.5rem;
}

.right-grid > .social-link:hover {
  fill: var(--hover-color);
  color: var(--hover-color);

  cursor: pointer;
}

.icon {
  display: flex;

  height: 1.8rem;
  width: 1.8rem;
}
</style>