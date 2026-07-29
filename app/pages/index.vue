<template>
  <main class="max-w-280 mx-auto px-5">
    <h1>Список новостей</h1>
    <article v-for="item in news" :key="item.id">
      <h2>{{ item.title }}</h2>
      <p>{{ item.description }}</p>
      <NuxtLink :to="item.link">подробнее</NuxtLink>
      <div class="flex justify-between">
        <NuxtLink :to="item.link" class="text-blue-300">{{ item.source_url }}</NuxtLink>
        <p>{{ item.published_at }}</p>
      </div>
    </article>
  </main>
</template>

<script setup lang="ts">
const { data: news } = await useAsyncData("news", () => $fetch("/api/news"));
</script>
