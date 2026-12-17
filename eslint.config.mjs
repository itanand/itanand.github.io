import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';
import astro from 'eslint-plugin-astro';

export default defineConfig(
  globalIgnores(['dist/', '.astro/', 'node_modules/']),
  tseslint.configs.recommended,
  astro.configs.recommended,
  { rules: { 'no-console': ['error', { allow: ['warn', 'error'] }] } },
);
