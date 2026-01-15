import { Currency, formatNumberWithAbbreviation } from "@canopy/core";
import { useI18n } from "@prefabs.tech/vue3-i18n";
import { defineStore, storeToRefs } from "pinia";
import { computed } from "vue";

import { useCurrencyStore } from "@/stores/currency";
import { formatDate } from "@/utils/date";
import { displayLocalUnits } from "@/utils/local-units";
import { getCurrencyConvertedValue } from "@/utils/metrics";

import { useDealsDataStore } from "./deals-data";
import { Deal } from "../api/types";

export type DealsList = (Deal & { price: string; date: string })[];

export const useDealsListStore = defineStore("deals-list", () => {
  const currencyStore = useCurrencyStore();
  const dealsDataStore = useDealsDataStore();

  const { currency } = storeToRefs(currencyStore);
  const { dealsData } = storeToRefs(dealsDataStore);

  const { t } = useI18n();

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

  const deals = computed((): DealsList => {
    return dealsData.value.map((dealItem: Deal) => {
      return {
        ...dealItem,
        price: formattedDealPrice(dealItem.purchasePrice),
        date: formatDate(dealItem.receivedAt, "d-MMM-yyyy"),
      };
    });
  });

  return {
    deals,
  };
});
