import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import pluginVue from 'eslint-plugin-vue'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  // Ignore patterns
  {
    ignores: [
      'node_modules/**',
      'dist/**',
      '.output/**',
      'coverage/**',
      '**/.wxt/**',
      '**/.idea/**',
      // Do not lint tool/config files (handled by runtime, not app code)
      'eslint.config.*',
      'prettier.config.*',
      'vitest.config.*',
      'vite.config.*',
      'wxt.config.*',
      // lockfiles / manifests
      'pnpm-lock.yaml',
    ],
  },

  // Base JS recommended rules
  js.configs.recommended,

  // TypeScript recommended rules
  ...tseslint.configs.recommended,

  // Vue 3 recommended (flat config, essential rules)
  ...pluginVue.configs['flat/essential'],

  // Common language options (JS/TS/Vue)
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,vue}'],
    languageOptions: {
      parserOptions: {
        sourceType: 'module',
        ecmaVersion: 2020,
      },
      globals: {
        ...globals.browser,
        ...globals.webextensions,
      },
    },
  },

  // Use TypeScript parser for TS files
  {
    files: ['**/*.{ts,cts,mts}'],
    languageOptions: { parser: tseslint.parser },
  },

  // For .vue SFCs, use TS parser inside <script lang="ts">
  {
    files: ['**/*.vue'],
    languageOptions: {
      parserOptions: { parser: tseslint.parser },
    },
  },
])
