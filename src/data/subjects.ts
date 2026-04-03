import type { Subject, ReadinessLevel } from '../types/subject'

export const OGE_SUBJECTS: Subject[] = [
  { id: 'algebra', name: 'Алгебра', isOge: true, icon: '🧮' },
  { id: 'geometry', name: 'Геометрия', isOge: true, icon: '📐' },
  { id: 'social-studies', name: 'Обществознание', isOge: true, icon: '⚖️' },
  { id: 'english', name: 'Английский', isOge: true, icon: '🇬🇧' },
]

export const OTHER_SUBJECTS: Subject[] = [
  { id: 'geography', name: 'География', isOge: false, icon: '🌍' },
  { id: 'russian', name: 'Русский', isOge: false, icon: '📝' },
  { id: 'literature', name: 'Лит-ра', isOge: false, icon: '📚' },
  { id: 'pe', name: 'Физ-ра', isOge: false, icon: '🏃' },
  { id: 'physics', name: 'Физика', isOge: false, icon: '⚛️' },
  { id: 'chemistry', name: 'Химия', isOge: false, icon: '🧪' },
  { id: 'probability', name: 'Вер. и стат.', isOge: false, icon: '🎲' },
  { id: 'cs', name: 'Информатика', isOge: false, icon: '💻' },
  { id: 'safety', name: 'ОБЖ', isOge: false, icon: '🛡️' },
]

export const ALL_SUBJECTS: Subject[] = [...OGE_SUBJECTS, ...OTHER_SUBJECTS]

export const READINESS_LEVELS: ReadinessLevel[] = [
  { value: 0, emoji: '💀', label: 'не начала', color: '#ef4444' },
  { value: 20, emoji: '👀', label: 'посмотрела', color: '#f97316' },
  { value: 40, emoji: '📖', label: 'разобрала', color: '#eab308' },
  { value: 60, emoji: '💪', label: 'прорешала', color: '#84cc16' },
  { value: 80, emoji: '🔥', label: 'уверенно', color: '#22c55e' },
  { value: 100, emoji: '⚡', label: 'готова', color: '#c084fc' },
]

export const EXAM_DATE = '2026-04-13'

export function getReadinessLevel(value: number): ReadinessLevel {
  return READINESS_LEVELS.find(l => l.value === value) ?? READINESS_LEVELS[0]
}
