<template>
  <div class="filters">
    <TextSearch :default-value="searchQuery" @search="setSearchQuery" />
    <MultiSelectFilter
      :default-value="selectedStatuses"
      :loading="false"
      :options="availabeStatuses"
      :placeholder="$t('deals.dealsInbox.filters.status.placeholder')"
      @change="setStatuses"
    />
    <MultiSelectFilter
      :default-value="selectedOwners"
      :loading="false"
      :options="availableOwners"
      :placeholder="$t('deals.dealsInbox.filters.owner.placeholder')"
      @change="setOwners"
    />
    <Button
      icon="mdi:filter-outline"
      :size="ButtonSize.MEDIUM"
      :type="clearButtonType"
      @click="clearFilters"
    />
  </div>
</template>

<script lang="ts" setup>
import { Button, ButtonSize, ButtonType } from "@canopy/ui";
import { storeToRefs } from "pinia";
import { computed } from "vue";

import MultiSelectFilter from "@/views/deals-inbox/components/DealsMultiSelectFilter.vue";
import TextSearch from "@/views/deals-inbox/components/TextSearch.vue";
import { useDealsFiltersStore } from "@/views/deals-inbox/store/deals-filters";

const clearButtonType = computed(() =>
  anyFilterActive.value ? ButtonType.PRIMARY : ButtonType.SECONDARY,
);

const dealsFiltersStore = useDealsFiltersStore();

const {
  anyFilterActive,
  availableOwners,
  availabeStatuses,
  searchQuery,
  selectedStatuses,
  selectedOwners,
} = storeToRefs(dealsFiltersStore);

const { setSearchQuery, setStatuses, setOwners, clearFilters } =
  dealsFiltersStore;
</script>

<style scoped>
.filters {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  width: 100%;
}

@media screen and (min-width: 768px) {
  .filters {
    flex-direction: row;
  }
}
</style>
