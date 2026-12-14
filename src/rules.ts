import type { OxlintConfig } from 'oxlint';

export type Rules = NonNullable<OxlintConfig['rules']>;

/**
 * Counterpart of `@eslint/js`'s `recommended` preset. Only the rules that preset switches on and Oxlint
 * implements are listed; see the README for the few it does not.
 */
export const eslintRecommendedRules: Rules = {
  'for-direction': 'error',
  'no-async-promise-executor': 'error',
  'no-case-declarations': 'error',
  'no-compare-neg-zero': 'error',
  'no-cond-assign': 'error',
  'no-constant-binary-expression': 'error',
  'no-constant-condition': 'error',
  'no-control-regex': 'error',
  'no-debugger': 'error',
  'no-delete-var': 'error',
  'no-dupe-else-if': 'error',
  'no-duplicate-case': 'error',
  'no-empty': 'error',
  'no-empty-character-class': 'error',
  'no-empty-pattern': 'error',
  'no-empty-static-block': 'error',
  'no-ex-assign': 'error',
  'no-extra-boolean-cast': 'error',
  'no-fallthrough': 'error',
  'no-global-assign': 'error',
  'no-invalid-regexp': 'error',
  'no-irregular-whitespace': 'error',
  'no-loss-of-precision': 'error',
  'no-misleading-character-class': 'error',
  'no-nonoctal-decimal-escape': 'error',
  'no-prototype-builtins': 'error',
  'no-regex-spaces': 'error',
  'no-self-assign': 'error',
  'no-shadow-restricted-names': 'error',
  'no-sparse-arrays': 'error',
  'no-unassigned-vars': 'error',
  'no-unsafe-finally': 'error',
  'no-unsafe-optional-chaining': 'error',
  'no-unused-labels': 'error',
  'no-unused-private-class-members': 'error',
  'no-useless-assignment': 'error',
  'no-useless-backreference': 'error',
  'no-useless-catch': 'error',
  'no-useless-escape': 'error',
  'preserve-caught-error': 'error',
  'require-yield': 'error',
  'use-isnan': 'error',
  'valid-typeof': 'error',
};

/**
 * Counterpart of `typescript-eslint`'s `recommendedTypeChecked` and `stylisticTypeChecked` presets,
 * including the core rules its `eslint-recommended` block switches on for TypeScript files.
 *
 * The rules marked "type-aware" need `oxlint-tsgolint`; `options.typeAware` in the rule set turns them on.
 */
