<template>
  <div class="filters-container">
    <TextSearch @search="onSearch" />

    <MultiSelectFilter
      label="Status"
      :options="statusOptions"
      v-model="selectedStatuses"
      @change="onStatusChange"
    />

    <MultiSelectFilter
      label="Owner"
      :options="ownerOptions"
      v-model="selectedOwners"
      @change="onOwnerChange"
    />

    <button
      class="clear-all-btn"
      :class="{ active: hasActiveFilters }"
      @click="clearAllFilters"
    >
      <span class="filter-icon">⚙</span>
      Clear All
    </button>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import TextSearch from './TextSearch.vue'
import MultiSelectFilter from './MultiSelectFilter.vue'

const emit = defineEmits(['filter-change'])

const searchQuery = ref('')
const selectedStatuses = ref([])
const selectedOwners = ref([])

const statusOptions = [
  { value: 'lead', label: 'Lead' },
  { value: 'due-diligence', label: 'Due Diligence' },
  { value: 'negotiation', label: 'Negotiation' },
  { value: 'closed', label: 'Closed' },
]

const ownerOptions = [
  { value: 'john-doe', label: 'John Doe' },
  { value: 'jane-smith', label: 'Jane Smith' },
  { value: 'bob-wilson', label: 'Bob Wilson' },
]

const hasActiveFilters = computed(() => {
  return searchQuery.value !== '' ||
         selectedStatuses.value.length > 0 ||
         selectedOwners.value.length > 0
})

const onSearch = (query) => {
  searchQuery.value = query
  emitFilterChange()
}

const onStatusChange = (statuses) => {
  selectedStatuses.value = statuses
  emitFilterChange()
}

const onOwnerChange = (owners) => {
  selectedOwners.value = owners
  emitFilterChange()
}

const clearAllFilters = () => {
  searchQuery.value = ''
  selectedStatuses.value = []
  selectedOwners.value = []
  emitFilterChange()
}

const emitFilterChange = () => {
  emit('filter-change', {
    search: searchQuery.value,
    statuses: selectedStatuses.value,
    owners: selectedOwners.value,
  })
}
</script>

<style scoped>
.filters-container {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 20px;
}
.clear-all-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  background: #f5f5f5;
  border: 1px solid #ddd;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  color: #666;
}
.clear-all-btn:hover {
  background: #e9e9e9;
}
.clear-all-btn.active {
  background: #007bff;
  border-color: #007bff;
  color: white;
}
.filter-icon {
  font-size: 14px;
}
</style>
