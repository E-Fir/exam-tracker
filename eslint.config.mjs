import fs from "node:fs";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";
import pluginVue from "eslint-plugin-vue";
import vueParser from "vue-eslint-parser";
import customRules from "./eslint-custom-rules.mjs";

const isUnderscoreVar = (message) => {
  if (
    message.ruleId === "no-unused-vars" ||
    message.ruleId === "@typescript-eslint/no-unused-vars"
  ) {
    const varName = message.message.match(/'([^']+)'/);
    if (varName && varName[1] && varName[1].startsWith("_")) {
      return true;
    }
  }
  return false;
};

const isAbstractMethod = (filename, message) => {
  if (
    message.ruleId === "no-unused-vars" ||
    message.ruleId === "@typescript-eslint/no-unused-vars"
  ) {
    const fileContent = fs.readFileSync(filename, "utf8");
    const lines = fileContent.split("\n");
    const lineText = lines[message.line - 1];

    if (lineText && lineText.includes("abstract ")) {
      return true;
    }
  }
  return false;
};

const commonRules = {
  "max-lines": ["error", { max: 450, skipBlankLines: true, skipComments: true }],
  complexity: ["error", { max: 10 }],
  "max-depth": ["error", 5],
  "max-statements": ["error", 50],
  "max-params": ["error", 5],
  "require-await": "error",
  "no-unused-vars": [
    "error",
    {
      argsIgnorePattern: "^_",
      varsIgnorePattern: "^_",
      caughtErrorsIgnorePattern: "^_",
      destructuredArrayIgnorePattern: "^_",
      ignoreRestSiblings: true,
    },
  ],
  "no-irregular-whitespace": "error",
  "no-control-regex": "error",
  "id-length": ["error", { min: 1, max: 48 }],
  "custom/no-type-assertion": "warn",
};

const tsOnlyRules = {
  "@typescript-eslint/no-explicit-any": "error",
  "@typescript-eslint/consistent-type-definitions": ["error", "interface"],
  "no-restricted-syntax": [
    "error",
    {
      "selector": "MethodDefinition[kind='constructor'] TSTypeLiteral",
      "message": "Do not use anonymous types in constructor parameters",
    },
    {
      "selector": "ArrowFunctionExpression TSTypeLiteral",
      "message": "Do not use anonymous types in arrow function parameters",
    },
    {
      "selector": "FunctionDeclaration TSTypeLiteral",
      "message": "Do not use anonymous types in function parameters",
    },
  ],
};

export default [
  {
    name: "app/files-to-ignore",
    ignores: ["**/dist/**", "**/node_modules/**", "**/.tmp/**"],
  },

  js.configs.recommended,

  ...pluginVue.configs["flat/recommended"],

  {
    name: "app/vue-files",
    files: ["**/*.vue"],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser,
        ecmaVersion: "latest",
        sourceType: "module",
      },
      globals: {
        ...globals.browser,
      },
    },
    plugins: {
      "@typescript-eslint": tseslint.plugin,
      custom: customRules,
    },
    rules: {
      ...commonRules,
      ...tsOnlyRules,
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          args: "all",
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
          destructuredArrayIgnorePattern: "^_",
          ignoreRestSiblings: true,
        },
      ],
      "no-undef": "off",
      "vue/multi-word-component-names": "off",
      "vue/no-unused-properties": ["error", {
        "groups": ["props", "data", "computed", "methods", "setup"],
        "ignorePublicMembers": true,
      }],
      "vue/no-unused-components": "error",
      "vue/no-unused-vars": "error",
    },
  },

  {
    name: "app/ts-files",
    files: ["**/*.ts"],
    languageOptions: {
      globals: {
        ...globals.browser,
      },
      parser: tseslint.parser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
      },
    },
    plugins: {
      "@typescript-eslint": tseslint.plugin,
      custom: customRules,
    },
    processor: {
      preprocess: (text, filename) => {
        return [{ text, filename }];
      },
      postprocess: (messages, filename) => {
        return messages[0]
          .filter((message) => {
            if (isUnderscoreVar(message)) return false;
            if (isAbstractMethod(filename, message)) return false;
            return true;
          });
      },
    },
    rules: {
      ...commonRules,
      ...tsOnlyRules,
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          args: "all",
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
          destructuredArrayIgnorePattern: "^_",
          ignoreRestSiblings: true,
        },
      ],
      "no-undef": "off",
    },
  },
];
