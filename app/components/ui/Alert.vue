<template>
  <p class="text-2xl font-semibold text-red-700">{{ title }}</p>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
}>();
</script>
