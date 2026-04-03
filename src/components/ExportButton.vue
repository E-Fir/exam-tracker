<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  generateYaml: () => string
}>()

const showToast = ref(false)

async function copyExport() {
  const yaml = props.generateYaml()
  await navigator.clipboard.writeText(yaml)
  showToast.value = true
  setTimeout(() => {
    showToast.value = false
  }, 2000)
}
</script>

<template>
  <button
    class="export-btn"
    @click="copyExport"
  >
    📋 Скопировать отчёт
  </button>
  <Teleport to="body">
    <div
      v-if="showToast"
      class="toast"
    >
      Скопировано!
    </div>
  </Teleport>
</template>

<style scoped>
.export-btn {
  width: 100%;
  padding: 14px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 12px;
  color: var(--text-h);
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease-out;
}

.export-btn:hover {
  background: var(--bg-card-hover);
  border-color: var(--accent);
}

.export-btn:active {
  transform: scale(0.98);
}
</style>
