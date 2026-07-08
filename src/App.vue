<script setup>
import { ref, computed } from 'vue'
import { programs } from './data/programs.js'
import ProgramCard from './components/ProgramCard.vue'
import FilterSidebar from './components/FilterSidebar.vue'
import MapModal from './components/MapModal.vue'
import SignupModal from './components/SignupModal.vue'

const current_page = ref('catalog')
const selected_program_id = ref(null)

const search_query = ref('')
const active_tab = ref('all')
const selected_age = ref('any')
const is_map_open = ref(false)
const is_signup_open = ref(false)
const opened_levels = ref({ 'Базовый уровень': true })

const tabs = [
  { key: 'all', label: 'Все' },
  { key: 'paid', label: 'Платные' },
  { key: 'free', label: 'Бесплатные' }
]

function open_program(id) {
  selected_program_id.value = id
  current_page.value = 'detail'
  opened_levels.value = { 'Базовый уровень': true }
}

function back_to_catalog() {
  current_page.value = 'catalog'
}

function toggle_level(level_name) {
  opened_levels.value[level_name] = !opened_levels.value[level_name]
}

const selected_program = computed(() => {
  return programs.find(item => item.id === selected_program_id.value)
})

function matches_age_filter(program) {
  if (selected_age.value === 'any') {
    return true
  }
  if (selected_age.value === 'under7') {
    return program.age_min < 7
  }
  if (selected_age.value === '7-12') {
    return program.age_min <= 12 && program.age_max >= 7
  }
  if (selected_age.value === '12-18') {
    return program.age_min <= 18 && program.age_max >= 12
  }
  return true
}

const filtered_programs = computed(() => {
  return programs.filter(program => {
    const matches_search = program.title.toLowerCase().includes(search_query.value.toLowerCase())
    const matches_tab =
      active_tab.value === 'all' ||
      (active_tab.value === 'free' && program.price_label === 'Бесплатно') ||
      (active_tab.value === 'paid' && program.price_label !== 'Бесплатно')

    return matches_search && matches_tab && matches_age_filter(program)
  })
})

const grouped_programs = computed(() => {
  const groups = {}
  filtered_programs.value.forEach(program => {
    if (!groups[program.category]) {
      groups[program.category] = []
    }
    groups[program.category].push(program)
  })
  return groups
})

const categories_for_sidebar = computed(() => {
  const category_map = {}

  programs.forEach(program => {
    if (!category_map[program.category]) {
      category_map[program.category] = { name: program.category, count: 0, subcategory_map: {} }
    }
    category_map[program.category].count += 1

    const sub_name = program.hashtag.replace('#', '')
    if (!category_map[program.category].subcategory_map[sub_name]) {
      category_map[program.category].subcategory_map[sub_name] = 0
    }
    category_map[program.category].subcategory_map[sub_name] += 1
  })

  return Object.values(category_map).map(category => ({
    name: category.name,
    count: category.count,
    subcategories: Object.entries(category.subcategory_map).map(([name, count]) => ({ name, count }))
  }))
})
</script>

