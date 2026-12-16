import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['dist/', 'coverage/', 'playwright-report/', 'test-results/'] },
  js.configs.recommended,
  {
    files: ['src/js/peekabar.js'],
    languageOptions: {
      sourceType: 'script',
      globals: {
        ...globals.browser,
        ...globals.jquery,
        ...globals.amd,
        ...globals.commonjs,
      },
    },
  },
  {
    files: ['docs/**/*.js'],
    languageOptions: {
      sourceType: 'script',
      globals: { ...globals.browser, ...globals.jquery },
    },
  },
  {
    files: [
      'src/js/*.test.js',
      'src/js/test-setup.js',
      'e2e/**/*.mjs',
      '*.config.mjs',
    ],
    languageOptions: {
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node, ...globals.jquery },
    },
  },
  {
    files: ['.prettierrc.js'],
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
  },
];
