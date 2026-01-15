<template>
  <div class="deals-inbox">
    <div class="header">
      <div class="title">
        <h1>{{ $t("deals.dealsInbox.title") }}</h1>
        <span class="stats text-base-500">{{ formattedTotalRent }}</span>
      </div>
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
import { useI18n } from "@dzangolab/vue3-i18n";
import { storeToRefs } from "pinia";
import { computed, ref } from "vue";

import { useCurrencyStore } from "@/stores/currency";
import { displayLocalUnits } from "@/utils/local-units";
import { getCurrencyConvertedValue } from "@/utils/metrics";

import { DealsView } from "../types";
import Kanban from "./Kanban.vue";
import TwoColumn from "./TwoColumn.vue";
import { mockDealsInboxStats } from "../api/mock";
import { useDealsStore } from "../store/index";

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
  align-items: center;
  display: flex;
  gap: var(--spacing-md);
  justify-content: space-between;
}

.title {
  align-items: center;
  color: var(--color-blue-500);
  display: flex;
  gap: var(--spacing-md);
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
</style>
