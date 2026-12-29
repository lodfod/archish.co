import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { previews } from './previews'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), previews()],
  build: {
    commonjsOptions: { transformMixedEsModules: true }
  }
})