export const typescriptPresetRules: Rules = {
  // `eslint-recommended` (typescript-eslint)
  'no-var': 'error',
  'prefer-const': 'error',
  'prefer-rest-params': 'error',
  'prefer-spread': 'error',

  // `recommendedTypeChecked`
  'typescript/await-thenable': 'error', // type-aware
  'typescript/ban-ts-comment': 'error',
  'no-array-constructor': 'error',
  'typescript/no-array-delete': 'error', // type-aware
  'typescript/no-base-to-string': 'error', // type-aware
  'typescript/no-duplicate-enum-values': 'error',
  'typescript/no-duplicate-type-constituents': 'error', // type-aware
  'typescript/no-empty-object-type': 'error',
  'typescript/no-explicit-any': 'error',
  'typescript/no-extra-non-null-assertion': 'error',
  'typescript/no-floating-promises': 'error', // type-aware
  'typescript/no-for-in-array': 'error', // type-aware
  'typescript/no-implied-eval': 'error', // type-aware
  'typescript/no-misused-new': 'error',
  'typescript/no-misused-promises': 'error', // type-aware
  'typescript/no-namespace': 'error',
  'typescript/no-non-null-asserted-optional-chain': 'error',
  'typescript/no-redundant-type-constituents': 'error', // type-aware
  'typescript/no-require-imports': 'error',
  'typescript/no-this-alias': 'error',
  'typescript/no-unnecessary-type-assertion': 'error', // type-aware
  'typescript/no-unnecessary-type-constraint': 'error',
  'typescript/no-unsafe-argument': 'error', // type-aware
  'typescript/no-unsafe-assignment': 'error', // type-aware
  'typescript/no-unsafe-call': 'error', // type-aware
  'typescript/no-unsafe-declaration-merging': 'error',
  'typescript/no-unsafe-function-type': 'error',
  'typescript/no-unsafe-member-access': 'error', // type-aware
  'typescript/no-unsafe-return': 'error', // type-aware
  'typescript/no-unsafe-unary-minus': 'error', // type-aware
  'no-unused-expressions': 'error',
  'no-unused-vars': 'error',
  'typescript/no-wrapper-object-types': 'error',
  'typescript/only-throw-error': 'error', // type-aware
  'typescript/prefer-as-const': 'error',
  'typescript/prefer-namespace-keyword': 'error',
  'typescript/prefer-promise-reject-errors': 'error', // type-aware
  'typescript/require-await': 'error', // type-aware
  'typescript/restrict-plus-operands': 'error', // type-aware
  'typescript/restrict-template-expressions': 'error', // type-aware
  'typescript/triple-slash-reference': 'error',
  'typescript/unbound-method': 'error', // type-aware

  // `stylisticTypeChecked`
  'typescript/adjacent-overload-signatures': 'error',
  'typescript/array-type': 'error',
  'typescript/ban-tslint-comment': 'error',
  'typescript/class-literal-property-style': 'error',
  'typescript/consistent-generic-constructors': 'error',
  'typescript/consistent-indexed-object-style': 'error',
  'typescript/consistent-type-assertions': 'error',
  'typescript/dot-notation': 'error', // type-aware
  'typescript/no-confusing-non-null-assertion': 'error',
  'no-empty-function': 'error',
  'typescript/no-inferrable-types': 'error',
  'typescript/non-nullable-type-assertion-style': 'error', // type-aware
  'typescript/prefer-find': 'error', // type-aware
  'typescript/prefer-for-of': 'error',
  'typescript/prefer-function-type': 'error',
  'typescript/prefer-includes': 'error', // type-aware
  'typescript/prefer-nullish-coalescing': 'error', // type-aware
  'typescript/prefer-optional-chain': 'error', // type-aware
  'typescript/prefer-string-starts-ends-with': 'error', // type-aware
};

/** Counterpart of `eslint-plugin-import-x`'s `errors` and `warnings` presets, minus the two switched off there. */
export const importRules: Rules = {
  'import/namespace': 'error',
  'import/default': 'error',
  'import/export': 'error',
  'import/no-named-as-default-member': 'warn',
  'import/no-duplicates': 'warn',
};

/** smartive's own choices on top of the presets, same as `defaultRules` in `@smartive/eslint-config`. */
export const defaultRules: Rules = {
  'no-constant-binary-expression': 'error',
  'array-callback-return': 'error',
  'no-debugger': 'error',
  'no-alert': 'error',
  'no-console': ['error', { allow: ['debug', 'info', 'warn', 'error', 'trace', 'time', 'timeEnd'] }],
  'prefer-const': 'error',
  'no-else-return': 'error',
  curly: 'error',
  eqeqeq: 'error',
  'default-case-last': 'error',
};

/** Same as `typescriptRules` in `@smartive/eslint-config`; the rules switched off there are simply not listed. */
export const typescriptRules: Rules = {
  'typescript/no-var-requires': 'warn',
  'no-unused-vars': 'error',
  'typescript/no-floating-promises': 'error',
  'typescript/no-explicit-any': ['error', { fixToUnknown: true }],
};

/**
 * Counterpart of ESLint React's `recommended-type-checked` preset. Oxlint's `react` plugin implements the
 * rules of `eslint-plugin-react` and `eslint-plugin-react-hooks`, so most ids differ from ESLint React's; the
 * original id is noted where it does. The README lists what has no counterpart.
 */
