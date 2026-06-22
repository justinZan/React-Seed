import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          antd: ['antd', '@ant-design/icons'],
          http: ['axios'],
          i18n: ['i18next', 'react-i18next'],
          react: ['react', 'react-dom', 'react-router-dom'],
          state: ['zustand']
        }
      }
    }
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@': new URL('./src', import.meta.url).pathname
    }
  },
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      thresholds: {
        branches: 40,
        functions: 70,
        lines: 60,
        statements: 60
      }
    },
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts'
  }
})
