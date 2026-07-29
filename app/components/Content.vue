<template>
  <section class="py-6 space-y-6">
    <div class="flex items-center justify-between">
      <div class="flex gap-x-3 font-bold">
        <button class="text-accent">Все</button>
        <button>Lenta.ru</button>
        <button>Агентство «Москва»</button>
      </div>
      <div class="flex items-center gap-3">
        <button
          :class="newsViewStore.viewMode === 'list' ? 'text-accent' : 'text-muted'"
          @click="newsViewStore.setViewMode('list')"
        >
          <IconSprite icon-name="list-view" icon-size="h-4.5 w-4.5" />
        </button>
        <button
          :class="newsViewStore.viewMode === 'grid' ? 'text-accent' : 'text-muted'"
          @click="newsViewStore.setViewMode('grid')"
        >
          <IconSprite icon-name="grid-view" icon-size="h-4.5 w-4.5" />
        </button>
      </div>
    </div>
    <div :class="newsViewStore.viewMode === 'grid' ? 'grid md:grid-cols-2 gap-5' : 'flex flex-col gap-5'">
      <ArticleItem v-for="item in news" :key="item.id" :item="item" :view-mode="newsViewStore.viewMode" />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { InternalApi } from "nitropack/types";

import ArticleItem from "./ui/ArticleItem.vue";
import IconSprite from "./ui/IconSprite.vue";

const { news } = defineProps<{
  news: InternalApi["/api/news"]["get"];
}>();

const newsViewStore = useNewsViewStore();

onMounted(() => {
  newsViewStore.restoreViewMode();
});
</script>
