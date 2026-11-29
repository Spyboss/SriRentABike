import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from "vite-tsconfig-paths";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  build: {
    sourcemap: 'hidden',
  },
  resolve: {
    alias: {
      "embla-carousel-react": path.resolve(__dirname, "node_modules/embla-carousel-react/esm/embla-carousel-react.esm.js"),
      "embla-carousel-autoplay": path.resolve(__dirname, "node_modules/embla-carousel-autoplay/esm/embla-carousel-autoplay.esm.js"),
    },
  },
  plugins: [
    react({
      babel: {
        plugins: [
          'react-dev-locator',
        ],
      },
    }),
    tsconfigPaths()
  ],
})
