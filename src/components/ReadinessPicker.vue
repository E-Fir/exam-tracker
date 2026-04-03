<script setup lang="ts">
import { READINESS_LEVELS } from '../data/subjects'

defineProps<{
  currentValue: number
}>()

const emit = defineEmits<{
  select: [value: number]
}>()
</script>

<template>
  <div class="picker">
    <button
      v-for="level in READINESS_LEVELS"
      :key="level.value"
      class="picker-btn"
      :class="{ active: level.value === currentValue }"
      :style="level.value === currentValue ? { borderColor: level.color } : {}"
      :title="level.label"
      @click="emit('select', level.value)"
    >
      <span class="picker-emoji">{{ level.emoji }}</span>
    </button>
  </div>
</template>

<style scoped>
.picker {
  display: flex;
  gap: 6px;
  justify-content: center;
  padding: 8px 0 4px;
}

.picker-btn {
  background: var(--bg);
  border: 2px solid var(--border);
  border-radius: 8px;
  padding: 6px;
  cursor: pointer;
  transition: all 0.15s ease-out;
  min-width: 40px;
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.picker-btn:hover {
  background: var(--bg-card-hover);
  transform: scale(1.1);
}

.picker-btn.active {
  transform: scale(1.15);
  background: var(--accent-dim);
}

.picker-emoji {
  font-size: 20px;
  line-height: 1;
}
</style>
