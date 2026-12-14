import type { OxlintConfig } from 'oxlint';
import {
  a11yRules,
  defaultRules,
  eslintRecommendedRules,
  importRules,
  nextPresetRules,
  nextRules,
  reactPresetRules,
  reactRules,
  typescriptPresetRules,
  typeAwareRules,
  typescriptRules,
} from './rules.js';

/**
 * The plain TypeScript rule set.
 *
 * `plugins` replaces Oxlint's default set rather than adding to it, and `categories` switches off the
 * `correctness` category Oxlint enables by default: the rule set is exactly the rules listed in
 * `rules.ts`, as in `@smartive/eslint-config`, not those plus whatever a new Oxlint release adds to a
 * category.
 *
 * `typeAware` runs the type-aware rules through `oxlint-tsgolint`, the counterpart of typescript-eslint's
 * `projectService`. Plain JavaScript gets them switched off, as `disableTypeChecked` did.
 */
export const oxlintConfigTypescript = (): OxlintConfig => ({
  plugins: ['eslint', 'typescript', 'import'],
  categories: { correctness: 'off' },
  env: { builtin: true, browser: true, node: true },
  options: { typeAware: true },
  rules: {
    ...eslintRecommendedRules,
    ...typescriptPresetRules,
    ...importRules,
    ...defaultRules,
    ...typescriptRules,
  },
  overrides: [
    {
      files: ['**/*.js', '**/*.mjs', '**/*.cjs', '**/*.jsx'],
      rules: Object.fromEntries(typeAwareRules.map((rule) => [rule, 'off'])),
    },
  ],
});

export const oxlintConfigReact = (): OxlintConfig => {
  const base = oxlintConfigTypescript();

  return {
    ...base,
    plugins: [...(base.plugins ?? []), 'react', 'jsx-a11y'],
    rules: { ...base.rules, ...reactPresetRules, ...a11yRules, ...reactRules },
  };
};

/** The `react` rule set plus what only makes sense in a Next.js project. */
export const oxlintConfigNext = (): OxlintConfig => {
  const react = oxlintConfigReact();

  return {
    ...react,
    plugins: [...(react.plugins ?? []), 'nextjs'],
    ignorePatterns: ['.next/**', 'out/**', 'build/**', 'next-env.d.ts'],
    rules: { ...react.rules, ...nextPresetRules, ...nextRules },
  };
};
