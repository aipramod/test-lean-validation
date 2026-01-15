<template>
  <div class="filters">
    <TextSearch @search="onSearch" />
    <StatusFilter @change="onStatusChange" />
    <OwnersFilter @change="onOwnerChange" />
    <button class="clear-all" :class="{ active: hasFilters }" @click="clearAll">
      ⚙ Clear All
    </button>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import TextSearch from './TextSearch.vue'
import StatusFilter from './StatusFilter.vue'
import OwnersFilter from './OwnersFilter.vue'

const emit = defineEmits(['filter'])

const search = ref('')
const statuses = ref([])
const owners = ref([])

const hasFilters = computed(() => search.value || statuses.value.length || owners.value.length)

const onSearch = (q) => { search.value = q; emitFilters() }
const onStatusChange = (s) => { statuses.value = s; emitFilters() }
const onOwnerChange = (o) => { owners.value = o; emitFilters() }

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
.filters { display: flex; gap: 12px; align-items: center; margin-bottom: 20px; }
.clear-all { padding: 8px 12px; background: #f5f5f5; border: 1px solid #ddd; border-radius: 6px; cursor: pointer; }
.clear-all.active { background: #007bff; color: white; border-color: #007bff; }
</style>