<template>
  <header class="app_header">
    <div class="app_header_logo" @click="back_to_catalog">
      <span class="app_header_logo_icon">🏅</span>
      <span class="app_header_logo_text">KidsConnect</span>
    </div>
  </header>

  <main class="app_main">

    <div v-if="current_page === 'catalog'" class="catalog">
      <div class="catalog_top_bar">
        <input v-model="search_query" type="text" placeholder="Поиск" class="catalog_search">

        <div class="catalog_tabs">
          <button
            v-for="tab in tabs"
            :key="tab.key"
            class="catalog_tab"
            :class="{ catalog_tab_active: active_tab === tab.key }"
            @click="active_tab = tab.key"
          >
            {{ tab.label }}
          </button>
        </div>

        <span class="catalog_map_link" @click="is_map_open = true">На карте 📍</span>
      </div>

      <div class="catalog_layout">
        <div class="catalog_list">
          <div v-if="filtered_programs.length === 0" class="catalog_empty">
            Ничего не найдено, попробуйте изменить запрос
          </div>

          <section v-for="(category_programs, category_name) in grouped_programs" :key="category_name" class="catalog_section">
            <h2 class="catalog_section_title">{{ category_name }}</h2>
            <ProgramCard v-for="program in category_programs" :key="program.id" :program="program" @open="open_program" />
          </section>
        </div>

        <FilterSidebar :categories="categories_for_sidebar" v-model:selected-age="selected_age" />
      </div>
    </div>

    <div v-else-if="current_page === 'detail' && selected_program" class="detail">
      <div class="detail_top_row">
        <button class="detail_back" @click="back_to_catalog">‹ Назад</button>
        <span class="detail_map_link" @click="is_map_open = true">На карте 📍</span>
      </div>

      <h1 class="detail_title">{{ selected_program.title }}</h1>

      <div class="detail_card">
        <div class="detail_main_row">
          <div class="detail_image">
            <img :src="selected_program.picture" :alt="selected_program.title">
          </div>

          <div class="detail_info">
            <span class="badge" :class="selected_program.is_recruiting ? 'badge_outline_dark' : 'badge_outline_grey'">
              {{ selected_program.is_recruiting ? 'Набор открыт' : 'Набор закрыт' }}
            </span>

            <p class="detail_info_row">👤 {{ selected_program.age }}</p>
            <p class="detail_info_row">🏃 {{ selected_program.address }}</p>
            <p class="detail_info_row">📍 {{ selected_program.place }}</p>
          </div>

          <div class="detail_price_block">
            <span v-if="selected_program.price_extra" class="badge badge_outline_dark">{{ selected_program.price_extra }}</span>
            <span class="badge" :class="selected_program.price_label === 'Бесплатно' ? 'badge_pink' : 'badge_dark'">
              {{ selected_program.price_label }}
            </span>
          </div>
        </div>

        <button class="btn btn_primary detail_signup_button" @click="is_signup_open = true">Записаться</button>
      </div>

      <div class="detail_card detail_two_columns">
        <div>
          <h2 class="detail_block_title">Группы</h2>
          <p class="detail_group_name">{{ selected_program.group_name }}</p>
          <p class="detail_info_row">🎓 {{ selected_program.teacher }}</p>
          <p class="detail_info_row">👥 {{ selected_program.occupied }} из {{ selected_program.total }}</p>
          <p class="detail_info_row">⏳ {{ selected_program.duration }}</p>
        </div>

        <div>
          <h2 class="detail_block_title">Расписание занятий</h2>
          <div v-for="(row, index) in selected_program.schedule" :key="index" class="schedule_row">
            <span>🕐 {{ row.days }}</span>
            <span v-for="(slot, slot_index) in row.slots" :key="slot_index" class="badge badge_time">{{ slot }}</span>
          </div>
        </div>
      </div>

      <div class="detail_card">
        <h2 class="detail_block_title">Описание</h2>
        <p class="detail_description">{{ selected_program.description }}</p>
      </div>

      <div class="detail_card">
        <h2 class="detail_block_title">Содержание программы</h2>

        <div v-for="level in selected_program.levels" :key="level.name" class="detail_level">
          <div class="detail_level_header" @click="toggle_level(level.name)">
            <h3>{{ level.name }}</h3>
            <span>{{ opened_levels[level.name] ? '⌃' : '⌄' }}</span>
          </div>

          <div v-if="opened_levels[level.name]" class="detail_level_body">
            <p v-if="level.parts.length === 0" class="detail_level_empty">
              Информация по этому уровню появится позже
            </p>

            <div v-for="(part, index) in level.parts" :key="index" class="detail_curriculum_item">
              <p class="detail_curriculum_title">{{ part.title }}</p>
              <ul>
                <li v-for="(hour_line, hour_index) in part.hours" :key="hour_index">{{ hour_line }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <MapModal v-if="is_map_open" @close="is_map_open = false" />
    <SignupModal v-if="is_signup_open && selected_program" :program_title="selected_program.title" @close="is_signup_open = false" />

  </main>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #f2eeee;
  font-family: 'Segoe UI', Roboto, Arial, sans-serif;
  color: #2b2b2b;
}

