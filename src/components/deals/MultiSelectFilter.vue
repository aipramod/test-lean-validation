<template>
  <div class="multi-select-filter">
    <button class="filter-trigger" @click="toggleDropdown">
      <span class="label">{{ label }}</span>
      <span v-if="modelValue.length" class="badge">{{ modelValue.length }}</span>
      <span class="arrow">▼</span>
    </button>
    <div v-if="isOpen" class="dropdown">
      <label v-for="option in options" :key="option.value" class="option">
        <input
          type="checkbox"
          :value="option.value"
          :checked="modelValue.includes(option.value)"
          @change="onToggle(option.value)"
        />
        <span>{{ option.label }}</span>
      </label>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  options: { type: Array, default: () => [] },
  modelValue: { type: Array, default: () => [] }
})

const emit = defineEmits(['update:modelValue', 'change'])
const isOpen = ref(false)

const toggleDropdown = () => {
  isOpen.value = !isOpen.value
}

const onToggle = (value) => {
  const newValue = props.modelValue.includes(value)
    ? props.modelValue.filter(v => v !== value)
    : [...props.modelValue, value]
  emit('update:modelValue', newValue)
  emit('change', newValue)
}
</script>

<style scoped>
.multi-select-filter { position: relative; }
.filter-trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}
.filter-trigger:hover { border-color: #999; }
.badge {
  background: #007bff;
  color: white;
  padding: 2px 6px;
  border-radius: 10px;
  font-size: 12px;
}
.arrow { font-size: 10px; color: #666; }
.dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  background: white;
  border: 1px solid #ddd;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  min-width: 180px;
  z-index: 100;
  margin-top: 4px;
}
.option {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  cursor: pointer;
}
.option:hover { background: #f5f5f5; }
.option input { cursor: pointer; }
</style>
