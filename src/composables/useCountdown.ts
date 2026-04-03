import { ref, onMounted, onUnmounted } from 'vue'
import { EXAM_DATE } from '../data/subjects'

export interface CountdownState {
  days: number
  hours: number
  minutes: number
  urgency: 'calm' | 'warning' | 'danger' | 'today'
}

function calculate(): CountdownState {
  const now = new Date()
  const exam = new Date(EXAM_DATE + 'T14:30:00')
  const diff = exam.getTime() - now.getTime()

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, urgency: 'today' }
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

  let urgency: CountdownState['urgency'] = 'calm'
  if (days === 0) {
    urgency = 'today'
  } else if (days <= 2) {
    urgency = 'danger'
  } else if (days <= 5) {
    urgency = 'warning'
  }

  return { days, hours, minutes, urgency }
}

export function useCountdown() {
  const countdown = ref(calculate())
  let timer: ReturnType<typeof setInterval> | null = null

  onMounted(() => {
    timer = setInterval(() => {
      countdown.value = calculate()
    }, 60_000)
  })

  onUnmounted(() => {
    if (timer) clearInterval(timer)
  })

  return { countdown }
}
