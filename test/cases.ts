import assert from 'node:assert/strict';
import { it } from 'node:test';
import {
  describeProblems,
  fixedLines,
  lint,
  lintedPaths,
  problemsOnLine,
  type ConfigType,
  type Problem,
  type Severity,
} from './helpers.ts';

/*
 * The fixtures are the ones `@smartive/eslint-config` is tested against, and so are the cases: each pins a
 * *problem on a line*, so the two packages can be checked against each other. Where Oxlint anchors a report
 * on another line of the same construct than ESLint did, the line here is Oxlint's, and the comment says so.
 */

const expectProblemOn = (type: ConfigType, fixture: string, line: number, what: string): void => {
  it(what, async () => {
    const problems = await lint(type, fixture);

    assert.ok(
      problemsOnLine(problems, line).length > 0,
      `expected a problem on ${fixture}:${line}, got:\n${describeProblems(problems)}`,
    );
  });
};

/** Like `expectProblemOn`, but also pins how severe the problem is. */
const expectSeverityOn = (type: ConfigType, fixture: string, line: number, severity: Severity, what: string): void => {
  it(what, async () => {
    const problems = await lint(type, fixture);

    assert.ok(
      problemsOnLine(problems, line).some((problem) => problem.severity === severity),
      `expected a ${severity} on ${fixture}:${line}, got:\n${describeProblems(problems)}`,
    );
  });
};

const expectClean = (type: ConfigType, fixture: string, what: string): void => {
  it(what, async () => {
    const problems = await lint(type, fixture);

    assert.deepEqual(problems, [], `expected no problems in ${fixture}, got:\n${describeProblems(problems)}`);
  });
};

const forbiddenPropReports = (problems: Problem[], line: number): Problem[] =>
  problemsOnLine(problems, line).filter((problem) => problem.message.includes('is forbidden on Components'));

/** Behaviour every rule set must provide. */
export const runSharedCases = (type: ConfigType): void => {
  expectClean(type, 'clean.ts', 'reports nothing for a clean file');
  expectProblemOn(type, 'default-rules.ts', 2, 'flags console.log');
  expectProblemOn(type, 'default-rules.ts', 4, 'flags loose equality');
  expectProblemOn(type, 'typescript-rules.ts', 1, 'flags explicit any');
  expectSeverityOn(type, 'floating-promise.ts', 6, 'error', 'flags a floating promise (type-aware)');

  // `allowJs` puts the .js fixtures into the TypeScript program, so without the override switching the
  // type-aware rules off for JavaScript, untyped code would be reported as unsafe `any` everywhere
  expectClean(type, 'clean.mjs', 'reports nothing for a clean .mjs file');
  expectProblemOn(type, 'plain.js', 2, 'flags console.log in a .js file');
  expectProblemOn(type, 'plain.js', 4, 'flags loose equality in a .js file');
};

/**
 * Import checks. Oxlint has no `import/no-unresolved`; an unresolvable import is only caught by its
 * type-aware rules as a value of error type, which is what `unresolved-import.ts:3` pins.
 */
export const runImportCases = (type: ConfigType): void => {
  expectClean(type, 'clean-import.ts', 'resolves an extensionless relative import');
  expectClean(type, 'alias-import.ts', 'resolves a tsconfig `paths` alias');
  expectProblemOn(type, 'unresolved-import.ts', 3, 'flags the use of an unresolvable import');

  // `import/no-rename-default` and `import/no-named-as-default` stay off, as in `@smartive/eslint-config`
  expectClean(type, 'renamed-default.ts', 'does not flag a renamed default import');
  expectClean(type, 'named-as-default.ts', 'does not flag a default import named after a named export');
};

