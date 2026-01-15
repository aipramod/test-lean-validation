<template>
  <div class="toolbar">
    <PeriodSwitcher />
    <AreaUnitSwitcher />
    <CurrencySelector />
  </div>
</template>

<script lang="ts" setup>
import AreaUnitSwitcher from "@/components/AreaUnitSwitcher.vue";
import CurrencySelector from "@/components/CurrencySelector.vue";
import PeriodSwitcher from "@/components/PeriodSwitcher.vue";
</script>

<style scoped>
.toolbar {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  justify-content: flex-end;
}

@media screen and (min-width: 768px) {
  .toolbar {
    flex-direction: row;
  }
}
</style>
