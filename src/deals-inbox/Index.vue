<template>
  <Page class="deals">
    <template #top-bar>
      <Toolbar />
    </template>
    <template #content>
      <DealsInbox />
    </template>
  </Page>
</template>

<script lang="ts" setup>
import { onBeforeMount } from "vue";

import DealsInbox from "./components/DealsInbox.vue";
import Page from "./components/Page.vue";
import Toolbar from "./components/Toolbar.vue";
import { useDealsDataStore } from "./store/deals-data";

const dealsDataStore = useDealsDataStore();

onBeforeMount(() => {
  dealsDataStore.fetchDeals();
});
</script>

<style scoped>
.table-options-setting {
  display: none;
}

.deals-search-bar {
  margin-left: auto;
}

@media screen and (min-width: 992px) {
  .table-options-setting {
    display: block;
  }
}
</style>
