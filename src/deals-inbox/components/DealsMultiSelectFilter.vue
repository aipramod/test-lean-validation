<template>
  <MultiSelector
    v-model="selectedValues"
    class="multi-selector"
    :default-value="defaultValue"
    :disabled="loading || disabled"
    :max-selected-labels="maxSelectedLabels"
    :options="normalizedOptions"
    :placeholder="placeholder"
    @change="handleChange"
  />
</template>

<script lang="ts" setup>
import { MultiSelect as MultiSelector } from "@canopy/ui";
import { computed, ref } from "vue";

import type { Option } from "@/views/deals-inbox/types";

const emits = defineEmits<{
  (event: "change", value: string[]): void;
}>();

const props = withDefaults(
  defineProps<{
    defaultValue?: string[];
    disabled?: boolean;
    loading: boolean;
    maxSelectedLabels?: number;
    options: Array<string | Option>;
    placeholder: string;
  }>(),
  {
    defaultValue: undefined,
    disabled: false,
    maxSelectedLabels: 1,
  }
);

const selectedValues = ref<string[]>(props.defaultValue ?? []);

const normalizedOptions = computed(() =>
  props.options.map((option) =>
    typeof option === "string" ? option : option.name
  )
);

const handleChange = (value?: string[] | null) => {
  selectedValues.value = value ?? [];
  emits("change", selectedValues.value);
};
</script>

<style scoped>
@media screen and (min-width: 768px) {
  .multi-selector {
    width: 15%;
  }
}

:deep(.multiselect-label) {
  ---color-grey-800: #1f2937;
  color: var(--color-grey-800);
  text-wrap: nowrap;
}
</style>
