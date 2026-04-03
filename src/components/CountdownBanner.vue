<script setup lang="ts">
import { useCountdown } from '../composables/useCountdown'

const { countdown } = useCountdown()
</script>

<template>
  <div
    class="banner"
    :class="countdown.urgency"
  >
    <template v-if="countdown.urgency === 'today'">
      <span class="banner-text">СЕГОДНЯ</span>
    </template>
    <template v-else>
      <span class="banner-days">{{ countdown.days }}</span>
      <span class="banner-text">
        {{ countdown.days === 1 ? 'день' : countdown.days < 5 ? 'дня' : 'дней' }}
        до контрольных
      </span>
    </template>
  </div>
</template>

<style scoped>
.banner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 16px;
  border-radius: 12px;
  background: var(--accent-dim);
  border: 1px solid var(--accent);
}

.banner.calm {
  --accent-local: var(--accent);
}

.banner.warning {
  background: rgba(249, 115, 22, 0.12);
  border-color: #f97316;
}

.banner.danger {
  background: rgba(239, 68, 68, 0.12);
  border-color: #ef4444;
  animation: pulse-border 2s ease-in-out infinite;
}

.banner.today {
  background: rgba(239, 68, 68, 0.2);
  border-color: #ef4444;
  animation: pulse-border 1s ease-in-out infinite;
}

@keyframes pulse-border {
  0%, 100% { border-color: rgba(239, 68, 68, 0.4); }
  50% { border-color: #ef4444; }
}

.banner-days {
  font-size: 28px;
  font-weight: 800;
  color: var(--text-h);
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.banner-text {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-h);
}
</style>
