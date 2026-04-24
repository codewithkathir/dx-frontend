import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';
import tailwindcss from '@tailwindcss/vite';

// ESM-safe __dirname replacement
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ mode }) => {
  const envDir = path.resolve(__dirname, 'env');
  const env = loadEnv(mode, envDir, 'VITE_');

  return {
    plugins: [react(), tailwindcss()],

    resolve: {
      alias: {
        '@apps': path.resolve(__dirname, 'apps'),
        '@src': path.resolve(__dirname, 'src'),
        '@shared': path.resolve(__dirname, 'apps/shared'),
      },
    },

    define: {
      'import.meta.env': {
        ...env,
      },
    },

    build: {
      sourcemap: mode !== 'prod',
      minify: mode === 'prod',
    },
  };
});
