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

      <p>You sure you know where you are going? Do you need a map?</p>

      <button @click="handleError">Go Back</button>
    </div>

    <Footer/>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;

  margin: 0 auto;

  min-height: 100vh;
  max-width: var(--layout-wrap);

  user-select: none;
}

.avatar {
  justify-content: flex-end;
  display: flex;
}

.container {
  flex-direction: column;
  display: flex;
  flex: 1;

  margin: 0 auto;

  align-items: center;
  justify-content: center;

  width: 65%;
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