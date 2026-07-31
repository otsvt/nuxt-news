<template>
  <section class="py-6 space-y-6">
    <div class="flex items-center justify-between">
      <SourceToggle :source="source" @set-source="setSource" />
      <ViewToggle :view-mode="newsViewStore.viewMode" @set-view-mode="newsViewStore.setViewMode" />
    </div>
    <div
      v-if="news.length"
      :class="{ grid: 'grid md:grid-cols-2 gap-5', list: 'flex flex-col gap-5' }[newsViewStore.viewMode]"
    >
      <ArticleItem v-for="item in news" :key="item.id" :item="item" :view-mode="newsViewStore.viewMode" />
    </div>
    <Alert v-else title="По вашему запросу ничего не найдено." />
    <PagePagination v-if="totalPages > 1" :current-page="page" :total-pages="totalPages" @set-page="setPage" />
  </section>
</template>

<script setup lang="ts">
import SourceToggle from "./ui/SourceToggle.vue";
import ViewToggle from "./ui/ViewToggle.vue";
import ArticleItem from "./ui/ArticleItem.vue";
import PagePagination from "./ui/PagePagination.vue";
import Alert from "./ui/Alert.vue";
import type { News, CorrectSourceQuery } from "~/types/news";

const { news } = defineProps<{
  news: News;
  totalPages: number;
}>();

const route = useRoute();
const newsViewStore = useNewsViewStore();

const page = computed(() => Number(route.params.page));
const source = computed<CorrectSourceQuery>(() => {
  const querySource = route.query.source as CorrectSourceQuery;

  if (querySource === "lenta.ru" || querySource === "mskagency.ru") {
    return querySource;
  }

  return null;
});

const setSource = async (source: CorrectSourceQuery) => {
  await navigateTo({
    path: "/feed/1",
    query: {
      source: source ?? undefined,
      search: route.query.search,
    },
  });
};

const setPage = async (page: number) => {
  await navigateTo({
    path: `/feed/${page}`,
    query: route.query,
  });
};

onMounted(() => {
  newsViewStore.restoreViewMode();
});
</script>
