<script setup lang="ts">
import Button from "@/components/button.vue";

import { useClipboard } from '@vueuse/core'

const message = ref('PLAY.CORECRAFT.ME')
const source = ref('Clipboard')

const { copy } = useClipboard({ source })

function updateMessage(text: string) {
  message.value = text
}

function updateName(text: string) {
  updateMessage(text)

  setTimeout(() => {
    updateMessage('PLAY.CORECRAFT.ME')
  }, 2000)
}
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
      <Button v-if="$viewport.isGreaterThan('mobile')" @click="copy(`play.corecraft.me`); updateName(`COPIED TO CLIPBOARD!`)" class="button" :text="message" font-size="13px" height="1.7rem" width="10rem" cursor="pointer"/>
      <Icon v-else name="material-symbols:menu" class="icon disabled"/>
    </div>

    <div class="center-grid">
      <NuxtLink to="/" class="link text">Home</NuxtLink>

      <NuxtLink to="" class="link text disabled">Staff</NuxtLink>

      <NuxtImg class="avatar" src="logo.png" alt="Logo" width="48" height="48"/>

      <NuxtLink to="https://corecraft.tebex.io/" class="link text">Store</NuxtLink>
      <NuxtLink to="/vote" class="link text">Vote</NuxtLink>
    </div>

    <div class="right-grid">
      <!--<Icon :name="mode === 'dark' ? 'material-symbols:moon-stars' : 'material-symbols:clear-day-rounded'" class="icon"/>-->

      <Icon name="material-symbols:moon-stars" class="icon disabled"/>
    </div>
  </div>

  <div class="secondary">
    <NuxtLink to="https://discord.gg/w7yCw4M9za" class="link"><Icon class="icon" name="ic:baseline-discord"/></NuxtLink>
    <NuxtLink to="https://twitter.com/CoreCraft_NW" class="link"><Icon class="icon" name="mdi:twitter"/></NuxtLink>
    <NuxtLink to="https://www.youtube.com/@CoreCraftNetwork" class="link"><Icon class="icon" name="mdi:youtube"/></NuxtLink>
  </div>
</template>

<style scoped>
.container {
  box-shadow: 0.0rem 0.1rem rgba(255, 255, 255, 0.6);

  font-size: clamp(0.8rem, 1.5llvw, 1rem);

  display: flex;

  place-items: center;

  height: 4rem;

  .left-grid {
    display: flex;

    width: 25%;

    .button {
      background: linear-gradient(-85deg, var(--default-secondary-body) 35%, var(--default-button));

      border-radius: 0.5rem;

      margin-left: 1rem;

      width: 0.5rem;

      display: flex;
    }

    @media screen and (max-width: 600px) {
      .icon {
        padding-left: 1rem;
      }
    }
  }

  .center-grid {
    display: flex;

    justify-content: center;
    place-items: center;

    width: 50%;

    gap: 1rem;

    .avatar {
      border-radius: 1.5rem;
    }
  }

  .right-grid {
    display: flex;
    justify-content: flex-end;

    place-items: center;

    width: 25%;

    gap: 1rem;

    @media screen and (max-width: 600px) {
      .icon {
        padding-right: 1rem;
      }
    }
  }
}

.secondary {
  display: flex;
  justify-content: center;

  padding-top: 1rem;
  padding-bottom: 1rem;

  gap: 1rem;
}

.icon {
  display: flex;

  height: clamp(1.5rem, 1.4lvw, 1.9rem);
  width: clamp(1.5rem, 1.4lvw, 1.9rem);
}

.link {
  color: white;

  font-size: 1rem;

  text-decoration: none;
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