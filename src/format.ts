import type { OxfmtConfig } from 'oxfmt';

/**
 * Counterpart of `@smartive/prettier-config`: Prettier's defaults with single quotes and a print width of 125.
 *
 * Oxfmt deviates from Prettier in two defaults, both reset here:
 *
 * - its `printWidth` is 100, not 80 — irrelevant, as it is set anyway
 * - it sorts `package.json` keys, which Prettier never does
 *
 * `endOfLine` stays at its `lf` default: Oxfmt does not support the `auto` that `@smartive/eslint-config`
 * passed to `prettier/prettier`.
 */
export const oxfmtConfig = (): OxfmtConfig => ({
  singleQuote: true,
  printWidth: 125,
  sortPackageJson: false,
});
