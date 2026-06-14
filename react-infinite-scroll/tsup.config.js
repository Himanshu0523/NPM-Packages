const { defineConfig } = require("tsup");

module.exports = defineConfig({
  entry: ["src/index.js"],
  format: ["cjs", "esm"],
  clean: true,
  sourcemap: true,
  minify: true,
  external: ["react", "react-dom"],
  outExtension({ format }) {
    return {
      js: format === "cjs" ? ".cjs" : ".mjs",
    };
  },
});