import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// Paso 2: Alias de rutas para evitar imports relativos complejos
// En lugar de '../../components/X' usamos '@/components/X'
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
