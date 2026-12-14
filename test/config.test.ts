import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';
import { config, formatConfig, type ConfigType } from '../dist/index.js';
import { typeAwareRules } from '../dist/rules.js';
import { FIXTURES } from './helpers.ts';

const TYPES = ['typescript', 'react', 'nextjs'] satisfies ConfigType[];

type RuleInfo = { scope: string; value: string; type_aware: boolean };

/** Every rule this Oxlint version knows, keyed the way a config names it (`eslint/` dropped, `jsx_a11y` dashed). */
const knownRules = (): Map<string, RuleInfo> => {
  const rules = JSON.parse(
    execFileSync(join(FIXTURES, '..', '..', 'node_modules', '.bin', 'oxlint'), ['--rules', '--format=json'], {
      encoding: 'utf8',
    }),
  ) as RuleInfo[];

  return new Map(
    rules.map((rule) => [
      rule.scope === 'eslint' ? rule.value : `${rule.scope.replace('jsx_a11y', 'jsx-a11y')}/${rule.value}`,
      rule,
    ]),
  );
};

describe('config()', () => {
  for (const type of TYPES) {
    it(`returns a config with rules for "${type}"`, () => {
      const result = config(type);

      assert.ok(Object.keys(result.rules ?? {}).length > 0, 'expected rules');
      assert.equal(result.options?.typeAware, true, 'expected type-aware linting');
    });
  }

  it('throws on an unknown type', () => {
    assert.throws(() => config('svelte' as ConfigType), /Unknown config type: svelte/);
  });

  it('builds a new object on every call, so a consumer mutating one does not affect the next', () => {
    const first = config('react');

    first.rules = {};

    assert.notDeepEqual(config('react').rules, {});
  });
});

describe('rule ids', () => {
  const known = knownRules();

  for (const type of TYPES) {
    it(`only names rules this Oxlint version has in "${type}"`, () => {
      const unknown = Object.keys(config(type).rules ?? {}).filter((rule) => !known.has(rule));

      assert.deepEqual(unknown, []);
    });
  }

  /**
   * The override that switches type-aware rules off for JavaScript lists them by hand. This catches a rule
   * becoming type-aware in a new Oxlint release, or a type-aware rule being added without being listed.
   */
  it('lists exactly the type-aware rules that are switched on', () => {
    const enabledTypeAware = Object.keys(config('nextjs').rules ?? {})
      .filter((rule) => known.get(rule)?.type_aware)
      .sort();

    assert.deepEqual([...typeAwareRules].sort(), enabledTypeAware);
  });
});

describe('formatConfig()', () => {
  it('matches @smartive/prettier-config', () => {
    assert.deepEqual(formatConfig(), { singleQuote: true, printWidth: 125, sortPackageJson: false });
  });
});

describe('fixture config files', () => {
  it('load the built package, as a consuming project would', () => {
    for (const type of TYPES) {
      assert.match(readFileSync(join(FIXTURES, `oxlint.${type}.config.mjs`), 'utf8'), new RegExp(`config\\('${type}'\\)`));
    }
  });
});
