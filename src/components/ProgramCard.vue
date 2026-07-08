<script setup>
defineProps({
  program: { type: Object, required: true }
})

const emit = defineEmits(['open'])
</script>

<template>
  <div class="program_card">
    <div class="program_card_image">
      <img :src="program.picture" :alt="program.title">
    </div>

    <div class="program_card_body">
      <div class="program_card_top_row">
        <h3 class="program_card_title">{{ program.title }}</h3>

        <div class="program_card_badges">
          <span v-if="program.price_extra" class="badge badge_outline">{{ program.price_extra }}</span>
          <span class="badge" :class="program.price_label === 'Бесплатно' ? 'badge_pink' : 'badge_dark'">
            {{ program.price_label }} <span v-if="program.price_note">{{ program.price_note }}</span>
          </span>
        </div>
      </div>

      <p class="program_card_hashtag">{{ program.hashtag }}</p>

      <p class="program_card_info">👤 {{ program.age }}</p>
      <p class="program_card_info">🏃 {{ program.address }}</p>
      <p class="program_card_info">📍 {{ program.place }}</p>

      <div class="program_card_schedule">
        <div v-for="(row, index) in program.schedule" :key="index" class="schedule_row">
          <span>🕐 {{ row.days }}</span>
          <span v-for="(slot, slot_index) in row.slots" :key="slot_index" class="badge badge_time">{{ slot }}</span>
        </div>
      </div>

      <button class="btn btn_primary program_card_button" @click="emit('open', program.id)">Подробнее</button>
    </div>
  </div>
</template>

<style scoped>
.program_card {
  display: flex;
  gap: 20px;
  background: #fff;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 16px;
  border-left: 4px solid #7a1f3d;
}

.program_card_image {
  flex-shrink: 0;
  width: 160px;
  height: 130px;
  border-radius: 8px;
  overflow: hidden;
}

.program_card_image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.program_card_body {
  flex: 1;
  min-width: 0;
}

.program_card_top_row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.program_card_title {
  margin: 0;
  font-size: 18px;
}

.program_card_badges {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.program_card_hashtag {
  color: #7a1f3d;
  margin: 4px 0 10px;
  font-size: 14px;
}

.program_card_info {
  margin: 4px 0;
  font-size: 14px;
  color: #4a4a4a;
}

.schedule_row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 6px;
  font-size: 14px;
}

.program_card_button {
  margin-top: 14px;
}

.badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 12px;
  white-space: nowrap;
}

.badge_pink {
  background: #f4a3b5;
  color: #fff;
}

.badge_dark {
  background: #7a1f3d;
  color: #fff;
}

.badge_outline {
  border: 1px solid #7a1f3d;
  color: #7a1f3d;
}

.badge_time {
  background: #f3e2c4;
  color: #6b4a1f;
}

.btn {
  border: none;
  border-radius: 6px;
  padding: 10px 20px;
  font-size: 14px;
  cursor: pointer;
}

.btn_primary {
  background: #7a1f3d;
  color: #fff;
}
</style>
