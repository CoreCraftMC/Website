<script setup lang="ts">
const { $viewport } = useNuxtApp()
</script>

<template>
  <div class="container">
    <Icon name="material-symbols:menu" class="icon"></Icon>

    <div class="right-corner">
      <!--<div v-if="$viewport.isLessOrEquals('tablet')">Mobile</div> if equals 768, it's mobile.
      <div v-else>Current breakpoint: {{ $viewport.breakpointValue('tablet') }}</div>-->

      <Icon name="material-symbols:clear-day-rounded" class="icon"></Icon>
    </div>
  </div>
</template>

<style scoped>
.container {
  display: flex;

  height: 4rem;

  box-shadow: 0.0rem 0.1rem rgba(0, 0, 0, 0.2);

  padding-left: 0.5rem;
  padding-right: 0.5rem;
}

.icon {
  display: flex;

  height: 2rem;
  width: 2rem;

  padding-top: 2.25rem;
}

.right-corner {
  display: flex;
  justify-content: flex-end;
  flex: 1;
}
</style>