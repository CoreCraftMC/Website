<script setup lang="ts">
import Links from "@/components/ui/navigation/links.vue";
import Button from "@/components/buttons/custom/button.vue";

import { useClipboard } from '@vueuse/core'

const source = ref('Hello')
const { copy, copied } = useClipboard({ source })
</script>

<template>
  <header>
    <div class="button-container">
      <Button v-if="!copied" @click="copy(`play.corecraft.me`)" class="ip-button" button-text="PLAY.CORECRAFT.ME" font-size="0.8rem" height="28px" width="160px"/>
      <Button v-else class="ip-button" button-text="COPIED!" font-size="0.8rem" height="28px" width="160px"/>
    </div>

    <Links/>
  </header>
</template>

<style scoped>
header {
  display: flex;

  margin-bottom: 1.5rem;
  margin-top: 0.7rem;
}

.ip-button {
  display: flex;

  border-radius: 0.5rem;

  margin-left: 0.5rem;
  margin-top: 0.7rem;

  height: 28px;

  background: linear-gradient(-85deg, var(--secondary-body) 30%, var(--button-color));
  border: 0.02rem none;
}

.ip-button:hover {
  border-color: var(--hover-color);
  border-style: solid;

  background: none;

  cursor: pointer;
}
</style>