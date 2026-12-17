import { defineConfig } from "oxfmt";
import ultracite from "ultracite/oxfmt";

export default defineConfig({
  ...ultracite,
  // Generated CV files and untouched design-canvas exports must retain their original bytes.
  ignorePatterns: ["public/cv.md", "public/cv.json", "public/cv/**"],
});
