<template>
  <div class="flex items-center gap-3">
    <button :class="viewMode === 'list' ? 'text-accent' : 'text-muted'" @click="emit('setViewMode', 'list')">
      <IconSprite icon-name="list-view" icon-size="h-4.5 w-4.5" />
    </button>
    <button :class="viewMode === 'grid' ? 'text-accent' : 'text-muted'" @click="emit('setViewMode', 'grid')">
      <IconSprite icon-name="grid-view" icon-size="h-4.5 w-4.5" />
    </button>
  </div>
</template>

<script setup lang="ts">
import IconSprite from "./IconSprite.vue";

defineProps<{
  viewMode: ViewMode;
}>();

const emit = defineEmits<{
  setViewMode: [mode: ViewMode];
}>();
</script>
