<template>
  <div class="kanban-board">
    <div v-for="stage in stages" :key="stage.id" class="kanban-column">
      <div class="column-header" :style="{ backgroundColor: stage.color }">
        <h3>{{ stage.name }}</h3>
        <span class="deal-count">{{ getDealsForStage(stage.id).length }} deals</span>
      </div>
      <div class="column-cards">
        <div
          v-for="deal in getDealsForStage(stage.id)"
          :key="deal.id"
          class="deal-card"
        >
          <h4>{{ deal.name }}</h4>
          <p class="deal-owner">{{ deal.owner }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  deals: {
    type: Array,
    default: () => []
  }
})

const stages = [
  { id: 'lead', name: 'Lead', color: '#e3f2fd' },
  { id: 'due-diligence', name: 'Due Diligence', color: '#fff3e0' },
  { id: 'negotiation', name: 'Negotiation', color: '#e8f5e9' },
  { id: 'closed', name: 'Closed', color: '#f3e5f5' },
]

const getDealsForStage = (stageId) => {
  return props.deals.filter(deal => deal.stage === stageId)
}
</script>

<style scoped>
/* Mobile first */
.kanban-board {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  width: 90vw;
}

/* Desktop */
@media (min-width: 768px) {
  .kanban-board {
    width: 97vw;
  }
}
.kanban-column {
  min-width: 280px;
  background: #f5f5f5;
  border-radius: 8px;
}
.column-header {
  padding: 12px;
  border-radius: 8px 8px 0 0;
}
.column-header h3 {
  margin: 0;
  font-size: 14px;
}
.deal-count {
  font-size: 12px;
  color: #666;
}
.column-cards {
  padding: 12px;
}
.deal-card {
  background: white;
  padding: 12px;
  border-radius: 6px;
  margin-bottom: 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}
.deal-card h4 {
  margin: 0 0 8px 0;
  font-size: 14px;
}
.deal-owner {
  margin: 0;
  font-size: 12px;
  color: #666;
}
</style>
