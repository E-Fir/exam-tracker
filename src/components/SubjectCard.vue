<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Subject } from '../types/subject'
import { getReadinessLevel } from '../data/subjects'
import ReadinessPicker from './ReadinessPicker.vue'

const props = defineProps<{
  subject: Subject
  readiness: number
}>()

const emit = defineEmits<{
  update: [value: number]
}>()

const expanded = ref(false)
const justChanged = ref(false)

const level = computed(() => getReadinessLevel(props.readiness))

function onSelect(value: number) {
  emit('update', value)
  justChanged.value = true
  setTimeout(() => {
    justChanged.value = false
    expanded.value = false
  }, 400)
}
</script>

<template>
  <div
    class="card"
    :class="{ expanded, 'just-changed': justChanged, oge: subject.isOge }"
    :style="{ '--level-color': level.color }"
    @click="expanded = !expanded"
  >
    <div class="card-main">
      <span class="card-icon">{{ subject.icon }}</span>
      <span class="card-name">{{ subject.name }}</span>
      <span class="card-emoji">{{ level.emoji }}</span>
    </div>
    <div class="card-label">
      {{ level.label }}
    </div>
    <div
      v-if="expanded"
      class="card-picker"
      @click.stop
    >
      <ReadinessPicker
        :current-value="readiness"
        @select="onSelect"
      />
    </div>
  </div>
</template>

<style scoped>
.card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 12px;
  cursor: pointer;
  transition: all 0.2s ease-out;
  border-left: 3px solid var(--level-color);
}

.card:hover {
  background: var(--bg-card-hover);
}

.card.expanded {
  background: var(--bg-card-hover);
  border-color: var(--level-color);
}

.card.just-changed {
  animation: pulse-glow 0.4s ease-out;
}

.card.oge {
  border-left-width: 4px;
}

.card-main {
  display: flex;
  align-items: center;
  gap: 6px;
}

.card-icon {
  font-size: 18px;
  line-height: 1;
}

.card-name {
  flex: 1;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-h);
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-emoji {
  font-size: 22px;
  line-height: 1;
}

.card-label {
  font-size: 11px;
  color: var(--text);
  margin-top: 4px;
  text-align: left;
  opacity: 0.7;
}

.card-picker {
  margin-top: 8px;
  border-top: 1px solid var(--border);
}
</style>
