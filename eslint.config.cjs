const js = require("@eslint/js");
const astro = require("eslint-plugin-astro");
const vue = require("eslint-plugin-vue");
const importPlugin = require("eslint-plugin-import");
const tseslint = require("typescript-eslint");
const prettierPlugin = require("eslint-plugin-prettier");
const vueParser = require("vue-eslint-parser");

module.exports = [
  {
    ignores: ["**/node_modules/**", "**/dist/**", "**/.astro/**", "**/.cache/**"],
  },
  js.configs.recommended,
  ...astro.configs["flat/recommended"],
  ...vue.configs["flat/recommended"],
  ...tseslint.configs.recommended.map((config) => ({
    ...config,
    files: ["**/*.{js,cjs,mjs,ts,tsx}"],
  })),
  {
    files: ["**/*.{js,cjs,mjs,ts}"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
      },
      globals: {
        window: "readonly",
        document: "readonly",
        process: "readonly",
        module: "readonly",
        require: "readonly",
      },
    },
    plugins: {
      import: importPlugin,
      prettier: prettierPlugin,
    },
    settings: {
      "import/resolver": {
        node: {
          extensions: [".js", ".cjs", ".mjs", ".ts"],
        },
      },
    },
    rules: {
      "prettier/prettier": "error",
      complexity: ["warn", 10],
      "max-depth": ["warn", 4],
      "max-lines": [
        "warn",
        {
          max: 400,
          skipBlankLines: true,
          skipComments: true,
        },
      ],
      "max-lines-per-function": [
        "warn",
        {
          max: 60,
          skipBlankLines: true,
          skipComments: true,
          IIFEs: true,
        },
      ],
      "max-params": ["warn", 4],
      "max-statements": ["warn", 20],
      "import/no-unresolved": [
        "error",
        {
          ignore: ["^astro:", "^virtual:", "^~astro/"],
        },
      ],
    },
  },
  {
    files: ["**/*.astro"],
    languageOptions: {
      parser: astro.parser,
      parserOptions: {
        parser: tseslint.parser,
        extraFileExtensions: [".astro"],
      },
    },
    rules: {
      "astro/no-set-html-directive": "error",
      "prettier/prettier": "off",
      "import/no-unresolved": "off",
    },
  },
  {
    files: ["**/*.vue"],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser,
        extraFileExtensions: [".vue"],
      },
      globals: {
        window: "readonly",
        document: "readonly",
      },
    },
    plugins: {
      import: importPlugin,
      vue,
    },
    settings: {
      "import/resolver": {
        node: {
          extensions: [".js", ".cjs", ".mjs", ".ts", ".vue"],
        },
      },
    },
    rules: {
      "prettier/prettier": "off",
      "import/no-unresolved": [
        "error",
        {
          ignore: ["^astro:", "^virtual:", "^~astro/"],
        },
      ],
    },
  },
  {
    files: ["**/*.vue"],
    rules: {
      "vue/multi-word-component-names": "off",
      "prettier/prettier": "off",
    },
  },
  {
    files: ["**/*.{js,cjs,mjs,ts,vue,astro}"],
    linterOptions: {
      reportUnusedDisableDirectives: true,
    },
  },
  {
    files: ["eslint.config.cjs", ".eslintrc.cjs"],
    rules: {
      "@typescript-eslint/no-require-imports": "off",
      "no-undef": "off",
    },
  },
  {
    files: ["**/*.mjs", "**/*.ts"],
    rules: {
      "import/no-unresolved": "off",
    },
  },
];
