<template>
  <main class="max-w-280 mx-auto px-5">
    <Header :search="search" :source="source" />
    <Content :news="newsData.news" :total-pages="newsData.totalPages" :search="search" :source="source" :page="page" />
  </main>
</template>

<script setup lang="ts">
import Header from "~/components/Header.vue";
import Content from "~/components/Content.vue";
import type { CorrectSourceQuery } from "~/types/news";

definePageMeta({
  middleware: "pagination",
});

const route = useRoute();

const page = computed(() => Number(route.query.page));

const source = computed<CorrectSourceQuery>(() => {
  const querySource = route.query.source as CorrectSourceQuery;

  if (querySource === "lenta.ru" || querySource === "mskagency.ru") {
    return querySource;
  }

  return null;
});

const search = computed(() => {
  return typeof route.query.search === "string" ? route.query.search : "";
});

const { data: newsData } = await useAsyncData(
  "news",
  () =>
    $fetch("/api/news", {
      query: {
        page: page.value,
        source: source.value,
        search: search.value,
      },
    }),
  {
    watch: [page, source, search],
    default: () => ({
      news: [],
      totalPages: 0,
    }),
  },
);
</script>
