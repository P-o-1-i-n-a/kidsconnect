<script setup>
defineProps({
  categories: { type: Array, required: true }
})

const selected_age = defineModel('selectedAge')

const other_directions = [
  'ДПИ и ремесла', 'Техническое конструирование', 'Словесность', 'Иностранные языки',
  'Развитие интеллекта', 'Информационные технологии', 'История и Традиции', 'Педагогика',
  'Музыка и звук', 'Пение', 'Хореография(танцы)', 'Зрелищные искусства', 'Мода и стиль',
  'Познавательные развлечения', 'Туризм', 'Естественные науки', 'Люди и животные',
  'Эстетические виды спорта', 'Технические виды спорта', 'Командно-игровой спорт',
  'Индивидуально игровой спорт', 'Водные виды спорта', 'Физкультура'
]
</script>

<template>
  <aside class="filters">
    <h2 class="filters_title">Фильтры</h2>

    <div class="filters_block">
      <label class="filters_label">Возраст</label>
      <select v-model="selected_age" class="filters_select">
        <option value="any">Любой</option>
        <option value="under7">До 7 лет</option>
        <option value="7-12">7-12 лет</option>
        <option value="12-18">12-18 лет</option>
      </select>
    </div>

    <div class="filters_block">
      <label class="filters_label">Пол</label>
      <label class="filters_checkbox"><input type="checkbox" checked> Мужской</label>
      <label class="filters_checkbox"><input type="checkbox" checked> Женский</label>
    </div>

    <div class="filters_block">
      <label class="filters_label">Каталог</label>

      <div v-for="category in categories" :key="category.name" class="filters_category">
        <div class="filters_category_title">
          {{ category.name }} <span class="filters_count">{{ category.count }}</span>
        </div>
        <div v-for="sub in category.subcategories" :key="sub.name" class="filters_subcategory">
          • {{ sub.name }} <span class="filters_count">{{ sub.count }}</span>
        </div>
      </div>

      <div v-for="direction in other_directions" :key="direction" class="filters_category_title filters_category_title_collapsed">
        {{ direction }} <span class="filters_arrow">⌄</span>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.filters {
  background: #fff;
  border-radius: 10px;
  padding: 20px;
  height: fit-content;
}

.filters_title {
  margin: 0 0 16px;
  font-size: 18px;
}

.filters_block {
  margin-bottom: 20px;
}

.filters_label {
  display: block;
  font-weight: 600;
  margin-bottom: 8px;
  font-size: 14px;
}

.filters_select {
  width: 100%;
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid #ddd;
}

.filters_checkbox {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  margin-bottom: 6px;
}

.filters_category_title {
  display: flex;
  justify-content: space-between;
  padding: 6px 0;
  font-weight: 600;
  font-size: 14px;
  border-bottom: 1px solid #f0f0f0;
}

.filters_category_title_collapsed {
  color: #6a6a6a;
  font-weight: 400;
}

.filters_subcategory {
  display: flex;
  justify-content: space-between;
  padding: 4px 0 4px 12px;
  font-size: 13px;
  color: #4a4a4a;
}

.filters_count {
  color: #7a1f3d;
  font-weight: 600;
}

.filters_arrow {
  color: #9a9a9a;
}
</style>
