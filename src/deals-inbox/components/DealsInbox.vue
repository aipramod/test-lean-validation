<template>
  <div class="deals-inbox">
    <div class="header">
      <div class="title">
        <h1>{{ $t("deals.dealsInbox.title") }}</h1>
        <span class="stats text-base-500">{{ formattedTotalRent }}</span>
      </div>
      <Filters />
      <Switcher
        :selected="dealsView"
        :selections="[
          { value: DealsView.Horizontal, icon: 'pajamas:list-bulleted' },
          { value: DealsView.Vertical, icon: 'solar:pause-outline' },
        ]"
        @action="setDealsView"
      />
    </div>
    <div v-if="dealsView === DealsView.Vertical" class="kanban">
      <Kanban :stats="stats.pipelines" />
    </div>
    <div v-else-if="dealsView === DealsView.Horizontal" class="two-column">
      <TwoColumn />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { Currency, formatNumberWithAbbreviation } from "@canopy/core";
import { Switcher } from "@canopy/ui";
import { useI18n } from "@prefabs.tech/vue3-i18n";
import { storeToRefs } from "pinia";
import { computed, ref } from "vue";

import { useCurrencyStore } from "@/stores/currency";
import { displayLocalUnits } from "@/utils/local-units";
import { getCurrencyConvertedValue } from "@/utils/metrics";
import { mockDealsInboxStats } from "@/views/deals-inbox/api/mock";
import Filters from "@/views/deals-inbox/components/Filters.vue";
import Kanban from "@/views/deals-inbox/components/Kanban.vue";
import TwoColumn from "@/views/deals-inbox/components/TwoColumn.vue";
import { useDealsStore } from "@/views/deals-inbox/store/index";
import { DealsView } from "@/views/deals-inbox/types";

const dealsStore = useDealsStore();
const currencyStore = useCurrencyStore();
const { t } = useI18n();

const { currency } = storeToRefs(currencyStore);
const { dealsView } = storeToRefs(dealsStore);

const { setDealsView } = dealsStore;

const stats = ref(mockDealsInboxStats);

const formattedTotalRent = computed(() => {
  return displayLocalUnits(
    t,
    "",
    currency.value,
    Currency.EUR,
    formatNumberWithAbbreviation(
      getCurrencyConvertedValue(
        stats.value.totalRent,
        Currency.EUR,
        currency.value === Currency.LocalCurrency
          ? Currency.EUR
          : currency.value,
      ),
      1,
    ) as unknown as number,
    0,
  );
});
</script>

<style scoped>
.deals-inbox {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
  padding: var(--spacing-lg) var(--spacing-lg) var(--spacing-md)
    var(--spacing-lg);
}

.header {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.title {
  align-items: center;
  color: var(--color-blue-500);
  display: flex;
  gap: var(--spacing-md);
  text-wrap: nowrap;
}

.stats {
  background-color: var(--color-green-100);
  border-radius: var(--border-radius-sm);
  color: var(--color-green-700);
  padding: var(--spacing-md);
}

:deep(.switcher) {
  min-width: 6rem;
}

@media screen and (min-width: 768px) {
  .header {
    align-items: center;
    flex-direction: row;
    justify-content: space-between;
  }
}
</style>
