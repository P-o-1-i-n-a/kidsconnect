<script setup>
import { map_picture } from '../data/programs.js'

defineEmits(['close'])
</script>

<template>
  <div class="modal_overlay" @click.self="$emit('close')">
    <div class="modal">
      <button class="modal_close" @click="$emit('close')">✕</button>
      <h2 class="modal_title">Расположение на карте</h2>
      <img :src="map_picture" alt="карта" class="modal_map_image">
    </div>
  </div>
</template>

<style scoped>
.modal_overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.modal {
  background: #fff;
  border-radius: 10px;
  padding: 24px;
  width: 90%;
  max-width: 680px;
  position: relative;
}

.modal_close {
  position: absolute;
  top: 14px;
  right: 14px;
  border: none;
  background: none;
  font-size: 18px;
  cursor: pointer;
  color: #6a6a6a;
}

.modal_title {
  margin: 0 0 16px;
}

.modal_map_image {
  width: 100%;
  border-radius: 8px;
  display: block;
}
</style>
