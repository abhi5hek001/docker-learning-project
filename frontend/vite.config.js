import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
	react(),
	tailwindcss(),
  ],
  server: {
    host: true,  // equivalent to host: "0.0.0.0"
    port: 5173,
  }
})
 

// Vite defaults to localhost inside the container → only accessible inside container
// host: true = 0.0.0.0 → listen on all container interfaces
// Without this, even -p 5173:5173 cannot make it reachable from host