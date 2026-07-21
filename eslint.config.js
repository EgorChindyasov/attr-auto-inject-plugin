import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-plugin-prettier';
import eslintConfigPrettier from 'eslint-config-prettier';
import importPlugin from 'eslint-plugin-import';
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
    settings: {
      'import/resolver': {
        node: {
          extensions: ['.ts', '.js'],
        },
      },
    },
    plugins: {
      prettier: prettier,
      import: importPlugin,
    },
    rules: {
      "no-console": "warn",
      "semi": ["error", "always"],
      "eol-last": ["error", "always"],
      "comma-dangle": ["error", "always-multiline"],
      "indent": ["error", 2],
      "prettier/prettier": ["error", prettierConfig],
      
      "import/order": [
        "error",
        {
          "groups": [
            "builtin",
            "external",
            "internal",
            "parent",
            "sibling",
            "index",
            "type"
          ],
          "newlines-between": "always",
          "alphabetize": {
            "order": "asc",
            "caseInsensitive": true
          }
        }
      ],
      "import/no-duplicates": "error",
      "import/named": "error",
    },
  },
  eslintConfigPrettier,
  {
    ignores: ['dist', 'coverage', 'node_modules'],
  }
);
