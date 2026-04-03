<script setup lang="ts">
import { computed } from 'vue'
import type { Assessment } from '../types/subject'
import { OGE_SUBJECTS } from '../data/subjects'

const props = defineProps<{
  assessments: Assessment[]
}>()

const ogeIds = new Set(OGE_SUBJECTS.map(s => s.id))

const overallPct = computed(() => {
  if (props.assessments.length === 0) return 0
  const sum = props.assessments.reduce((s, a) => s + a.readiness, 0)
  return Math.round(sum / props.assessments.length)
})

const ogePct = computed(() => {
  const oge = props.assessments.filter(a => ogeIds.has(a.subjectId))
  if (oge.length === 0) return 0
  const sum = oge.reduce((s, a) => s + a.readiness, 0)
  return Math.round(sum / oge.length)
})

function barColor(pct: number): string {
  if (pct >= 80) return '#c084fc'
  if (pct >= 60) return '#22c55e'
  if (pct >= 40) return '#eab308'
  if (pct >= 20) return '#f97316'
  return '#ef4444'
}
</script>

<template>
  <div class="summary">
    <div class="bar-group">
      <div class="bar-header">
        <span class="bar-title">ОГЭ</span>
        <span
          class="bar-pct"
          :style="{ color: barColor(ogePct) }"
        >{{ ogePct }}%</span>
      </div>
      <div class="bar-track">
        <div
          class="bar-fill"
          :style="{ width: ogePct + '%', background: barColor(ogePct) }"
        />
      </div>
    </div>
    <div class="bar-group">
      <div class="bar-header">
        <span class="bar-title">Все предметы</span>
        <span
          class="bar-pct"
          :style="{ color: barColor(overallPct) }"
        >{{ overallPct }}%</span>
      </div>
      <div class="bar-track">
        <div
          class="bar-fill"
          :style="{ width: overallPct + '%', background: barColor(overallPct) }"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.summary {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 12px;
}

.bar-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.bar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.bar-title {
  font-size: 13px;
  font-weight: 500;
  color: var(--text);
}

.bar-pct {
  font-size: 15px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.bar-track {
  height: 8px;
  background: var(--bg);
  border-radius: 4px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.4s ease-out, background 0.4s ease-out;
}
</style>
