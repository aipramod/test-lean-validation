<template>
  <div class="two-column-container">
    <div class="deals-list">
      <DealsList :deals="deals" />
    </div>
    <div class="deals-map">
      <AssetsMap />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { storeToRefs } from "pinia";

import AssetsMap from "@/views/daily-board/components/AssetsMap/AssetsMap.vue";

import DealsList from "./DealsList.vue";
import { useDealsListStore } from "../store/deals-list";

const dealsListStore = useDealsListStore();

const { deals } = storeToRefs(dealsListStore);
</script>

<style scoped>
.two-column-container {
  display: grid;
  gap: var(--spacing-lg);
  grid-template: "map" "list";
}

.deals-list {
  grid-area: list;
}

.deals-map {
  grid-area: map;
}

@media screen and (min-width: 768px) {
  .two-column-container {
    grid-template: "list map";
    grid-template-columns: 1fr 1fr;
  }
}
</style>
