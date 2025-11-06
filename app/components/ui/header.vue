<script setup lang="ts">
import Links from "@/components/ui/navigation/links.vue";
import Button from "@/components/buttons/custom/button.vue";

function copy(text: string) {
  navigator.clipboard.writeText(text)
}
</script>

<template>
  <header>
    <Button @click="copy(`play.corecraft.me`)" class="ip-button" button-text="PLAY.CORECRAFT.ME" font-size="0.8rem" height="28px" width="160px"/>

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
  border-radius: 0.5rem;

  margin-left: 1rem;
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