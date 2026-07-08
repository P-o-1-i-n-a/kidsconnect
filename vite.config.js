import { defineConfig } from 'vite' // основная функция настройки vite
import vue from '@vitejs/plugin-vue' // плагин для поддержки .vue файлов

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  base: '/kidsconnect/' // важно для github pages: название должно совпадать с именем репозитория
})
