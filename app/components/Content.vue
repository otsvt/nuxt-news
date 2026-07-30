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
  </section>
</template>

<script setup lang="ts">
import SourceToggle from "./ui/SourceToggle.vue";
import ViewToggle from "./ui/ViewToggle.vue";
import ArticleItem from "./ui/ArticleItem.vue";
import Alert from "./ui/Alert.vue";
import type { News, CorrectSourceQuery } from "~/types/news";

const { news } = defineProps<{
  news: News;
  source: CorrectSourceQuery;
}>();

const newsViewStore = useNewsViewStore();

const setSource = async (source: CorrectSourceQuery) => {
  await navigateTo({
    query: { page: 1, source: source ?? undefined },
  });
};

onMounted(() => {
  newsViewStore.restoreViewMode();
});
</script>
