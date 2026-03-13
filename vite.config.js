import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const certPath = path.resolve(__dirname, "cert.pem");
const hasCertFile = fs.existsSync(certPath);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    https: hasCertFile
      ? {
          key: fs.readFileSync(certPath),
          cert: fs.readFileSync(certPath),
        }
      : true,
  },
});
