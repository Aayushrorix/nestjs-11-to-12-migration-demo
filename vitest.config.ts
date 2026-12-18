import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['src/**/*.spec.ts', 'test/**/*.e2e-spec.ts'],
    fileParallelism: false,
  },
  // SWC emits the decorator metadata Nest's dependency injection needs.
  plugins: [swc.vite({ module: { type: 'es6' } })],
});
