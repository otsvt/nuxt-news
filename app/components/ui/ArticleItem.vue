<template>
  <article>
    <h2>{{ item.title }}</h2>
    <p>{{ item.description }}</p>
    <NuxtLink :to="item.link">подробнее</NuxtLink>
    <div class="flex justify-between">
      <NuxtLink :to="item.source_url" class="text-blue-300">{{ item.source_url }}</NuxtLink>
      <p>{{ item.published_at }}</p>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { InternalApi } from "nitropack/types";

defineProps<{
  item: InternalApi["/api/news"]["get"][number];
}>();
</script>