export const reactPresetRules: Rules = {
  // hooks and React Compiler rules
  'react/rules-of-hooks': 'error',
  'react/exhaustive-deps': 'warn',
  'react/error-boundaries': 'error',
  'react/purity': 'warn',
  'react/set-state-in-effect': 'warn',
  'react/set-state-in-render': 'error',
  'react/static-components': 'error',
  'react/unsupported-syntax': 'error',
  'react/use-memo': 'error',

  // JSX
  // @eslint-react/no-missing-key, @eslint-react/jsx-no-key-after-spread
  'react/jsx-key': ['error', { checkFragmentShorthand: true, checkKeyMustBeforeSpread: true }],
  'react/jsx-no-comment-textnodes': 'warn',
  'react/no-children-prop': 'warn', // @eslint-react/jsx-no-children-prop
  'react/no-namespace': 'error', // @eslint-react/jsx-no-namespace
  'react/no-unstable-nested-components': 'error', // @eslint-react/no-nested-component-definitions
  'react/no-array-index-key': 'warn',
  'react/no-clone-element': 'warn',
  'react/no-react-children': 'warn', // @eslint-react/no-children-{count,for-each,map,only,to-array}

  // class components
  'react/no-direct-mutation-state': 'error',
  'react/no-unsafe': ['error', { checkAliases: true }], // @eslint-react/no-{unsafe-,}component-will-*
  'react/no-did-mount-set-state': 'warn', // @eslint-react/no-set-state-in-component-did-mount
  'react/no-did-update-set-state': 'warn', // @eslint-react/no-set-state-in-component-did-update
  'react/no-will-update-set-state': 'warn', // @eslint-react/no-set-state-in-component-will-update

  // DOM
  'react/no-find-dom-node': 'error', // @eslint-react/dom-no-find-dom-node
  'react/no-render-return-value': 'error', // @eslint-react/dom-no-render-return-value
  'react/jsx-no-script-url': 'warn', // @eslint-react/dom-no-script-url
  'react/no-danger': 'warn', // @eslint-react/dom-no-dangerously-set-innerhtml
  'react/no-danger-with-children': 'error', // @eslint-react/dom-no-dangerously-set-innerhtml-with-children
  'react/void-dom-elements-no-children': 'error', // @eslint-react/dom-no-void-elements-with-children
  // @eslint-react/dom-no-flush-sync, -no-render, -no-hydrate, -no-use-form-state
  'no-restricted-imports': [
    'error',
    {
      paths: [
        {
          name: 'react-dom',
          importNames: ['flushSync'],
          message: '`flushSync` forces a synchronous re-render and hurts performance.',
        },
        {
          name: 'react-dom',
          importNames: ['render', 'hydrate'],
          message: 'Removed in React 19: use `createRoot` or `hydrateRoot` from `react-dom/client`.',
        },
        {
          name: 'react-dom',
          importNames: ['useFormState'],
          message: 'Replaced by `useActionState` from `react` in React 19.',
        },
      ],
    },
  ],
};

/** Same as `reactRules` in `@smartive/eslint-config`. */
export const reactRules: Rules = {
  // replaces `@smartive-eslint/forbid-component-props`, with the same options
  'react/forbid-component-props': ['error', { forbid: ['style', 'className'] }],
  // the three `@stylistic` JSX rules
  'react/jsx-curly-brace-presence': ['error', { props: 'never', children: 'never', propElementValues: 'always' }],
  'react/self-closing-comp': ['error', { component: true, html: true }],
  'react/jsx-pascal-case': 'error',
  // an anonymous default component has no name in devtools, and Fast Refresh cannot preserve its state
  'import/no-anonymous-default-export': 'warn',
  'typescript/no-misused-promises': ['error', { checksVoidReturn: { attributes: false } }],
};

/**
 * Counterpart of `eslint-plugin-jsx-a11y-x`'s recommended preset combined with `a11yRules` from
 * `@smartive/eslint-config`. Oxlint has no preset to inherit from, so every rule switched on is listed; the
 * ones switched off there are simply left out.
 */
