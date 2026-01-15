import { defineStore } from "pinia";
import { ref } from "vue";

import { DealsView } from "../types";

export const useDealsStore = defineStore(
  "deals",
  () => {
    const dealsView = ref<DealsView>(DealsView.Horizontal);

    const setDealsView = (view: DealsView) => {
      dealsView.value = view;
    };

    return {
      dealsView,
      setDealsView,
    };
  },
  {
    persist: {
      paths: ["dealsView"],
    },
  },
);
