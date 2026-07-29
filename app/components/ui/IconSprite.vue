<template>
  <svg :class="iconSize">
    <use :href="`/icons/sprite.svg#${iconName}`" />
  </svg>
</template>

<script setup lang="ts">
defineProps<{
  iconName: string;
  iconSize: string;
}>();
</script>
