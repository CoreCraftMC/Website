<script setup lang='ts'>
defineProps({
  text: {
    type: String,
    default: '',
    required: true
  },

  color: {
    type: String,
    default: '',
    required: false
  },

  isLink: {
    type: Boolean,
    default: false
  },
  
  url: {
    type: String,
    default: '',
    required: false
  },

  fontSize: {
    type: String,
    default: '1rem',
    required: false
  },

  height: {
    type: String,
    default: '2rem',
    required: false
  },

  width: {
    type: String,
    default: '2rem',
    required: false
  },

  cursor: {
    type: String,
    default: 'auto',
    required: false
  },

  background: {
    type: String,
    default: 'transparent',
    required: false
  }
})
</script>

<template>
  <div class='button' v-if='isLink'>
    <NuxtLink :to=url class="link">
      <span>{{ text }}</span>
    </NuxtLink>
  </div>

  <div class='button' v-else>
    <span>{{ text }}</span>
  </div>
</template>

<style scoped>
/*
  Link related content
*/

.link {
  text-decoration: none;
}

span {
  font-size: v-bind(fontSize);
  color: v-bind(color);
}

.button {
  min-height: v-bind(height);
  min-width: v-bind(width);

  display: flex;

  justify-content: center;
  align-items: center;

  background-color: v-bind(background);
  /*border-radius: v-bind(borderRadius);*/

  font-size: clamp(0.5rem, 1.3llvw, 1rem);
}

.button > span {
  font-size: v-bind(fontSize);
  line-height: v-bind(fontSize);
}

.button:hover {
  cursor: v-bind(cursor);

  /*border-radius: v-bind(borderRadius);
  border-style: v-bind(borderStyle);
  border-width: v-bind(borderWidth);
  border-color: v-bind(borderColor);

  background: transparent;*/
}
</style>