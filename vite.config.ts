import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import babel from "vite-plugin-babel";

export default defineConfig({
  plugins: [
    tailwindcss(),
    reactRouter(),
    babel({
      include: /\.[jt]sx?$/,
      babelConfig: {
        presets: ["@babel/preset-typescript"],
        plugins: [
          ["babel-plugin-react-compiler", {}],
        ],
      },
    }),
    tsconfigPaths()
  ],
  // recharts is only reached through a lazy `*.client` import (the
  // overview's chart), so the dev server would find it late, re-bundle and
  // break that first import. Bundle it up front.
  optimizeDeps: {
    include: ["recharts"],
  },
});
