<template>
  <div class="kanban-container">
    <div
      v-for="stageWithDeals in dealsByStages"
      :key="stageWithDeals.name"
      class="kanban-column"
    >
      <div
        class="pipelineStage-header"
        :style="{
          backgroundColor: getStageColor(stageWithDeals.id),
        }"
      >
        <div class="name">
          {{ stageWithDeals.name }}
        </div>

        <div class="stats">
          {{ statsText(stageWithDeals.name) }}
        </div>
      </div>

      <Container
        class="card-container"
        group-name="cards"
        :get-child-payload="
          (index: number) => getCardPayload(stageWithDeals.id, index)
        "
        @drop="(e: CardDropResult) => onCardDrop(stageWithDeals.id, e)"
      >
        <Draggable v-for="card in stageWithDeals.cards" :key="card.id">
          <!-- orderInStage: {{ card.kanbanOrder }}
          stageId: {{ card.stageId }} -->
          <Card
            :deal="{
              assets: card.assets,
              capRate: card.capRate,
              id: card.id,
              image: card.image,
              name: card.name,
              owner: { avatar: card.ownerAvatar, name: card.owner },
              price: card.price,
              type: card.type,
            }"
          />
        </Draggable>
      </Container>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { Currency, formatNumberWithAbbreviation } from "@canopy/core";
import { useI18n } from "@prefabs.tech/vue3-i18n";
import { storeToRefs } from "pinia";
import { Container, Draggable } from "vue3-smooth-dnd";

import { useCurrencyStore } from "@/stores/currency";
import { displayLocalUnits } from "@/utils/local-units";
import { getCurrencyConvertedValue } from "@/utils/metrics";

import Card from "./Card.vue";
import { useDealsDataStore } from "../store/deals-data";
import {
  useDealsKanbanStore,
  type CardDropResult,
} from "../store/deals-kanban";
import { getStageColor } from "../utils";

import type { PipelineCard } from "../types";

const dealsKanbanStore = useDealsKanbanStore();

const { dealsByStages } = storeToRefs(dealsKanbanStore);

export interface KanbanProperties {
  stats: {
    dealCount: number;
    pipelineName: string;
    totalRent: number;
  }[];
}

const props = defineProps<KanbanProperties>();

const { t } = useI18n();

const currencyStore = useCurrencyStore();

const { currency } = storeToRefs(currencyStore);

const statsText = (pipelineName: string) => {
  const stat = props.stats.find((s) => s.pipelineName === pipelineName);
  if (stat) {
    const formattedRent = displayLocalUnits(
      t,
      "",
      currency.value,
      Currency.EUR,
      formatNumberWithAbbreviation(
        getCurrencyConvertedValue(
          stat.totalRent,
          Currency.EUR,
          currency.value === Currency.LocalCurrency
            ? Currency.EUR
            : currency.value,
        ),
        1,
      ) as unknown as number,
      0,
    );
    return `${t("deals.dealsInbox.kanban.dealCount", { count: stat.dealCount })} - ${formattedRent}`;
  }
  return t("deals.dealsInbox.kanban.dealCount", { count: 0 });
};

const getCardPayload = (
  stageId: number,
  index: number,
): PipelineCard | undefined => {
  const pipelineStage = dealsByStages.value.find((p) => p.id === stageId);

  return pipelineStage?.cards[index];
};

const dealsDataStore = useDealsDataStore();

const onCardDrop = (stageId: number, dropResult: CardDropResult) => {
  if (dropResult.addedIndex !== null && dropResult.payload) {
    dealsDataStore.updateDealStageAndOrder(
      dropResult.payload.id,
      stageId,
      dropResult.addedIndex,
    );
  }
};
</script>

<style scoped>
.kanban-container {
  --kanban-text-primary: #202124;
  --kanban-text-secondary: #5f6368;

  display: flex;
  gap: var(--spacing-xl);
  height: 80vh;
  overflow-x: auto;
  width: 90vw;
}

.kanban-column {
  border: 1px solid var(--color-grey-300);
  border-radius: var(--border-radius-md);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  height: 100%;
}

.kanban-column .pipelineStage-header {
  color: var(--kanban-text-primary);
  display: flex;
  font-style: Semi Bold;
  font-weight: 600;
  justify-content: space-between;
  line-height: 1.5rem;
  padding: var(--spacing-lg);
  vertical-align: middle;
}

.stats {
  color: var(--kanban-text-secondary);
  font-size: 0.875rem;
  font-style: Medium;
  font-weight: 500;
  letter-spacing: 0%;
  line-height: 1.25rem;
  vertical-align: middle;
}

.card-container {
  flex: 1;
  min-height: 9.375rem;
  overflow-y: auto;
  padding: var(--spacing-lg);
  width: 25rem;
}

@media screen and (min-width: 768px) {
  .kanban-container {
    width: 97vw;
  }
}
</style>
