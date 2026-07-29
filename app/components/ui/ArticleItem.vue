<template>
  <article
    :class="[
      '*:px-5.5 *:md:px-7.5 rounded-xs shadow bg-white',
      { grid: 'pt-5 flex flex-col gap-y-5', list: 'pt-5 md:pt-7.5 space-y-5' }[viewMode],
    ]"
  >
    <div class="grow space-y-5">
      <NuxtLink :to="item.link" class="text-lg leading-5.5 font-bold text-accent hover:underline">
        {{ item.title }}
      </NuxtLink>
      <p>{{ item.description || "Описание недоступно. Читайте подробности по ссылке." }}</p>
      <NuxtLink :to="item.link" class="text-accent underline">Подробнее</NuxtLink>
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
