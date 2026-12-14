import { defineConfig } from 'oxlint';
import { config } from './dist/index.js';

export default defineConfig({
  extends: [config('typescript')],
  // deliberately broken, linted only by the tests, with the rule set under test
  ignorePatterns: ['dist/**', 'test/fixtures/**'],
  overrides: [
    {
      files: ['test/**/*.ts'],
      rules: {
        // `describe()` and `it()` return promises that `node:test` tracks itself
        'typescript/no-floating-promises': [
          'error',
          { allowForKnownSafeCalls: [{ from: 'package', package: 'node:test', name: ['describe', 'it'] }] },
        ],
      },
    },
  ],
});
