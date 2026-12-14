import { defineConfig } from 'oxfmt';
import { formatConfig } from './dist/index.js';

export default defineConfig({
  ...formatConfig(),
  // deliberately unformatted in places, e.g. the stylistic JSX problems the tests expect to find
  ignorePatterns: ['dist/**', 'test/fixtures/**'],
});
