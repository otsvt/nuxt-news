<template>
  <header class="py-9 flex flex-col md:flex-row md:items-center md:justify-between gap-5 border-b border-decore">
    <div class="flex items-center justify-between gap-x-7.5">
      <h1 class="text-2xl md:text-3xl xl:text-4xl font-bold">Список новостей</h1>
      <button class="p-2.5 flex-center rounded-full bg-white text-accent shadow" @click="resetSearch">
        <IconSprite icon-name="reload" icon-size="h-5 w-5" />
      </button>
    </div>
    <form class="pl-3 flex justify-between items-center shadow text-pure" @submit.prevent="searchNews">
      <input v-model.trim="searchInput" type="text" class="w-full text-xl text-default outline-pure" />
      <button class="p-2.5">
        <IconSprite icon-name="search" icon-size="h-5 w-5" />
      </button>
    </form>
  </header>
</template>

<script setup lang="ts">
import IconSprite from "./ui/IconSprite.vue";

const route = useRoute();

const searchInput = ref(typeof route.query.search === "string" ? route.query.search : "");

const searchNews = async () => {
  await navigateTo({
    path: "/feed/1",
    query: {
      source: route.query.source,
      search: searchInput.value || undefined,
    },
  });
};

const resetSearch = async () => {
  searchInput.value = "";

  await navigateTo({
    path: "/feed/1",
  });
};

watch(
  () => route.query.search,
  (search) => {
    searchInput.value = typeof search === "string" ? search : "";
  },
);
</script>
