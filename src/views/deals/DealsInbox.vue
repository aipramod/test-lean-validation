<template>
  <div class="deals-inbox">
    <header class="deals-header">
      <h1>Deals Inbox</h1>
      <span class="deals-count">{{ filteredDeals.length }} deals</span>
    </header>

    <Filters @filter-change="onFilterChange" />

    <div class="deals-content">
      <Kanban :deals="filteredDeals" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Filters from '@/components/deals/Filters.vue'
import Kanban from '@/components/deals/Kanban.vue'

const deals = ref([
  { id: 1, name: 'Portfolio Alpha', stage: 'lead', owner: 'john-doe', ownerName: 'John Doe' },
  { id: 2, name: 'Building Beta', stage: 'due-diligence', owner: 'jane-smith', ownerName: 'Jane Smith' },
  { id: 3, name: 'Complex Gamma', stage: 'negotiation', owner: 'john-doe', ownerName: 'John Doe' },
  { id: 4, name: 'Tower Delta', stage: 'lead', owner: 'bob-wilson', ownerName: 'Bob Wilson' },
  { id: 5, name: 'Plaza Epsilon', stage: 'closed', owner: 'jane-smith', ownerName: 'Jane Smith' },
])

const filters = ref({
  search: '',
  statuses: [],
  owners: [],
})

const filteredDeals = computed(() => {
  let result = deals.value

  // Filter by search query
  if (filters.value.search) {
    const query = filters.value.search.toLowerCase()
    result = result.filter(deal =>
      deal.name.toLowerCase().includes(query)
    )
  }

  // Filter by status
  if (filters.value.statuses.length > 0) {
    result = result.filter(deal =>
      filters.value.statuses.includes(deal.stage)
    )
  }

  // Filter by owner
  if (filters.value.owners.length > 0) {
    result = result.filter(deal =>
      filters.value.owners.includes(deal.owner)
    )
  }

  return result
})

const onFilterChange = (newFilters) => {
  filters.value = newFilters
}
</script>

<style scoped>
.deals-inbox {
  padding: 20px;
}
.deals-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}
.deals-header h1 {
  margin: 0;
}
.deals-count {
  background: #e8f5e9;
  color: #2e7d32;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 14px;
}
.deals-content {
  width: 100%;
}
</style>
