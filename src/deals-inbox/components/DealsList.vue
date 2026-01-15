<template>
  <div class="deal-list">
    <div
      v-for="deal in deals"
      :key="deal.id"
      :style="{
        '--accent-color': getStageColor(deal.stageId),
      }"
      class="deal-list-item"
    >
      <img :src="getDealImage(deal)" alt="" class="deal-image" />
      <div class="deal-header">
        <h3 class="deal-name">{{ deal.name }}</h3>
        <div class="deal-metadata">
          <div
            :style="{
              '--dealStage-background-color': getStageColor(deal.stageId),
              '--dealStage-border': getStageColor(deal.stageId).replace(
                '80',
                '',
              ),
              '--dealStage-text': darkenColor(getStageColor(deal.stageId)),
            }"
            class="deal-stage"
          >
            {{ getStage(deal.stageId).name }}
          </div>
          <div class="deal-price">
            {{ deal.price }}
          </div>
        </div>
      </div>
      <div class="deal-content">
        <div v-if="deal.owner" class="deal-owner">
          <img
            v-if="deal.owner?.avatarUrl"
            :src="deal.owner.avatarUrl"
            class="owner-avatar"
          />
          <span class="owner-name text-sm-500">{{ deal.owner.name }}</span>
        </div>
        <div class="deal-date">
          <Icon icon="cuida:calendar-outline" class="icon" />
          <span class="text-sm-500">{{ deal.date }}</span>
        </div>
        <div class="deal-type">
          <Icon icon="lucide:building-2" class="icon" />
          <span class="text-sm-500"
            >{{ deal.assetsTypes }}, {{ deal.assetsCount }}
            {{ $t("assets") }}</span
          >
        </div>
        <div class="deal-address">
          <Icon icon="lineicons:map-marker-5" class="icon" />
          <span class="text-sm-500">{{ deal.locations }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { PropType } from "vue";

import { DealsList } from "../store/deals-list";
import { getStageColor, getStage } from "../utils";

import type { Deal } from "../api/types";

defineProps({
  deals: {
    required: true,
    type: Array as PropType<DealsList>,
  },
});

const darkenColor = (hex: string, factor = 0.75) => {
  hex = hex.replace(/80$/i, "");

  const r = parseInt(hex.substring(1, 3), 16);
  const g = parseInt(hex.substring(3, 5), 16);
  const b = parseInt(hex.substring(5, 7), 16);

  const dr = Math.floor(r * factor);
  const dg = Math.floor(g * factor);
  const db = Math.floor(b * factor);

  return `rgb(${dr}, ${dg}, ${db})`;
};

const getDealImage = (deal: Deal) => {
  if (!deal.images || deal.images.length === 0) {
    return "#";
  }

  return deal.images[0]?.url ?? "#";
};
</script>

<style scoped>
.deal-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.deal-list-item {
  align-items: center;
  background: white;
  border: 1px solid var(--color-grey-200);
  border-top: 6px solid var(--accent-color);
  border-radius: var(--spacing-md);
  display: grid;
  gap: var(--spacing-md);
  grid-template-areas:
    "image header"
    "image content";
  grid-template-columns: auto 1fr;
  padding: 10px;
}

.deal-image {
  border-radius: var(--border-radius-md);
  grid-area: image;
  height: 60px;
  object-fit: cover;
  width: 60px;
}

.deal-header {
  align-items: center;
  display: flex;
  gap: var(--spacing-lg);
  grid-area: header;
  justify-content: space-between;
}

.deal-metadata {
  align-items: center;
  display: flex;
  gap: var(--spacing-md);
}

.deal-name {
  color: var(--color-grey-900);
}

.deal-stage {
  background-color: var(--dealStage-background-color);
  border: 1px solid var(--dealStage-border);
  border-radius: var(--spacing-md);
  color: var(--dealStage-text);
  padding: var(--spacing-sm);
  font-size: 0.75rem;
}

.deal-content {
  align-items: center;
  color: var(--color-gray-700);
  display: flex;
  gap: var(--spacing-lg);
  grid-area: content;
}

.deal-owner {
  align-items: center;
  display: flex;
  gap: var(--spacing-md);
}

.owner-avatar {
  border-radius: 50%;
  height: 1rem;
  object-fit: cover;
  width: 1rem;
}

.deal-date {
  align-items: center;
  display: flex;
  gap: var(--spacing-md);
}

.deal-type {
  align-items: center;
  display: flex;
  gap: var(--spacing-sm);
}

.deal-address {
  align-items: center;
  display: flex;
  gap: var(--spacing-sm);
}

.icon {
  color: var(--color-grey-400);
  height: 1.25rem;
  width: 1.25rem;
}
</style>
