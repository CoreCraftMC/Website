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
    <Icon name="material-symbols:menu" class="icon" style="cursor: not-allowed"></Icon>

    <div class="navigation-grid">
      <span class="text" style="cursor: pointer">Home</span>
      <span class="text" style="cursor: not-allowed">Staff</span>

      <NuxtImg class="avatar" src="logo.png" alt="Logo" width="54" height="54" style="border-radius: 3rem"/>

      <span class="text" style="cursor: not-allowed">Store</span>
      <span class="text" style="cursor: not-allowed">Vote</span>
    </div>

    <div class="right-grid">
      <Icon :name="mode === 'dark' ? 'material-symbols:moon-stars' : 'material-symbols:clear-day-rounded'" class="icon" @click="toggle()"/>
    </div>
  </div>

  <div class="secondary-container">
    <Icon class="icon" name="ic:baseline-discord"/>
    <Icon class="icon" name="mdi:twitter"/>
    <Icon class="icon" name="mdi:youtube"/>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  place-items: center;

  height: 4rem;

  box-shadow: 0.0rem 0.1rem rgba(0, 0, 0, 0.2);

  width: 100%;
}

.container > .navigation-grid {
  display: flex;
  place-items: center;
  justify-content: center;

  height: 1.5rem;

  gap: 0.9rem;

  width: 100%;
}

.container > .right-grid {
  display: flex;
  justify-content: flex-end;
  flex: 1;

  font-size: 1.1rem;
  place-items: center;

  gap: 1.2rem;
}

.secondary-container {
  display: flex;

  justify-content: center;

  padding-top: 0.7rem;

  width: 100%;
}

.secondary-container > .icon {
  padding-left: 1.3rem;
}

.icon {
  display: flex;

  height: 1.8rem;
  width: 1.8rem;
}

.icon:hover, .text:hover {
  color: var(--default-button);
}
</style>