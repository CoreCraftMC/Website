<template>
  <div class="search-box">
    <Icon name="ic:outline-search" class="search-button"/>

    <input class="search-input" type="text" placeholder="Find yourself some friends!"/>
  </div>
</template>

<style scoped>
.search-box {
  height: 24px;
  width: 290px;

  margin-bottom: 32px;

  display: flex;
  flex-direction: row;
  border-bottom: 1px solid gray;
}

.search-button {
  height: 24px;
  width: 24px;

  cursor: pointer;
}

.search-input:focus {
  outline: none;
}

.search-input {
  background-color: transparent;
  padding-left: 7px;
  padding-top: 3px;
  border: none;
  color: white;
  font-size: 12px;
  width: 100%;
}
</style>