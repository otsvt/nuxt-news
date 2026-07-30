<template>
  <main class="max-w-280 mx-auto px-5">
    <Header />
    <Content :news="news" :source="source" />
  </main>
</template>

<script setup lang="ts">
import Header from "~/components/Header.vue";
import Content from "~/components/Content.vue";

const route = useRoute();

const source = computed(() => {
  return typeof route.query.source === "string" ? route.query.source : null;
});

const { data: news } = await useAsyncData(
  "news",
  () =>
    $fetch("/api/news", {
      query: {
        source: source.value,
      },
    }),
  {
    watch: [source],
    default: () => [],
  },
);
</script>
