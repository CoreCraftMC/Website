<script setup lang="ts">
/**import Links from "@/components/ui/navigation/links.vue";
import Button from "@/components/buttons/custom/button.vue";

import { useMouseInElement } from '@vueuse/core'
import { useClipboard } from '@vueuse/core'
import { useTemplateRef } from 'vue'

const message = ref('Click to Copy!')
const source = ref('Clipboard')

const { copy } = useClipboard({ source })

const { isOutside } = useMouseInElement(useTemplateRef<HTMLDivElement>('ip-button'))

function updateMessage(text: string) {
  message.value = text
}

function updateName(text: string) {
  updateMessage(text)

  setTimeout(() => {
    updateMessage("Click to Copy!")
  }, 1000)
}**/

const { $viewport } = useNuxtApp()
</script>

<template>
  <div class="container">
    <Icon name="material-symbols:menu" class="icon"></Icon>

    <!--<span class="address" style="">PLAY.CORECRAFT.ME</span>-->

    <div class="right-corner">
      <div v-if="$viewport.isLessThan('tablet')">Mobile</div>
      <div v-else>Current breakpoint: {{ $viewport.breakpointValue('tablet') }}</div>

      <Icon name="material-symbols:clear-day-rounded" class="icon"></Icon>
    </div>
  </div>

  <!--<div class="container">
    <div class="button-container">
      <Button @click="copy(`play.corecraft.me`); updateName(`Copied to Clipboard!`)" ref="ip-button" class="ip-button" button-text="PLAY.CORECRAFT.ME" font-size="0.8rem" height="1.75rem" width="10rem"/>

      <div v-show="!isOutside" v-text="message" class="ip-tooltip"/>
    </div>

    <Links/>
  </div>-->
</template>

<style scoped>
.container {
  display: flex;

  height: 4rem;

  box-shadow: 0.0rem 0.1rem rgba(0, 0, 0, 0.2);
}

.icon {
  display: flex;

  height: 2rem;
  width: 2rem;
}

.right-corner {
  display: flex;
  justify-content: flex-end;
  flex: 1;
}

@media screen and (max-width: 50rem) {
  .button-container {
    display: none;
  }

  .container {
    display: flex;
    justify-content: flex-start;
  }
}

/**
.button-container {
  display: flex;
  flex-wrap: wrap;

  height: clamp(2rem, 4vw, 2.5rem);

  margin-left: clamp(0.5rem, 4vw, 0.5rem);
  margin-top: clamp(0.7rem, 4vw, 0.7rem);
}

.ip-tooltip {
  font-size: clamp(0.6rem, 1.3vw, 0.65rem);

  color: var(--button-color);

  margin-top: 0.3rem;

  text-align: center;
}

.ip-button {
  display: flex;

  border-radius: 0.5rem;

  height: 1.75rem;

  background: linear-gradient(-85deg, var(--secondary-body) 30%, var(--button-color));

  border: 0.02rem none;
}

.ip-button:hover {
  cursor: pointer;
}

@media screen and (max-width: 50rem) {
  .button-container {
    display: none;
  }

  .container {
    display: flex;
    justify-content: flex-start;
  }
}**/
</style>