export const a11yRules: Rules = {
  'jsx-a11y/alt-text': 'error',
  'jsx-a11y/anchor-has-content': 'error',
  'jsx-a11y/aria-activedescendant-has-tabindex': 'error',
  'jsx-a11y/aria-props': 'error',
  'jsx-a11y/aria-proptypes': 'error',
  'jsx-a11y/aria-role': 'error',
  'jsx-a11y/aria-unsupported-elements': 'error',
  'jsx-a11y/autocomplete-valid': 'error',
  'jsx-a11y/heading-has-content': 'error',
  'jsx-a11y/html-has-lang': 'error',
  'jsx-a11y/interactive-supports-focus': 'error',
  'jsx-a11y/no-access-key': 'error',
  'jsx-a11y/no-interactive-element-to-noninteractive-role': 'error',
  'jsx-a11y/no-noninteractive-element-to-interactive-role': 'error',
  'jsx-a11y/role-has-required-aria-props': 'error',
  'jsx-a11y/role-supports-aria-props': 'error',
  'jsx-a11y/scope': 'error',
  'jsx-a11y/tabindex-no-positive': 'error',

  'jsx-a11y/no-aria-hidden-on-focusable': 'warn',
  'jsx-a11y/lang': 'error',

  'jsx-a11y/no-redundant-roles': ['error', { ul: ['list'], ol: ['list'] }],
};

/** Counterpart of `@next/eslint-plugin-next`'s `core-web-vitals` preset. */
export const nextPresetRules: Rules = {
  'nextjs/google-font-display': 'warn',
  'nextjs/google-font-preconnect': 'warn',
  'nextjs/next-script-for-ga': 'warn',
  'nextjs/no-async-client-component': 'warn',
  'nextjs/no-before-interactive-script-outside-document': 'warn',
  'nextjs/no-css-tags': 'warn',
  'nextjs/no-head-element': 'warn',
  'nextjs/no-html-link-for-pages': 'error',
  'nextjs/no-img-element': 'warn',
  'nextjs/no-page-custom-font': 'warn',
  'nextjs/no-styled-jsx-in-document': 'warn',
  'nextjs/no-sync-scripts': 'error',
  'nextjs/no-title-in-document-head': 'warn',
  'nextjs/no-typos': 'warn',
  'nextjs/no-unwanted-polyfillio': 'warn',
  'nextjs/inline-script-id': 'error',
  'nextjs/no-assign-module-variable': 'error',
  'nextjs/no-document-import-in-page': 'error',
  'nextjs/no-duplicate-head': 'error',
  'nextjs/no-head-import-in-document': 'error',
  'nextjs/no-script-component-in-head': 'error',
};

/** Same as `nextRules` in `@smartive/eslint-config`. */
export const nextRules: Rules = {
  // `next/image`'s <Image> renders an <img>, so it needs alt text the same way
  'jsx-a11y/alt-text': ['error', { img: ['Image'] }],
};

/**
 * Every type-aware rule switched on above. Plain JavaScript files get them switched off, the counterpart of
 * typescript-eslint's `disableTypeChecked`: with `allowJs` in a `tsconfig.json` they are part of the
 * TypeScript program, but untyped code reports as `any` everywhere. A test keeps this list in sync with what
 * Oxlint reports as type-aware.
 */
export const typeAwareRules = [
  'typescript/await-thenable',
  'typescript/dot-notation',
  'typescript/no-array-delete',
  'typescript/no-base-to-string',
  'typescript/no-duplicate-type-constituents',
  'typescript/no-floating-promises',
  'typescript/no-for-in-array',
  'typescript/no-implied-eval',
  'typescript/no-misused-promises',
  'typescript/no-redundant-type-constituents',
  'typescript/no-unnecessary-type-assertion',
  'typescript/no-unsafe-argument',
  'typescript/no-unsafe-assignment',
  'typescript/no-unsafe-call',
  'typescript/no-unsafe-member-access',
  'typescript/no-unsafe-return',
  'typescript/no-unsafe-unary-minus',
  'typescript/non-nullable-type-assertion-style',
  'typescript/only-throw-error',
  'typescript/prefer-find',
  'typescript/prefer-includes',
  'typescript/prefer-nullish-coalescing',
  'typescript/prefer-optional-chain',
  'typescript/prefer-promise-reject-errors',
  'typescript/prefer-string-starts-ends-with',
  'typescript/require-await',
  'typescript/restrict-plus-operands',
  'typescript/restrict-template-expressions',
  'typescript/unbound-method',
] as const;
