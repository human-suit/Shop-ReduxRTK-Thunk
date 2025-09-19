import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

export default defineConfig({
  plugins: [react(), svgr()],
  base: '/Shop-ReduxRTK-Thunk/',
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/app/App.test.tsx'],
  },
})
