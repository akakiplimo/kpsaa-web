import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// If the site is served from a sub-path (e.g. https://example.org/alumni/),
// set `base: '/alumni/'` — the router and asset URLs follow it automatically.
export default defineConfig({
  plugins: [react()],
});
