<script setup lang="ts">
defineProps({
  buttonText: {
    type: String,
    required: false,
    default: ''
  },

  hasBorder: {
    type: Boolean,
    default: false
  },

  fontSize: {
    type: String,
    default: '1.2rem',
    required: false
  },

  height: {
    type: String,
    default: "32"
  },

  width: {
    type: String,
    default: "32"
  },

  cursor: {
    type: String,
    default: "auto"
  }
})
</script>

<template>
  <div class="button">
    <span>{{ buttonText }}</span>
  </div>
</template>

<style scoped>
.button {
  min-height: v-bind(height);
  min-width: v-bind(width);

  justify-content: center;
  align-items: center;
}

.button > span {
  font-size: v-bind(fontSize);
  line-height: v-bind(fontSize);
}

.button:hover {
  cursor: v-bind(cursor);
}
</style>