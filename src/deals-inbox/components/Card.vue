<template>
  <div class="card">
    <h3 class="card-name">{{ deal.name }}</h3>

    <div class="card-details">
      <img
        v-if="deal.image"
        :src="deal.image"
        :alt="deal.name"
        class="card-image"
      />

      <div class="rows">
        <div v-if="deal.type" class="card-info-row">
          <span class="card-label"
            >{{ $t("deals.dealsInbox.kanban.card.type") }}:&nbsp;</span
          >
          <span class="card-value"> {{ deal.type }}</span>
        </div>
        <div v-if="deal.assets !== undefined" class="card-info-row">
          <span class="card-label"
            >{{ $t("deals.dealsInbox.kanban.card.assets") }}:&nbsp;</span
          >
          <span class="card-value"> {{ deal.assets }}</span>
        </div>
        <div v-if="deal.capRate" class="card-info-row">
          <span class="card-label"
            >{{ $t("deals.dealsInbox.kanban.card.capRate") }}:&nbsp;</span
          >
          <span class="card-value"> {{ deal.capRate }}</span>
        </div>
      </div>
    </div>

    <div class="card-footer">
      <div v-if="deal.owner" class="card-owner">
        <img
          v-if="deal.owner.avatar"
          :src="deal.owner.avatar"
          :alt="deal.owner.name"
          class="owner-avatar"
        />
        <span class="owner-name">{{ deal.owner.name }}</span>
      </div>
      <div v-if="deal.price" class="card-price">
        {{ deal.price }}
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
export interface CardOwner {
  avatar?: string;
  name: string;
}

export interface DealCard {
  assets?: number;
  capRate?: string;
  id: number;
  image?: string;
  name: string;
  owner?: CardOwner;
  price?: string;
  type?: string;
}

defineProps<{
  deal: DealCard;
}>();
</script>

<style scoped>
.card {
  --card-background: #f8f9fa;
  --card-border-color: #e0e0e0;
  --card-text-primary: #202124;
  --card-text-secondary: #5f6368;

  background: var(--card-background);
  border: 1px solid var(--card-border-color);
  border-radius: var(--border-radius-md);
  cursor: grab;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-lg);
  padding: var(--spacing-xl);
}

.card:active {
  cursor: grabbing;
}

.card-details {
  display: flex;
  gap: var(--spacing-lg);
}

.card-footer {
  align-items: center;
  display: flex;
  justify-content: space-between;
}

.card-image {
  border-radius: var(--border-radius-md);
  height: 3.75rem;
  object-fit: cover;
  width: 3.75rem;
}

.card-info-row {
  display: flex;
}

.card-label {
  color: var(--card-text-secondary);
  font-size: 0.875rem;
  font-style: Regular;
  font-weight: 400;
  letter-spacing: 0%;
  line-height: 1.25rem;
  vertical-align: middle;
}

.card-name {
  color: var(--card-text-primary);
  font-size: 1rem;
  font-style: Bold;
  font-weight: 700;
  letter-spacing: 0%;
  line-height: 1.5rem;
  vertical-align: middle;
}

.card-price {
  color: var(--color-green-500);
  font-size: 1rem;
  font-style: Bold;
  font-weight: 700;
  letter-spacing: 0%;
  line-height: 1.5rem;
  vertical-align: middle;
}

.card-value {
  color: var(--card-text-primary);
  font-size: 0.875rem;
  font-style: Medium;
  font-weight: 500;
  letter-spacing: 0%;
  line-height: 1.25rem;
  vertical-align: middle;
}

.card-owner {
  align-items: center;
  display: flex;
  gap: var(--spacing-md);
}

.owner-avatar {
  border-radius: 50%;
  height: 2rem;
  object-fit: cover;
  width: 2rem;
}

.owner-name {
  color: var(--card-text-primary);
  font-size: 0.75rem;
  font-style: Medium;
  font-weight: 500;
  letter-spacing: 0%;
  line-height: 1rem;
  vertical-align: middle;
}
</style>
