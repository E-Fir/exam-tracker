export interface Subject {
  id: string
  name: string
  isOge: boolean
  icon: string
}

export interface ReadinessLevel {
  value: number
  emoji: string
  label: string
  color: string
}

export interface Assessment {
  subjectId: string
  readiness: number
  updatedAt: string
}

export interface AssessmentSnapshot {
  date: string
  assessments: Assessment[]
}

export interface AppState {
  currentAssessments: Assessment[]
  history: AssessmentSnapshot[]
}
