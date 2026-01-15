<template>
  <div class="filters">
    <TextSearch @search="onSearch" />
    <MultiSelectFilter
      label="Status"
      :options="statusOptions"
      v-model="statuses"
      @change="emitFilters"
    />
    <MultiSelectFilter
      label="Owner"
      :options="ownerOptions"
      v-model="owners"
      @change="emitFilters"
    />
    <button class="clear-all" :class="{ active: hasFilters }" @click="clearAll">
      ⚙ Clear All
    </button>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import TextSearch from './TextSearch.vue'
import MultiSelectFilter from './MultiSelectFilter.vue'

const emit = defineEmits(['filter'])

const search = ref('')
const statuses = ref([])
const owners = ref([])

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

const hasFilters = computed(() => search.value || statuses.value.length || owners.value.length)

const onSearch = (q) => {
  search.value = q
  emitFilters()
}

const clearAll = () => {
  search.value = ''
  statuses.value = []
  owners.value = []
  emitFilters()
}

const emitFilters = () => {
  emit('filter', { search: search.value, statuses: statuses.value, owners: owners.value })
}
</script>

<style scoped>
/* Mobile first */
.filters {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: stretch;
  margin-bottom: 20px;
}

/* Desktop */
@media (min-width: 768px) {
  .filters {
    flex-direction: row;
    align-items: center;
  }
}

.clear-all {
  padding: 8px 12px;
  background: #f5f5f5;
  border: 1px solid #ddd;
  border-radius: 6px;
  cursor: pointer;
}
.clear-all.active {
  background: #007bff;
  color: white;
  border-color: #007bff;
}
</style>
