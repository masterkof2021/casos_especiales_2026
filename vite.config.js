import { defineConfig } from "vite"
import path from "path";

export default defineConfig({
  resolve: {
    alias: {
      "@src": `${path.resolve(__dirname, "./src/")}`,
      "@utils": `${path.resolve(__dirname, "./src/utils/")}`,
      "@components": `${path.resolve(__dirname, "./src/components/")}`,
      "@database": `${path.resolve(__dirname, "./src/database/")}`,
      "@persistence": `${path.resolve(__dirname, "./src/persistence/")}`,
      "@business": `${path.resolve(__dirname, "./src/business/")}`,
      "@presentation": `${path.resolve(__dirname, "./src/presentation/")}`,
    },
  },
})
