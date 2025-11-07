<script setup lang="ts">
import Links from "@/components/ui/navigation/links.vue";
import Button from "@/components/buttons/custom/button.vue";

import { useMouseInElement } from '@vueuse/core'
import { useClipboard } from '@vueuse/core'
import { useTemplateRef } from 'vue'

const message = ref('Click to Copy!')
const source = ref('Clipboard')

const { copy, copied } = useClipboard({ source })

const { isOutside } = useMouseInElement(useTemplateRef<HTMLDivElement>('ip-button'))

function updateMessage(text: string) {
  message.value = text
}

function updateName(text: string) {
  updateMessage(text)

  setTimeout(() => {
    updateMessage("Click to Copy!")
  }, 2000)
}
</script>

<template>
  <header>
    <div class="button-container">
      <Button @click="copy(`play.corecraft.me`); updateName(`Copied to Clipboard!`)" ref="ip-button" class="ip-button" button-text="PLAY.CORECRAFT.ME" font-size="0.8rem" height="28px" width="160px"/>

      <div v-show="!isOutside" v-text="message" class="ip-tooltip"/>
    </div>

    <Links/>
  </header>
</template>

<style scoped>
header {
  display: flex;

  margin-bottom: 1.5rem;
  margin-top: 0.9rem;

  height: 4rem;
}

.ip-tooltip {
  font-size: 0.6rem;

  color: var(--button-color);

  margin-top: 0.3rem;

  text-align: center;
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
  cursor: pointer;
}
</style>