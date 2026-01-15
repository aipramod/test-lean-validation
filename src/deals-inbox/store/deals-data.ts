import { defineStore } from "pinia";
import { ref } from "vue";

import { getDeals, updateDeal } from "@/views/deals-inbox/api";

import { Deal } from "../api/types";

export const useDealsDataStore = defineStore("deals-data", () => {
  const loadingStartedAt = ref<Date>();

  const limit = ref(10);
  const offset = ref(0);

  const dealsData = ref<Deal[]>([]);

  async function fetchDeals() {
    loadingStartedAt.value = new Date();

    const response: Deal[] = await getDeals({
      limit: limit.value,
      offset: offset.value,
    });

    dealsData.value = response;

    loadingStartedAt.value = undefined;
  }

  // FIXME [UKS 2025-Dec-02] this is quick hack, still need to think about how to handle this better
  async function updateDealStageAndOrder(
    dealId: number,
    newStageId: number,
    newIndex: number,
  ) {
    const deal = dealsData.value.find((d) => d.id === dealId);
    if (!deal) {
      return;
    }

    const oldStageId = deal.stageId;
    const oldIndex = deal.orderInStage;

    if (oldStageId === newStageId) {
      // if the deal is in the same stage, we need to update the order in the stage
      const stageDeals = dealsData.value
        .filter((d) => d.stageId === oldStageId)
        .sort((a, b) => a.orderInStage - b.orderInStage);

      const currentIndex = stageDeals.findIndex((d) => d.id === dealId);
      if (currentIndex === -1) {
        return;
      }

      stageDeals.splice(currentIndex, 1);
      stageDeals.splice(newIndex, 0, deal);

      stageDeals.forEach((d, index) => {
        d.orderInStage = index;
      });
    } else {
      // if the deal is in a different stage, we need to update the order in the stage
      const oldStageDeals = dealsData.value
        .filter((d) => d.stageId === oldStageId && d.id !== dealId)
        .sort((a, b) => a.orderInStage - b.orderInStage);

      oldStageDeals.forEach((d, index) => {
        d.orderInStage = index;
      });

      const newStageDeals = dealsData.value
        .filter((d) => d.stageId === newStageId)
        .sort((a, b) => a.orderInStage - b.orderInStage);

      deal.stageId = newStageId;
      newStageDeals.splice(newIndex, 0, deal);

      newStageDeals.forEach((d, index) => {
        d.orderInStage = index;
      });
    }

    if (deal.stageId !== oldStageId || deal.orderInStage !== oldIndex) {
      await updateDeal(dealId, {
        orderInStage: deal.orderInStage,
        stageId: deal.stageId,
      });
    }
  }

  return {
    dealsData,
    fetchDeals,
    updateDealStageAndOrder,
  };
});
