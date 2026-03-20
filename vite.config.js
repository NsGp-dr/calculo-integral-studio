import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Cambia esto al nombre exacto de tu repositorio en GitHub
  // Ejemplo: si tu repo es https://github.com/NsGp-dr/calculo-integral-studio
  // entonces base: '/calculo-integral-studio/'
  base: '/calculo-integral-studio/',
})
