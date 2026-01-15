import {
  Currency,
  formatNumberWithAbbreviation,
  DASH_UNICODE,
} from "@canopy/core";
import { useI18n } from "@prefabs.tech/vue3-i18n";
import { defineStore, storeToRefs } from "pinia";
import { computed } from "vue";

import { useCurrencyStore } from "@/stores/currency";
import { displayLocalUnits } from "@/utils/local-units";
import { getCurrencyConvertedValue } from "@/utils/metrics";
import { formatNumber } from "@/utils/number";

import { useDealsDataStore } from "./deals-data";
import { stageColors, stages } from "../api/mock";
import { Deal } from "../api/types";
import { PipelineStageWithCards } from "../types";

import type { Stage } from "../api/types";
import type { PipelineCard, PipelineStageColors } from "../types";

export type CardDropResult = {
  addedIndex: number | null;
  payload: PipelineCard;
  removedIndex: number | null;
};

export const useDealsKanbanStore = defineStore("deals-kanban", () => {
  const currencyStore = useCurrencyStore();

  const dealsDataStore = useDealsDataStore();

  const { currency } = storeToRefs(currencyStore);
  const { dealsData } = storeToRefs(dealsDataStore);

  const { t } = useI18n();

  const dealsByStages = computed((): PipelineStageWithCards[] => {
    return groupDealsByStages(dealsData.value, stages, stageColors);
  });

  const formattedDealPrice = (price) => {
    return displayLocalUnits(
      t,
      "",
      currency.value,
      Currency.EUR,
      formatNumberWithAbbreviation(
        getCurrencyConvertedValue(
          price,
          Currency.EUR,
          currency.value === Currency.LocalCurrency
            ? Currency.EUR
            : currency.value,
        ),
        1,
      ) as unknown as number,
      0,
    );
  };

  const groupDealsByStages = (
    deals: Deal[],
    stages: Stage[],
    colors: PipelineStageColors,
  ): PipelineStageWithCards[] => {
    return stages.map((stage) => {
      const stageDeals = deals
        .filter((deal) => deal.stageId === stage.id)
        .sort((a, b) => a.orderInStage - b.orderInStage);

      const cards: PipelineCard[] = stageDeals.map((deal) => ({
        assets: deal.assetsCount,
        capRate: deal.capRate
          ? formatNumber(deal.capRate, 1) + "%"
          : DASH_UNICODE,
        id: deal.id,
        image: deal.images?.[0]?.url,
        kanbanOrder: deal.orderInStage,
        name: deal.name,
        owner: deal.owner?.name,
        ownerAvatar: deal.owner?.avatarUrl,
        price: formattedDealPrice(deal.purchasePrice),
        stageId: deal.stageId,
        type: deal.assetsTypes,
      }));

      return {
        cards,
        color: colors[stage.id],
        id: stage.id,
        name: stage.name,
        priority: stage.order,
      };
    });
  };

  return {
    dealsByStages,
  };
});
