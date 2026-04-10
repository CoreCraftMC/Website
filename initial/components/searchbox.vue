<template>
  <div class="search-box">
    <Icon name="ic:outline-search" class="search-button"/>

    <input class="search-input" type="text" placeholder="Find yourself some friends!"/>
  </div>
</template>

<style scoped>
.search-box {
  display: flex;

  border-bottom: 0.063rem solid gray;

  align-items: center;

  height: clamp(1.5rem, 3lvw, 4rem);
  width: clamp(18.125rem, 3lvw, 4rem);
}

.search-input {
  background: transparent;
  border: none;
}

/*.search-box {
  height: 1.5rem;
  width: 18.125rem;

  margin-bottom: 2rem;

  display: flex;
  flex-direction: row;
  border-bottom: 0.063rem solid gray;
}

.search-button {
  height: 1.5rem;
  width: 1.5rem;

  cursor: pointer;
}

.search-input:focus {
  outline: none;
}

.search-input {
  background-color: transparent;
  padding-left: 0.438rem;
  padding-top: 0.188rem;
  border: none;
  color: white;
  font-size: 0.75rem;
  width: 100%;
}*/
</style>