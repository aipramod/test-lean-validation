import { defineStore } from "pinia";
import { computed, ref } from "vue";

import { stages } from "@/views/deals-inbox/api/mock";

import type { Option } from "@/views/deals-inbox/types";

export const useDealsFiltersStore = defineStore("deals-filters", () => {
  const availabeStatuses = ref(stages.map((stage) => stage.name));
  const availableOwners = ref<Option[]>([
    { id: "3d540e7d-56de-4e69-a32d-a3e18ecaa406", name: "John Doe" },
    { id: "c2f0b5a1-4c7d-4e3a-9b5e-7a8a1c9f1c12", name: "Jane Smith" },
    { id: "5a1d8c3b-7e2f-4f8c-9a9c-1b2c3d4e5f60", name: "Alice Johnson" },
    { id: "9b8c7d6e-5f4a-3b2c-1d0e-9f8a7b6c5d4e", name: "Bob Brown" },
  ]);

  const searchQuery = ref("");
  const selectedStatuses = ref<string[]>([]);
  const selectedOwners = ref<string[]>([]);

  const anyFilterActive = computed(
    () =>
      Boolean(searchQuery.value) ||
      selectedStatuses.value.length > 0 ||
      selectedOwners.value.length > 0,
  );

  const setSearchQuery = (value: string) => {
    searchQuery.value = value;
  };

  const setStatuses = (value: string[]) => {
    selectedStatuses.value = value ?? [];
  };

  const setOwners = (value: string[]) => {
    selectedOwners.value = value ?? [];
  };

  const clearFilters = () => {
    searchQuery.value = "";
    selectedStatuses.value = [];
    selectedOwners.value = [];
  };

  return {
    anyFilterActive,
    availableOwners,
    availabeStatuses,
    clearFilters,
    searchQuery,
    selectedOwners,
    selectedStatuses,
    setOwners,
    setSearchQuery,
    setStatuses,
  };
});
