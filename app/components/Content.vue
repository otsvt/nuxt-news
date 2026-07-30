<template>
  <section class="py-6 space-y-6">
    <div class="flex items-center justify-between">
      <div class="flex gap-x-3 font-bold">
        <button class="text-accent" @click="setSource(null)">Все</button>
        <button @click="setSource('lenta.ru')">Lenta.ru</button>
        <button @click="setSource('mskagency.ru')">Агентство «Москва»</button>
      </div>
      <ViewToggle :view-mode="newsViewStore.viewMode" @set-view-mode="newsViewStore.setViewMode" />
    </div>
    <div :class="{ grid: 'grid md:grid-cols-2 gap-5', list: 'flex flex-col gap-5' }[newsViewStore.viewMode]">
      <ArticleItem v-for="item in news" :key="item.id" :item="item" :view-mode="newsViewStore.viewMode" />
    </div>
  </section>
</template>

<script setup lang="ts">
import ArticleItem from "./ui/ArticleItem.vue";
import ViewToggle from "./ui/ViewToggle.vue";
import type { News, NewsSourceDomain } from "~/types/news.ts";

const { news } = defineProps<{
  news: News;
  source: string | null;
}>();

const newsViewStore = useNewsViewStore();

const setSource = async (source: NewsSourceDomain | null) => {
  await navigateTo({
    query: { source: source ?? undefined },
  });
};

onMounted(() => {
  newsViewStore.restoreViewMode();
});
</script>
