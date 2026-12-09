import { resolve } from 'node:path';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  define: {
    __BSA_VERSION__: JSON.stringify('0.0.1-R1'),
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
