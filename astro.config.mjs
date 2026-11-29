import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://mdlcs.dev',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});
