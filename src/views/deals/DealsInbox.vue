<template>
  <div class="deals-inbox">
    <header class="deals-header">
      <h1>Deals Inbox</h1>
    </header>
    <div class="deals-content">
      <Kanban :deals="deals" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Kanban from '@/components/deals/Kanban.vue'

const deals = ref([
  { id: 1, name: 'Portfolio Alpha', stage: 'lead', owner: 'John Doe' },
  { id: 2, name: 'Building Beta', stage: 'due-diligence', owner: 'Jane Smith' },
  { id: 3, name: 'Complex Gamma', stage: 'negotiation', owner: 'John Doe' },
])
</script>

<style scoped>
.deals-inbox {
  padding: 20px;
}
.deals-header {
  margin-bottom: 20px;
}
.deals-content {
  width: 100%;
}
</style>
