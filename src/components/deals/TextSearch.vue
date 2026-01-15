<template>
  <div class="text-search">
    <span class="search-icon">🔍</span>
    <input
      v-model="searchText"
      type="text"
      placeholder="Search deals..."
      class="search-input"
      @input="onInput"
    />
    <button
      v-if="searchText"
      class="clear-btn"
      @click="clearSearch"
    >
      ✕
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['search'])

const searchText = ref('')

const onInput = () => {
  emit('search', searchText.value)
}

const clearSearch = () => {
  searchText.value = ''
  emit('search', '')
}
</script>

<style scoped>
.text-search {
  display: flex;
  align-items: center;
  background: white;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 8px 12px;
  gap: 8px;
}
.search-icon {
  font-size: 14px;
}
.search-input {
  border: none;
  outline: none;
  flex: 1;
  font-size: 14px;
}
.clear-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: #999;
  font-size: 12px;
}
.clear-btn:hover {
  color: #333;
}
</style>
