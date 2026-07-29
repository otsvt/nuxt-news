<template>
  <article class="*:px-5.5 *:md:px-7.5 pt-7.5 space-y-5 rounded-xs shadow bg-white">
    <div class="grow flex flex-col md:flex-row gap-y-5 gap-x-7.5">
      <img
        v-if="viewMode === 'list' && item.image_url"
        class="shrink-0 aspect-200/100 w-full md:w-50 object-cover"
        :src="item.image_url"
      />
      <div class="space-y-5">
        <NuxtLink :to="item.link" class="text-lg leading-5.5 font-bold text-accent hover:underline">
          {{ item.title }}
        </NuxtLink>
        <p>{{ item.description || "Описание недоступно. Читайте подробности по ссылке." }}</p>
        <NuxtLink v-if="viewMode === 'grid'" :to="item.link" class="text-accent underline">Подробнее</NuxtLink>
      </div>
    </div>
    <div class="py-1 flex justify-between bg-pale text-pure">
      <NuxtLink :to="item.source_url" class="underline">{{ item.source_domain }}</NuxtLink>
      <p>{{ item.published_at }}</p>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { InternalApi } from "nitropack/types";

defineProps<{
  item: InternalApi["/api/news"]["get"][number];
  viewMode: ViewMode;
}>();
</script>
