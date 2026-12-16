import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

/**
 * Builds the Figma Make prototype as a static page served by the portfolio at
 * /prototypes/order-tracking/, where the case study loads it in a phone frame.
 * The Make-specific Vite plugins were dropped: none of them matter outside Make.
 */
export default defineConfig({
  base: "/prototypes/order-tracking/",
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  build: {
    outDir: path.resolve(__dirname, "../../public/prototypes/order-tracking"),
    emptyOutDir: true,
  },
});
