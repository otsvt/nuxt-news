<template>
  <div class="flex-center gap-x-4">
    <button :class="['text-lg font-bold', currentPage === 1 && 'text-accent']" @click="emit('setPage', 1)">1</button>
    <span v-if="(visibleButtons.at(0) ?? 2) > 2">...</span>
    <button
      v-for="page in visibleButtons"
      :key="page"
      :class="['text-lg font-bold', page === currentPage && 'text-accent']"
      @click="emit('setPage', page)"
    >
      {{ page }}
    </button>
    <span v-if="(visibleButtons.at(-1) ?? 0) < totalPages - 1">...</span>
    <button
      :class="['text-lg font-bold', totalPages === currentPage && 'text-accent']"
      @click="emit('setPage', totalPages)"
    >
      {{ totalPages }}
    </button>
  </div>
</template>

<script setup lang="ts">
const { totalPages, currentPage } = defineProps<{
  currentPage: number;
  totalPages: number;
}>();

const emit = defineEmits<{
  setPage: [page: number];
}>();

const visibleButtons = computed(() => {
  const start = Math.min(Math.max(currentPage - 1, 2), totalPages - 3);

  return Array.from({ length: 3 }, (_, index) => start + index);
});
</script>
