<script setup lang="ts">
import Header from "@/components/ui/header.vue";
import Footer from "@/components/ui/footer.vue";

const handleError = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="layout">
    <Header></Header>

    <main>
      <div class="container">
        <p>You sure you know where you are going? Do you need a map?</p>

        <button @click="handleError">Go Back</button>
      </div>
    </main>

    <Footer/>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;

  margin: 0 auto;

  align-self: center;

  min-height: 100vh;
  max-width: 100vw;

  width: var(--layout-width);

  user-select: none;
}

.container {
  flex-direction: column;
  display: flex;

  align-items: center;
  /* to make sure it stays in the middle? unless you want it to be full-width,
  in that case modify the `width` property down below to 100% */
  justify-self: center;

  padding: 13em;
  width: 65%;
}

img {
  max-width: 100%;
  height: auto;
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
  font-size: 16px;
}
</style>