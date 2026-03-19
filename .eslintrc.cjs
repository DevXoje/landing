module.exports = {
  root: true,
  env: {
    browser: true,
    es2022: true,
    node: true,
  },
  extends: [
    "airbnb-base",
    "plugin:import/recommended",
    "plugin:vue/vue3-recommended",
    "plugin:astro/recommended",
    "plugin:prettier/recommended",
  ],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },
  settings: {
    "import/resolver": {
      node: {
        extensions: [".js", ".cjs", ".mjs", ".ts", ".vue", ".astro"],
      },
      vite: {
        extensions: [".js", ".cjs", ".mjs", ".ts", ".vue", ".astro"],
      },
    },
  },
  rules: {
    "prettier/prettier": "error",
    "import/no-unresolved": [
      "error",
      {
        ignore: ["^astro:", "^virtual:", "^~astro/"],
      },
    ],
  },
  overrides: [
    {
      files: ["*.astro"],
      parser: "astro-eslint-parser",
      parserOptions: {
        parser: "@typescript-eslint/parser",
        extraFileExtensions: [".astro"],
      },
      extends: ["plugin:astro/recommended"],
    },
  ],
};
