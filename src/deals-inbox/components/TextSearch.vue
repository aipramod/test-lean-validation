<template>
  <InputText
    :default-value="defaultValue"
    icon="circum:search"
    :is-clear-all-enabled="true"
    :placeholder="$t('deals.dealsInbox.filters.textSearch.placeholder')"
    @change="handleSearchChange"
  />
</template>

<script lang="ts" setup>
import { InputText } from "@canopy/ui";

interface TextSearchProperties {
  defaultValue?: string;
}

withDefaults(defineProps<TextSearchProperties>(), {
  defaultValue: "",
});

const emits = defineEmits(["search"]);

const handleSearchChange = (value: string) => {
  emits("search", value);
};
</script>
