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
        <NuxtImg class="avatar" src="error.webp" alt="Error" width="96" height="96"/>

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
  flex-direction: column;
  flex-wrap: wrap;

  margin: 0 auto;

  min-height: 100dvh;
  max-width: var(--layout-wrap);

  user-select: none;
}

.main {
  display: flex;
  flex-direction: column;
  flex: 1;

  place-items: center;
  justify-content: center;

  gap: 3rem;

  .container {
    display: flex;
    flex-direction: column;

    background-color: var(--bg-extra);
    box-shadow: var(--shadow-l);

    padding: 1.5rem;

    border-radius: 2rem;

    place-items: center;

    gap: 2.5rem;

    width: 50%;

    span {
      text-align: center;
    }

    button {
      background-color: var(--primary);
      box-shadow: var(--shadow-l);

      border-radius: 2rem;
      border-color: transparent;

      height: 2rem;
      width: 6rem;

      color: var(--text);
    }

    button:hover {
      border-color: var(--primary);
      border-radius: 2rem;

      background-color: transparent;

      color: var(--text);

      cursor: pointer;
    }

    p {
      font-size: 1rem;
    }
  }
}
</style>