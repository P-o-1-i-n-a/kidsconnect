<script setup>
import { ref } from 'vue'

defineProps({
  program_title: { type: String, required: true }
})

const emit = defineEmits(['close'])

const parent_name = ref('')
const child_name = ref('')
const child_age = ref('')
const phone = ref('')
const is_submitted = ref(false)

function submit_form() {
  is_submitted.value = true
}
</script>

<template>
  <div class="modal_overlay" @click.self="emit('close')">
    <div class="modal">
      <button class="modal_close" @click="emit('close')">✕</button>

      <template v-if="!is_submitted">
        <h2 class="modal_title">Запись на кружок</h2>
        <p class="modal_subtitle">{{ program_title }}</p>

        <form @submit.prevent="submit_form">
          <label class="modal_label">
            Имя родителя
            <input v-model="parent_name" type="text" required placeholder="Иван Иванов">
          </label>

          <label class="modal_label">
            Имя ребёнка
            <input v-model="child_name" type="text" required placeholder="Пётр Иванов">
          </label>

          <label class="modal_label">
            Возраст ребёнка
            <input v-model="child_age" type="number" min="1" max="18" required placeholder="12">
          </label>

          <label class="modal_label">
            Телефон для связи
            <input v-model="phone" type="tel" required placeholder="+7 900 000-00-00">
          </label>

          <button type="submit" class="btn btn_primary modal_submit">Отправить заявку</button>
        </form>
      </template>

      <template v-else>
        <h2 class="modal_title">Заявка отправлена!</h2>
        <p class="modal_subtitle">Мы свяжемся с вами по указанному телефону в ближайшее время.</p>
        <button class="btn btn_primary modal_submit" @click="emit('close')">Закрыть</button>
      </template>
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
  padding: 28px;
  width: 90%;
  max-width: 420px;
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
  margin: 0 0 6px;
}

.modal_subtitle {
  color: #6a6a6a;
  margin: 0 0 20px;
  font-size: 14px;
}

.modal_label {
  display: block;
  margin-bottom: 14px;
  font-size: 14px;
  font-weight: 600;
}

.modal_label input {
  display: block;
  width: 100%;
  margin-top: 6px;
  padding: 9px 10px;
  border-radius: 6px;
  border: 1px solid #ddd;
  font-size: 14px;
  font-weight: 400;
  box-sizing: border-box;
}

.modal_submit {
  width: 100%;
  padding: 12px;
  margin-top: 6px;
  font-size: 15px;
}

.btn_primary {
  background: #7a1f3d;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
</style>
