<template>
  <main class="max-w-280 mx-auto px-5">
    <Header />
    <Alert v-if="error" class="mt-6" title="Не удалось загрузить новости." />
    <Content v-else :news="newsData.news" :total-pages="newsData.totalPages" />
  </main>
</template>

<script setup lang="ts">
import Header from "~/components/Header.vue";
import Content from "~/components/Content.vue";
import Alert from "~/components/ui/Alert.vue";

definePageMeta({
  middleware: "pagination",
});

const route = useRoute();

const { data: newsData, error } = await useAsyncData(
  "news",
  () =>
    $fetch("/api/news", {
      query: route.query,
    }),
  {
    watch: [() => route.query],
    default: () => ({
      news: [],
      totalPages: 0,
    }),
  },
);
</script>