.app_header {
  background: #7a1f3d;
  padding: 20px 40px;
}

.app_header_logo {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #fff;
  width: fit-content;
  cursor: pointer;
}

.app_header_logo_icon {
  font-size: 28px;
}

.app_header_logo_text {
  font-size: 24px;
  font-weight: 700;
}

.app_main {
  max-width: 1400px;
  margin: 0 auto;
  padding: 24px 40px 60px;
}

.catalog_top_bar {
  display: flex;
  align-items: center;
  gap: 20px;
  background: #fff;
  padding: 14px 20px;
  border-radius: 10px;
  margin-bottom: 20px;
}

.catalog_search {
  flex: 1;
  max-width: 260px;
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid #ddd;
}

.catalog_tabs {
  display: flex;
  gap: 10px;
}

.catalog_tab {
  border: none;
  background: transparent;
  padding: 8px 14px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
  color: #4a4a4a;
}

.catalog_tab_active {
  background: #7a1f3d;
  color: #fff;
}

.catalog_map_link {
  margin-left: auto;
  color: #7a1f3d;
  font-size: 14px;
  cursor: pointer;
}

.catalog_layout {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 24px;
}

.catalog_section_title {
  font-size: 20px;
  margin: 20px 0 12px;
}

.catalog_empty {
  background: #fff;
  padding: 30px;
  text-align: center;
  border-radius: 10px;
  color: #6a6a6a;
}

.detail_top_row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
}

.detail_back {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 15px;
  color: #2b2b2b;
}

.detail_map_link {
  color: #7a1f3d;
  cursor: pointer;
}

.detail_title {
  margin: 0 0 16px;
}

.detail_card {
  background: #fff;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 16px;
}

.detail_main_row {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.detail_image {
  width: 200px;
  height: 150px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
}

.detail_image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.detail_info {
  flex: 1;
}

.detail_info_row {
  margin: 6px 0;
  font-size: 14px;
}

.detail_price_block {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-end;
}

.detail_signup_button {
  margin-top: 16px;
  float: right;
}

.detail_two_columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.detail_block_title {
  color: #7a1f3d;
  font-size: 16px;
  margin: 0 0 12px;
  text-transform: uppercase;
}

.detail_group_name {
  font-weight: 600;
  margin: 0 0 10px;
}

.detail_description {
  line-height: 1.6;
  color: #3a3a3a;
}

.detail_level {
  border-top: 1px solid #eee;
  padding: 12px 0;
}

.detail_level_header {
  display: flex;
  justify-content: space-between;
  cursor: pointer;
  font-weight: 600;
  color: #7a1f3d;
}

.detail_level_body {
  margin-top: 10px;
}

.detail_level_empty {
  color: #8a8a8a;
  font-size: 14px;
}

.detail_curriculum_item {
  margin-bottom: 14px;
}

.detail_curriculum_title {
  font-weight: 600;
  margin-bottom: 6px;
}

.detail_curriculum_item ul {
  margin: 0;
  padding-left: 20px;
  font-size: 14px;
  color: #3a3a3a;
}

.schedule_row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 6px;
  font-size: 14px;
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

.badge_outline_dark {
  border: 1px solid #7a1f3d;
  color: #7a1f3d;
  background: #fff;
}

.badge_outline_grey {
  border: 1px solid #aaa;
  color: #6a6a6a;
  background: #fff;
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

@media (max-width: 900px) {
  .catalog_layout {
    grid-template-columns: 1fr;
  }
  .detail_two_columns {
    grid-template-columns: 1fr;
  }
}
</style>
