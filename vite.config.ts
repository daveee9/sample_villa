import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Port 3000 is fixed (see CLAUDE.md); fail instead of picking another one.
export default defineConfig({
  plugins: [react()],
  server: { host: "127.0.0.1", port: 3000, strictPort: true },
});
