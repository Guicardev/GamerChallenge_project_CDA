import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Accessible depuis le réseau local
    watch: {
      usePolling: true, // Pour Docker/WSL2/systèmes de fichiers réseau
    },
  },
});

