<template>
  <div class="multi-select-filter">
    <button class="filter-trigger" @click="toggleDropdown">
      <span class="filter-label">{{ label }}</span>
      <span v-if="selectedCount > 0" class="selected-badge">
        {{ selectedCount }}
      </span>
      <span class="dropdown-arrow">▼</span>
    </button>
    <div v-if="isOpen" class="dropdown-menu">
      <label
        v-for="option in options"
        :key="option.value"
        class="dropdown-option"
      >
        <input
          type="checkbox"
          :value="option.value"
          v-model="selected"
          @change="onSelectionChange"
        />
        <span>{{ option.label }}</span>
      </label>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  options: {
    type: Array,
    default: () => []
  },
  modelValue: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:modelValue', 'change'])

const isOpen = ref(false)
const selected = ref([...props.modelValue])

const selectedCount = computed(() => selected.value.length)

const toggleDropdown = () => {
  isOpen.value = !isOpen.value
}

const onSelectionChange = () => {
  emit('update:modelValue', selected.value)
  emit('change', selected.value)
}
</script>

<style scoped>
.multi-select-filter {
  position: relative;
}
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
.filter-trigger:hover {
  border-color: #999;
}
.selected-badge {
  background: #007bff;
  color: white;
  padding: 2px 6px;
  border-radius: 10px;
  font-size: 12px;
}
.dropdown-arrow {
  font-size: 10px;
  color: #666;
}
.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 4px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  min-width: 180px;
  z-index: 100;
}
.dropdown-option {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  cursor: pointer;
}
.dropdown-option:hover {
  background: #f5f5f5;
}
.dropdown-option input {
  cursor: pointer;
}
</style>