/** What only the `nextjs` rule set adds on top of `react`. */
export const runNextOnlyCases = (type: ConfigType): void => {
  // `core-web-vitals` raises `no-sync-scripts` and `no-html-link-for-pages` from warning to error
  expectSeverityOn(type, 'next-rules.tsx', 5, 'error', 'flags a synchronous script as an error');
  expectSeverityOn(type, 'next-rules.tsx', 8, 'error', 'flags an <a> to a page as an error');
  expectSeverityOn(type, 'next-rules.tsx', 11, 'error', 'flags an inline <Script> without an id');
  expectSeverityOn(type, 'next-rules.tsx', 15, 'error', 'flags an assignment to `module`');
  expectClean(type, 'pages/about.tsx', 'reports nothing for a clean page');

  expectSeverityOn(type, 'next-image.tsx', 6, 'error', 'flags an <Image> without an alt attribute');

  it('ignores Next.js build output and next-env.d.ts, but only `build/` at the root', async () => {
    const linted = await lintedPaths(type, [
      '.next/server/page.js',
      'out/index.js',
      'build/index.js',
      'next-env.d.ts',
      'src/build/index.ts',
    ]);

    assert.deepEqual(linted, ['src/build/index.ts']);
  });
};

/** The Next.js-only behaviour above must not leak into the plain `react` rule set. */
export const runReactOnlyCases = (type: ConfigType): void => {
  it('does not treat a component named <Image> as an image', async () => {
    const problems = await lint(type, 'next-image.tsx');

    assert.deepEqual(
      problemsOnLine(problems, 6).filter((problem) => problem.message.includes('alt')),
      [],
      `outside Next.js, <Image> is just a component, got:\n${describeProblems(problems)}`,
    );
  });

  it('does not ignore build/', async () => {
    assert.deepEqual(await lintedPaths(type, ['build/index.js']), ['build/index.js']);
  });
};

/** React/JSX behaviour shared by the `react` and `nextjs` rule sets. */
export const runReactCases = (type: ConfigType): void => {
  expectClean(type, 'clean-component.tsx', 'reports nothing for a clean component');
  expectClean(type, 'display-name.tsx', 'does not require prop types or a display name');
  // ESLint React reports on the <li> (line 9), Oxlint on the `.map()` call that returns it
  expectProblemOn(type, 'missing-key.tsx', 8, 'flags a list item without a key');
  expectProblemOn(type, 'rules-of-hooks.tsx', 7, 'flags a conditionally called hook');
  // ESLint React reports on the dependency array (line 8), Oxlint on the effect callback
  expectProblemOn(type, 'exhaustive-deps.tsx', 7, 'flags a missing effect dependency');

  it('flags forbidden component props as errors', async () => {
    const problems = await lint(type, 'forbidden-component-props.tsx');
    const onJsx = forbiddenPropReports(problems, 7);

    for (const prop of ['className', 'style']) {
      assert.ok(
        onJsx.some((problem) => problem.severity === 'error' && problem.message.includes(prop)),
        `expected an error about "${prop}" on line 7, got:\n${describeProblems(problems)}`,
      );
    }
  });

  it('does not flag forbidden props on intrinsic elements', async () => {
    const problems = await lint(type, 'component-props-edge-cases.tsx');

    assert.deepEqual(forbiddenPropReports(problems, 10), [], describeProblems(problems));
  });

  it('flags forbidden props on member-expression components', async () => {
    const problems = await lint(type, 'component-props-edge-cases.tsx');

    assert.ok(
      forbiddenPropReports(problems, 13).some((problem) => problem.message.includes('className')),
      `expected an error for <Group.Item className />, got:\n${describeProblems(problems)}`,
    );
  });

  it('ignores spread attributes', async () => {
    const problems = await lint(type, 'component-props-edge-cases.tsx');

    assert.deepEqual(forbiddenPropReports(problems, 16), [], describeProblems(problems));
  });

  runA11yCases(type);
  runStylisticJsxCases(type);
};

