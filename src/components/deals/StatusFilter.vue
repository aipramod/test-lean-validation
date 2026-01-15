<template>
  <div class="status-filter">
    <button class="filter-trigger" @click="toggleDropdown">
      <span>Status</span>
      <span v-if="selected.length" class="badge">{{ selected.length }}</span>
      <span class="arrow">▼</span>
    </button>
    <div v-if="isOpen" class="dropdown">
      <label v-for="status in statuses" :key="status.value" class="option">
        <input type="checkbox" :value="status.value" v-model="selected" @change="onSelect" />
        {{ status.label }}
      </label>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['change'])
const isOpen = ref(false)
const selected = ref([])

const statuses = [
  { value: 'lead', label: 'Lead' },
  { value: 'due-diligence', label: 'Due Diligence' },
  { value: 'negotiation', label: 'Negotiation' },
  { value: 'closed', label: 'Closed' },
]

const toggleDropdown = () => { isOpen.value = !isOpen.value }
const onSelect = () => { emit('change', selected.value) }
</script>

<style scoped>
.status-filter { position: relative; }
.filter-trigger { display: flex; align-items: center; gap: 8px; padding: 8px 12px; background: white; border: 1px solid #ddd; border-radius: 6px; cursor: pointer; }
.badge { background: #007bff; color: white; padding: 2px 6px; border-radius: 10px; font-size: 12px; }
.dropdown { position: absolute; top: 100%; left: 0; background: white; border: 1px solid #ddd; border-radius: 6px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); min-width: 160px; z-index: 100; margin-top: 4px; }
.option { display: flex; align-items: center; gap: 8px; padding: 10px 12px; cursor: pointer; }
.option:hover { background: #f5f5f5; }
</style>
