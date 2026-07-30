<template>
  <section class="py-6 space-y-6">
    <div class="flex items-center justify-between">
      <div class="flex gap-x-3 font-bold">
        <button class="text-accent">Все</button>
        <button>Lenta.ru</button>
        <button>Агентство «Москва»</button>
      </div>
      <ViewToggle :view-mode="newsViewStore.viewMode" @setViewMode="newsViewStore.setViewMode" />
    </div>
    <div :class="{ grid: 'grid md:grid-cols-2 gap-5', list: 'flex flex-col gap-5' }[newsViewStore.viewMode]">
      <ArticleItem v-for="item in news" :key="item.id" :item="item" :view-mode="newsViewStore.viewMode" />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { InternalApi } from "nitropack/types";

import ArticleItem from "./ui/ArticleItem.vue";
import IconSprite from "./ui/IconSprite.vue";
import ViewToggle from "./ui/ViewToggle.vue";

const { news } = defineProps<{
  news: InternalApi["/api/news"]["get"];
}>();

const newsViewStore = useNewsViewStore();

onMounted(() => {
  newsViewStore.restoreViewMode();
});
</script>
