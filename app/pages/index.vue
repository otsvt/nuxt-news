<template>
  <main class="max-w-280 mx-auto px-5">
    <Header />
    <Content :news="news" :source="source" />
  </main>
</template>

<script setup lang="ts">
import Header from "~/components/Header.vue";
import Content from "~/components/Content.vue";
import type { CorrectSourceQuery } from "~/types/news";

const route = useRoute();

const source = computed<CorrectSourceQuery>(() => {
  const querySource = route.query.source as CorrectSourceQuery;

  if (querySource === "lenta.ru" || querySource === "mskagency.ru") {
    return querySource;
  }

  return null;
});

const page = computed<number>(() => {
  const queryPage = Number(route.query.page);

  return Number.isInteger(queryPage) && queryPage > 0 ? queryPage : 1;
});

const { data: news } = await useAsyncData(
  "news",
  () =>
    $fetch("/api/news", {
      query: {
        page: page.value,
        source: source.value,
      },
    }),
  {
    watch: [page, source],
    default: () => [],
  },
);
</script>
