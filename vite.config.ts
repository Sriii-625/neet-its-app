import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: {
      fs: 'fs'
    }
  },
  optimizeDeps: {
    include: ['lucide-react']
  },
  server: {
    host: true,      // or set to '0.0.0.0'
    port: 5173,
  }
});
