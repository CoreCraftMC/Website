<script setup lang="ts">
import Header from "@/components/ui/header.vue";
import Footer from "@/components/ui/footer.vue";

const handleError = () => clearError({ redirect: '/' })

useHead({
  title: 'CoreCraft | Error'
})
</script>

<template>
  <div class="layout">
    <Header/>

    <div class="main">
      <div class="container">
        <NuxtImg class="avatar" src="error.png" alt="Error" width="96" height="96"/>

        <span>You sure you know where you are going? Do you need a map?</span>

        <button @click="handleError">Go Back</button>
      </div>
    </div>

    <Footer/>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  place-items: center;

  min-height: 100dvh;
  max-width: var(--layout-wrap);

  user-select: none;
}

.main {
  display: flex;

  justify-content: center;
  place-items: center;

  width: 100%;

  gap: 0.8rem;
}

.main > .container {
  display: flex;
  place-items: center;

  flex-direction: column;

  gap: 2.5rem;

  width: 50%;
}

.avatar {
  height: clamp(1.4rem, 20vw + 1.4rem, 5.5rem);
}

button {
  background-color: var(--default-button);

  border-style: solid;
  border-width: 0.06rem;
  border-radius: 1.5rem;
  border-color: transparent;

  height: 1.9rem;
  width: 5.5rem;

  color: var(--default-text);
}

button:hover {
  border-color: var(--default-button);
  border-style: solid;
  border-width: 0.06rem;
  border-radius: 1.5rem;

  background-color: transparent;

  color: var(--default-text);

  cursor: pointer;
}

p {
  font-size: 1rem;
}
</style>