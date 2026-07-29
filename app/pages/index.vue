<template>
  <main class="max-w-280 mx-auto px-5">
    <Header />
    <Content :news="news" />
  </main>
</template>

<script setup lang="ts">
import Content from "~/components/Content.vue";
import Header from "~/components/Header.vue";

const { data: news } = await useAsyncData("news", () => $fetch("/api/news"), {
  default: () => [],
});
</script>
