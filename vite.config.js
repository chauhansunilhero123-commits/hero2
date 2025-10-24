// ...existing code...
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// ...existing code...
export default defineConfig({
  plugins: [react()],
  server: {
    // enable polling so Vite reliably detects file saves from your editor/OS
    watch: {
      usePolling: true,
      interval: 100, // ms
    },
    // Explicit HMR settings to ensure Vite client connects correctly
    hmr: {
      protocol: 'ws',
      // clientPort: 5173, // uncomment if you run the dev server on a custom port or behind a proxy
    },
  },
});
// ...existing code...