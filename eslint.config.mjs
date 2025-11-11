import globals from "globals";
import { defineConfig, globalIgnores } from "eslint/config";

import stylistic from "@stylistic/eslint-plugin";

export default defineConfig([
  { files: ["**/*.{js,mjs,cjs}"], 
    languageOptions: { globals: globals.node },
    plugins:{
      "@stylistic":stylistic
    },
    rules:{
      semi:"error",
      "no-var":"error",
      "@stylistic/quotes":["error","double"],
      "no-console":"warn",
      "no-alert":"error"
    }
  },

  globalIgnores(["eslint.config.js"]),

]);
