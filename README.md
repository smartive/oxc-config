# @smartive/oxc-config

This package provides smartive's default [Oxlint](https://oxc.rs/docs/guide/usage/linter) and
[Oxfmt](https://oxc.rs/docs/guide/usage/formatter) configuration. It is the Oxc counterpart of
[`@smartive/eslint-config`](https://github.com/smartive/eslint-config) and
[`@smartive/prettier-config`](https://github.com/smartive/prettier-config): the same rules, the same
formatting, a lot faster.

## Installation

```sh
$ npm install oxlint oxlint-tsgolint oxfmt @smartive/oxc-config -D
```

`oxlint-tsgolint` runs the type-aware rules (`no-floating-promises`, `no-unsafe-*` and friends), the
counterpart of typescript-eslint's type-checked presets.

## Usage

The linter offers the same three rule sets as `@smartive/eslint-config`: one for plain TypeScript
applications, one for React applications and one for Next.js applications.

### Oxlint (`oxlint.config.ts`)

```typescript
import { config } from '@smartive/oxc-config';

// For plain TS applications ..
export default config('typescript');

// .. or React applications
export default config('react');

// .. or Next.js applications
export default config('nextjs');
```

To change rules on top of it, extend it:

```typescript
import { defineConfig } from 'oxlint';
import { config } from '@smartive/oxc-config';

const smartive = config('nextjs');

export default defineConfig({
  extends: [smartive],
  // `ignorePatterns` are not inherited through `extends`, so carry over the Next.js ones
  ignorePatterns: [...(smartive.ignorePatterns ?? []), 'generated/**'],
  rules: {
    'no-console': 'off',
  },
});
```

TypeScript config files need Node.js 22.18 or newer, which strips types natively. On older versions, name
the files `oxlint.config.mjs` and `oxfmt.config.mjs` instead and pass them with `-c`: Oxlint and Oxfmt only
find `.ts`, `.mts` and JSON config files on their own.

### Oxfmt (`oxfmt.config.ts`)

```typescript
import { formatConfig } from '@smartive/oxc-config';

export default formatConfig();
```

### NPM scripts

```json
"scripts": {
  "lint": "oxlint",
  "lint:fix": "oxlint --fix",
  "format": "oxfmt",
  "format:check": "oxfmt --check"
}
```

Unlike `@smartive/eslint-config`, formatting is not part of the lint run: `eslint-plugin-prettier` reported
formatting problems as `prettier/prettier` lint errors, while here `oxfmt --check` does that job. Run both in
CI.

### Editor

Install the [Oxc extension](https://marketplace.visualstudio.com/items?itemName=oxc.oxc-vscode) for VS
Code (also on Open VSX). It does not bundle the tools but runs the project's own `oxlint` and `oxfmt`, so it
uses the same config files as the command line.

## What is included

| From `@smartive/eslint-config`                                      | Here                                                                                               | Rule set |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------- |
| `@eslint/js` recommended                                            | the same rules, Oxlint's `eslint` plugin                                                           | all      |
| `typescript-eslint` `recommendedTypeChecked`/`stylisticTypeChecked` | Oxlint's `typescript` plugin, type-aware via `oxlint-tsgolint`                                     | all      |
| `eslint-plugin-import-x` `errors`/`warnings`                        | Oxlint's `import` plugin                                                                           | all      |
| smartive's `defaultRules` and `typescriptRules`                     | the same rules and options                                                                         | all      |
| `eslint-plugin-prettier` + `@smartive/prettier-config`              | `formatConfig()` for Oxfmt                                                                         | –        |
| ESLint React `recommended-type-checked`                             | Oxlint's `react` plugin (see [React rules](#react-rules))                                          | `react`  |
| `eslint-plugin-jsx-a11y-x` recommended + `a11yRules`                | Oxlint's `jsx-a11y` plugin, the same rules switched on                                             | `react`  |
| the three `@stylistic` JSX rules                                    | `react/jsx-curly-brace-presence`, `react/self-closing-comp`, `react/jsx-pascal-case`, same options | `react`  |
| `@smartive-eslint/forbid-component-props`                           | Oxlint's built-in `react/forbid-component-props`, same options                                     | `react`  |
| `@next/eslint-plugin-next` `core-web-vitals`                        | Oxlint's `nextjs` plugin, same severities                                                          | `nextjs` |
| `jsx-a11y/alt-text` also checking `<Image>`                         | the same option                                                                                    | `nextjs` |
| ignores `.next/`, `out/`, `build/`, `next-env.d.ts`                 | the same ignores                                                                                   | `nextjs` |

The rule sets switch on exactly the rules listed in [`src/rules.ts`](src/rules.ts). Oxlint's own default,
the whole `correctness` category, is switched off, so a new Oxlint release does not quietly add rules.

Type-aware rules are switched off for `.js`, `.mjs`, `.cjs` and `.jsx` files, as typescript-eslint's
`disableTypeChecked` did.

The test suite lints the fixtures of `@smartive/eslint-config` and expects the same problems on the same
lines. The exceptions are the gaps listed below.

### Rule ids

Oxlint names rules after the plugin they come from: `typescript/no-explicit-any`, `import/no-duplicates`,
`jsx-a11y/alt-text`, `react/rules-of-hooks`, `nextjs/no-img-element`, and core rules without a prefix
(`no-console`). Use these names in your config.

Oxlint respects `eslint-disable` comments and matches them on the rule's name, ignoring the plugin prefix,
so existing suppressions such as `// eslint-disable-next-line @typescript-eslint/no-explicit-any` or
`jsx-a11y-x/alt-text` keep working. Suppressions of ESLint React rules that are named differently in
Oxlint (see below) need rewriting.

### React rules

Oxlint's `react` plugin implements `eslint-plugin-react` and `eslint-plugin-react-hooks`, not ESLint
React, so most rule names differ. The counterparts:

| ESLint React                                                                                                     | Oxlint                                                                              |
| ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `rules-of-hooks`, `exhaustive-deps`, the React Compiler rules and the other rules Oxlint has under the same name | the same names                                                                      |
| `no-missing-key`, `jsx-no-key-after-spread`                                                                      | `react/jsx-key` with `checkKeyMustBeforeSpread`                                     |
| `no-nested-component-definitions`                                                                                | `react/no-unstable-nested-components`                                               |
| `jsx-no-children-prop`, `jsx-no-namespace`                                                                       | `react/no-children-prop`, `react/no-namespace`                                      |
| `no-children-count`, `-for-each`, `-map`, `-only`, `-to-array`                                                   | `react/no-react-children`                                                           |
| `no-component-will-*`, `no-unsafe-component-will-*`                                                              | `react/no-unsafe` with `checkAliases`                                               |
| `no-set-state-in-component-did-mount` / `-did-update` / `-will-update`                                           | `react/no-did-mount-set-state` and friends                                          |
| `dom-no-dangerously-set-innerhtml` (`-with-children`)                                                            | `react/no-danger`, `react/no-danger-with-children`                                  |
| `dom-no-void-elements-with-children`                                                                             | `react/void-dom-elements-no-children`                                               |
| `dom-no-find-dom-node`, `dom-no-render-return-value`, `dom-no-script-url`                                        | `react/no-find-dom-node`, `react/no-render-return-value`, `react/jsx-no-script-url` |
| `dom-no-flush-sync`, `dom-no-render`, `dom-no-hydrate`, `dom-no-use-form-state`                                  | `no-restricted-imports` on those `react-dom` exports                                |

## Differences to `@smartive/eslint-config`

### Not covered

Oxlint has no counterpart for these rules:

| Rule                                                                                         | Replacement                                                                                                                                                               |
| -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `import-x/no-unresolved`                                                                     | `tsc`, or Oxlint's `options.typeCheck` (`--type-check`), which reports `TS2307`; the type-aware rules also flag every use of an unresolved import as an error-typed value |
| `newline-before-return`                                                                      | none                                                                                                                                                                      |
| `no-octal`                                                                                   | a syntax error in ES modules and TypeScript anyway                                                                                                                        |
| `no-extra-semi`                                                                              | Oxfmt removes extra semicolons                                                                                                                                            |
| `@eslint-react/no-leaked-conditional-rendering`                                              | none                                                                                                                                                                      |
| `@eslint-react/web-api-no-leaked-*` (timeouts, intervals, listeners, …)                      | none                                                                                                                                                                      |
| `@eslint-react/naming-convention-*`                                                          | none                                                                                                                                                                      |
| `@eslint-react/no-forward-ref`, `no-context-provider`, `no-use-context`, `no-create-ref`     | none                                                                                                                                                                      |
| `@eslint-react/no-access-state-in-setstate`, `no-unused-class-component-members`             | none                                                                                                                                                                      |
| `@eslint-react/no-nested-lazy-component-declarations`, `rsc-function-definition`             | none                                                                                                                                                                      |
| `@eslint-react/no-unnecessary-use-prefix`, `jsx-no-leaked-dollar`, `jsx-no-leaked-semicolon` | none                                                                                                                                                                      |
| `@eslint-react/use-state`                                                                    | none: `react/hook-use-state` also reports `const [value] = useState()`                                                                                                    |
| `@eslint-react/dom-no-unsafe-iframe-sandbox`                                                 | none: `react/iframe-missing-sandbox` also reports every `<iframe>` without `sandbox`                                                                                      |
| `@next/next/no-location-assign-relative-destination`                                         | none                                                                                                                                                                      |

### Behaves differently

- **`nextjs/no-html-link-for-pages` reports every internal `<a href="/…">`**, not only links to files in a
  `pages/` directory. In an App Router project the ESLint rule found nothing; Oxlint's asks for
  `next/link` there too.
- **Some reports land on another line of the same construct.** A missing `key` is reported on the
  `.map()` call rather than the element, a missing effect dependency on the effect callback rather than
  the dependency array.
- **Two React checks changed severity**, because one Oxlint rule covers what two ESLint React rules did:
  - `children` passed both as a prop and as JSX children is a `warn`, not an `error`: `react/no-children-prop`
    replaces `jsx-no-children-prop` (`warn`) and `jsx-no-children-prop-with-children` (`error`).
  - `UNSAFE_componentWillMount` and the other `UNSAFE_` lifecycle methods are an `error`, not a `warn`:
    `react/no-unsafe` replaces `no-unsafe-component-will-*` (`warn`) and `no-component-will-*` (`error`).
- **`endOfLine` is `lf`**, not `auto`: Oxfmt does not support `auto`.

## Development

```sh
$ npm run check-types  # build, then type-check sources and tests
$ npm run lint         # lint this repository with its own `typescript` rule set
$ npm run format:check # formatting, with its own Oxfmt config
$ npm test             # build, type-check, then run the tests
```

The tests in `test/` run the Oxlint CLI with each rule set over the fixtures in `test/fixtures/`, through the
`oxlint.<type>.config.mjs` files there, and assert that a given fixture line is flagged. They also check
that every rule id exists in the installed Oxlint, that the list of type-aware rules switched off for
JavaScript is complete, and that Oxfmt with `formatConfig()` formats like Prettier with
`@smartive/prettier-config`.

> `npm test` runs the TypeScript test files directly through Node's type stripping, which needs Node
> 22.18 or newer.

The test files run one after another (`--test-concurrency=1`): some tests create scratch files in
`test/fixtures/`, which a test process linting that directory in parallel would pick up or lose halfway.