const runA11yCases = (type: ConfigType): void => {
  expectSeverityOn(type, 'a11y.tsx', 5, 'error', 'flags an <img> without an alt attribute');
  expectSeverityOn(type, 'a11y.tsx', 6, 'error', 'flags an unknown aria-* attribute');
  expectSeverityOn(type, 'a11y.tsx', 7, 'error', 'flags an invalid aria-* value');
  expectSeverityOn(type, 'a11y.tsx', 8, 'error', 'flags aria-* on an element that does not support it');
  expectSeverityOn(type, 'a11y.tsx', 9, 'error', 'flags a role missing its required aria-* attributes');
  expectSeverityOn(type, 'a11y.tsx', 10, 'error', 'flags an aria-* attribute the role does not support');
  expectSeverityOn(type, 'a11y.tsx', 11, 'error', 'flags a role that does not exist');
  expectSeverityOn(type, 'a11y.tsx', 12, 'error', 'flags a link without content');
  expectSeverityOn(type, 'a11y.tsx', 13, 'warning', 'flags aria-hidden on a focusable element');
  expectSeverityOn(type, 'a11y.tsx', 16, 'error', 'flags an <object> without alternative text');
  expectSeverityOn(type, 'a11y.tsx', 17, 'error', 'flags an invalid lang value');
  // `role="list"` is exempt, but only on lists
  expectSeverityOn(type, 'a11y.tsx', 18, 'error', 'flags a redundant role');

  it('does not judge the wording of alt text', async () => {
    const problems = await lint(type, 'img-alt-wording.tsx');

    assert.deepEqual(
      problemsOnLine(problems, 4).filter((problem) => problem.message.includes('alt')),
      [],
      describeProblems(problems),
    );
  });

  expectClean(type, 'a11y-off.tsx', 'does not report what the switched-off accessibility rules would flag');

  expectSeverityOn(type, 'anonymous-default-export.tsx', 4, 'warning', 'flags an anonymous default export');

  it('parses JSX in a plain .js file', async () => {
    const problems = await lint(type, 'jsx-in-js.js');

    assert.ok(
      problems.every((problem) => problem.severity !== 'error' || problem.line === 2) &&
        problemsOnLine(problems, 2).some((problem) => problem.message.includes('alt')),
      `expected the missing alt on jsx-in-js.js:2 and no parse error, got:\n${describeProblems(problems)}`,
    );
  });
};

/** The counterparts of the three `@stylistic` JSX rules, with every option `@smartive/eslint-config` sets. */
const runStylisticJsxCases = (type: ConfigType): void => {
  const expectMessageOn = (line: number, needle: string, what: string): void => {
    it(what, async () => {
      const problems = await lint(type, 'stylistic-jsx.tsx');

      assert.ok(
        problemsOnLine(problems, line).some((problem) => problem.message.includes(needle)),
        `expected a problem mentioning "${needle}" on stylistic-jsx.tsx:${line}, got:\n${describeProblems(problems)}`,
      );
    });
  };

  expectMessageOn(14, 'Curly braces are unnecessary', 'flags curly braces around a string prop');
  expectMessageOn(17, 'Curly braces are unnecessary', 'flags curly braces around a string child');
  expectMessageOn(20, 'Unnecessary closing tag', 'flags a childless component that is not self-closing');
  expectMessageOn(23, 'PascalCase', 'flags a component name that is not PascalCase');
  expectMessageOn(26, 'Unnecessary closing tag', 'flags a childless DOM element that is not self-closing');
  expectMessageOn(29, 'Curly braces are required', 'flags a JSX element prop value without braces');
  expectMessageOn(32, 'Curly braces are unnecessary', 'flags a plain template literal prop');
  expectMessageOn(35, 'PascalCase', 'flags an all-caps component name');

  it('fixes the stylistic JSX problems', async () => {
    const lines = await fixedLines(type, 'stylistic-jsx.tsx');
    const expected: Record<number, string> = {
      14: `export const CurlyProp = (): ReactNode => <Card label="hello" />;`,
      17: `export const CurlyChild = (): ReactNode => <Card>hello</Card>;`,
      20: `export const NotSelfClosing = (): ReactNode => <Card label="hello" />;`,
      26: `export const EmptyDiv = (): ReactNode => <div />;`,
      29: `export const BareElementProp = (): ReactNode => <Card icon={<Icon />} />;`,
      32: `export const CurlyTemplate = (): ReactNode => <Card label="hello" />;`,
    };

    for (const [line, source] of Object.entries(expected)) {
      assert.equal(lines[Number(line) - 1], source, `unexpected fix on stylistic-jsx.tsx:${line}`);
    }
  });

  expectClean(type, 'stylistic-jsx-clean.tsx', 'leaves necessary braces, element props and real children alone');
};
