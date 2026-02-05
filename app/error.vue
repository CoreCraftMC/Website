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

    <div class="container">
      <NuxtImg class="avatar" src="error.png" alt="Error" width="96" height="96"/>

      <span>You sure you know where you are going? Do you need a map?</span>

      <button @click="handleError">Go Back</button>
    </div>

    <Footer/>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;

  min-height: 100vh;
  max-width: var(--layout-wrap);

  user-select: none;
}

.container {
  display: flex;
  flex-direction: column;
  flex: 1;

  gap: 1.2rem;

  justify-content: center;
  align-items: center;
  text-align: center;

  margin: 0 auto;

  width: 65%;

  background-color: var(--secondary-body);
}

.avatar {
  justify-content: flex-end;
  display: flex;

  height: clamp(1.4rem, 20vw + 1.4rem, 2.5rem);
}

button {
  background-color: var(--button-color);
  border-style: solid;
  border-width: 1px;
  border-radius: 25px;

  height: 2.6em;
  width: 7em;

  color: var(--text-main);
}

button:hover {
  border-color: var(--button-color);
  border-style: solid;
  border-width: 1px;
  border-radius: 25px;

  background-color: transparent;

  color: var(--text-main);

  cursor: pointer;
}

p {
  font-size: 1rem;
}
</style>