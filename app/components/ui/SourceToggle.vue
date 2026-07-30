<template>
  <div class="flex gap-x-3 font-bold">
    <button :class="source === null && 'text-accent'" @click="emit('setSource', null)">Все</button>
    <button :class="source === 'lenta.ru' && 'text-accent'" @click="emit('setSource', 'lenta.ru')">Lenta.ru</button>
    <button :class="source === 'mskagency.ru' && 'text-accent'" @click="emit('setSource', 'mskagency.ru')">
      Агентство «Москва»
    </button>
  </div>
</template>

<script setup lang="ts">
import type { CorrectSourceQuery } from "~/types/news";

defineProps<{
  source: CorrectSourceQuery;
}>();

const emit = defineEmits<{
  setSource: [source: CorrectSourceQuery];
}>();
</script>
