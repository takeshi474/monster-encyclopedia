import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages のサブパス（リポジトリ名）で公開するための設定
  base: '/monster-encyclopedia/',
})
