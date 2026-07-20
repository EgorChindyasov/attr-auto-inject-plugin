import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-plugin-prettier';
import eslintConfigPrettier from 'eslint-config-prettier';
import { readFileSync } from 'fs';

const prettierConfig = JSON.parse(readFileSync('./.prettierrc', 'utf8'));

export default tseslint.config(
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['src/**/*.ts'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
    },
    plugins: {
      prettier: prettier,
    },
    rules: {
      "no-console": "warn",
      "semi": ["error", "always"],
      "eol-last": ["error", "always"],
      "comma-dangle": ["error", "always-multiline"],
      "indent": ["error", 2],
      "prettier/prettier": ["error", prettierConfig],
    },
  },
  eslintConfigPrettier,
  {
    ignores: ['dist', 'node_modules'],
  }
);
