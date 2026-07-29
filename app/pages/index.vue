<template>
  <main class="max-w-280 mx-auto px-5">
    <header class="py-9 flex items-center justify-between gap-x-2 border-b border-decore">
      <div class="flex items-center gap-x-7.5">
        <h1 class="text-2xl md:text-3xl xl:text-4xl font-bold">Список новостей</h1>
        <button class="p-3 flex-center rounded-full bg-white text-accent shadow"></button>
      </div>
      <input type="text" />
    </header>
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
