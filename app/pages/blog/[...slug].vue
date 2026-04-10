<script setup>
import Layout from "~/layouts/layout.vue";

const slug = useRoute().params.slug
const { data: post } = await useAsyncData(`blog-${slug}`, () => {
  return queryCollection('blogs').path(`/blog/${slug}`).first()
})
</script>

<template>
  <Layout page-title="CoreCraft | Blog" page-description="CoreCraft Blogs">
    <!-- Render the blog post as Prose & Vue components -->
    <ContentRenderer v-if="post" :value="post" />
    <span v-else>There is no blog post.</span>
  </Layout>
</template>