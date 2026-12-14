import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

export default defineConfig({
  plugins: [pluginReact()],
  source: {
    entry: { index: './src/main.tsx' },
  },
  html: {
    template: './index.html',
  },
  server: {
    port: 3000,
  },
  output: {
    assetPrefix: './',
    overrideBrowserslist: ['chrome >= 111', 'edge >= 111', 'firefox >= 113', 'safari >= 16.4'],
    dataUriLimit: { font: 0 },
    distPath: { root: 'dist' },
    cleanDistPath: true,
    legalComments: 'none',
  },
  performance: {
    chunkSplit: { strategy: 'split-by-experience' },
  },
});
