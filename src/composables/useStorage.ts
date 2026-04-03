import { ref, watch } from 'vue'
import type { AppState, Assessment } from '../types/subject'
import { ALL_SUBJECTS, OGE_SUBJECTS, getReadinessLevel, EXAM_DATE } from '../data/subjects'

const STORAGE_KEY = 'exam-tracker-state'

function todayISO(): string {
  return new Date().toISOString().slice(0, 10)
}

function nowISO(): string {
  return new Date().toISOString()
}

function loadState(): AppState {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    return createDefaultState()
  }
  try {
    const parsed: AppState = JSON.parse(raw)
    return ensureAllSubjects(parsed)
  } catch {
    return createDefaultState()
  }
}

function createDefaultState(): AppState {
  return {
    currentAssessments: ALL_SUBJECTS.map(s => ({
      subjectId: s.id,
      readiness: 0,
      updatedAt: nowISO(),
    })),
    history: [],
  }
}

function ensureAllSubjects(state: AppState): AppState {
  const existing = new Set(state.currentAssessments.map(a => a.subjectId))
  for (const subject of ALL_SUBJECTS) {
    if (!existing.has(subject.id)) {
      state.currentAssessments.push({
        subjectId: subject.id,
        readiness: 0,
        updatedAt: nowISO(),
      })
    }
  }
  return state
}

function maybeSnapshotPreviousDay(state: AppState): void {
  const today = todayISO()
  const lastSnapshot = state.history[state.history.length - 1]
  if (lastSnapshot && lastSnapshot.date === today) {
    return
  }
  const hasAnyProgress = state.currentAssessments.some(a => a.readiness > 0)
  if (!hasAnyProgress) {
    return
  }
  state.history.push({
    date: today,
    assessments: state.currentAssessments.map(a => ({ ...a })),
  })
}

export function useStorage() {
  const state = ref(loadState())

  maybeSnapshotPreviousDay(state.value)

  watch(state, (val) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
  }, { deep: true })

  function setReadiness(subjectId: string, readiness: number): void {
    const assessment = state.value.currentAssessments.find(
      a => a.subjectId === subjectId
    )
    if (assessment) {
      assessment.readiness = readiness
      assessment.updatedAt = nowISO()
    }
  }

  function getAssessment(subjectId: string): Assessment | undefined {
    return state.value.currentAssessments.find(a => a.subjectId === subjectId)
  }

  function exportYaml(): string {
    const today = todayISO()
    const examDate = new Date(EXAM_DATE)
    const now = new Date()
    const daysLeft = Math.ceil(
      (examDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
    )

    const lines: string[] = [
      `# Exam Readiness — ${today}`,
      `# Days left: ${daysLeft}`,
      '',
      'oge:',
    ]

    const ogeIds = new Set(OGE_SUBJECTS.map(s => s.id))

    for (const a of state.value.currentAssessments) {
      if (!ogeIds.has(a.subjectId)) continue
      const level = getReadinessLevel(a.readiness)
      const updated = a.updatedAt.slice(0, 10)
      lines.push(
        `  ${a.subjectId}: { readiness: ${a.readiness}, label: "${level.label}", updated: "${updated}" }`
      )
    }

    lines.push('', 'other:')

    for (const a of state.value.currentAssessments) {
      if (ogeIds.has(a.subjectId)) continue
      const level = getReadinessLevel(a.readiness)
      const updated = a.updatedAt.slice(0, 10)
      lines.push(
        `  ${a.subjectId}: { readiness: ${a.readiness}, label: "${level.label}", updated: "${updated}" }`
      )
    }

    const allReadiness = state.value.currentAssessments.map(a => a.readiness)
    const overall = Math.round(
      allReadiness.reduce((s, v) => s + v, 0) / allReadiness.length
    )

    const ogeReadiness = state.value.currentAssessments
      .filter(a => ogeIds.has(a.subjectId))
      .map(a => a.readiness)
    const ogeAvg = Math.round(
      ogeReadiness.reduce((s, v) => s + v, 0) / ogeReadiness.length
    )

    lines.push('', `overall: ${overall}%`, `oge_avg: ${ogeAvg}%`)

    return lines.join('\n')
  }

  return { state, setReadiness, getAssessment, exportYaml }
}
