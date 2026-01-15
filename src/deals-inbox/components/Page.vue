<template>
  <div class="page">
    <div class="top-bar">
      <slot name="top-bar"></slot>
    </div>
    <div class="content">
      <slot name="content"></slot>
    </div>
  </div>
</template>

<style scoped>
.page {
  display: grid;
  gap: var(--spacing-lg);
  grid-template-areas:
    "top-bar"
    "content";
}

.top-bar {
  grid-area: top-bar;
}

.content {
  background: var(--color-white);
  border-radius: var(--border-radius-md);
  grid-area: content;
}
</style>
