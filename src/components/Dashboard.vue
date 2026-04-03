<script setup lang="ts">
import { useStorage } from '../composables/useStorage'
import { OGE_SUBJECTS, OTHER_SUBJECTS } from '../data/subjects'
import CountdownBanner from './CountdownBanner.vue'
import ProgressSummary from './ProgressSummary.vue'
import SubjectCard from './SubjectCard.vue'
import ExportButton from './ExportButton.vue'

const { state, setReadiness, getAssessment, exportYaml } = useStorage()

function readinessFor(subjectId: string): number {
  return getAssessment(subjectId)?.readiness ?? 0
}
</script>

<template>
  <header>
    <h1>⚡ Молния Tracker</h1>
  </header>

  <CountdownBanner />

  <div class="section">
    <ProgressSummary :assessments="state.currentAssessments" />
  </div>

  <div class="section">
    <h2>ОГЭ приоритет</h2>
    <div class="subject-grid oge">
      <SubjectCard
        v-for="s in OGE_SUBJECTS"
        :key="s.id"
        :subject="s"
        :readiness="readinessFor(s.id)"
        @update="v => setReadiness(s.id, v)"
      />
    </div>
  </div>

  <div class="section">
    <h2>Остальные</h2>
    <div class="subject-grid">
      <SubjectCard
        v-for="s in OTHER_SUBJECTS"
        :key="s.id"
        :subject="s"
        :readiness="readinessFor(s.id)"
        @update="v => setReadiness(s.id, v)"
      />
    </div>
  </div>

  <div class="section">
    <ExportButton :generate-yaml="exportYaml" />
  </div>
</template>

<style scoped>
header {
  text-align: center;
  margin-bottom: 16px;
}
</style>
