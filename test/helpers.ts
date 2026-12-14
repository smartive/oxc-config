import { execFile } from 'node:child_process';
import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import type { ConfigType } from '../dist/index.js';

export type { ConfigType };

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

export const FIXTURES = join(ROOT, 'test', 'fixtures');

const OXLINT = join(ROOT, 'node_modules', '.bin', 'oxlint');

const run = promisify(execFile);

export type Severity = 'error' | 'warning';

export type Problem = { line: number; column: number; severity: Severity; rule: string; message: string };

type OxlintJson = {
  diagnostics: {
    message: string;
    code?: string;
    severity: Severity;
    filename: string;
    labels: { span: { line: number; column: number } }[];
  }[];
};

/**
 * Runs the Oxlint CLI, as a consuming project would, with the rule set's config file from the fixtures
 * (`oxlint.<type>.config.mjs`). It runs in the fixtures directory, so that `tsconfig.json` there is the one
 * that type-aware linting and import resolution see, and the ignore patterns are rooted there.
 */
const oxlint = async (type: ConfigType, args: string[]): Promise<string> => {
  try {
    const { stdout } = await run(OXLINT, ['-c', `oxlint.${type}.config.mjs`, ...args], {
      cwd: FIXTURES,
      maxBuffer: 16 * 1024 * 1024,
    });

    return stdout;
  } catch (error) {
    // Oxlint exits non-zero when it reports an error, which is exactly what most tests want
    const { stdout, stderr } = error as { stdout?: string; stderr?: string };

    if (!stdout) {
      throw new Error(`oxlint failed:\n${stderr ?? String(error)}`, { cause: error });
    }

    return stdout;
  }
};

const results = new Map<ConfigType, Promise<Map<string, Problem[]>>>();

/*
 * The test files must not run in parallel, which is why `npm test` passes `--test-concurrency=1`:
 * `fixedLines()` and `lintedPaths()` create scratch files in the fixtures directory, and another test
 * process linting that directory at the same time picks them up or loses them halfway. Oxlint then
 * fails on a file that has just been deleted, or a path check sees another process's `build/` vanish.
 */

/** Lints the whole fixture directory once per rule set; type-aware linting has a start-up cost per run. */
const lintAll = (type: ConfigType): Promise<Map<string, Problem[]>> => {
  let result = results.get(type);

  if (!result) {
    result = oxlint(type, ['-f', 'json', '.']).then((stdout) => {
      const byFile = new Map<string, Problem[]>();
      let output: OxlintJson;

      try {
        output = JSON.parse(stdout) as OxlintJson;
      } catch (error) {
        // Oxlint prints some errors, such as a file vanishing mid-run, in place of the JSON report
        throw new Error(`oxlint did not report JSON for "${type}":\n${stdout.slice(0, 2000)}`, { cause: error });
      }

      for (const diagnostic of output.diagnostics) {
        const span = diagnostic.labels[0]?.span;
        const problems = byFile.get(diagnostic.filename) ?? [];

        problems.push({
          line: span?.line ?? 0,
          column: span?.column ?? 0,
          severity: diagnostic.severity,
          rule: diagnostic.code ?? 'fatal',
          message: diagnostic.message,
        });
        byFile.set(diagnostic.filename, problems);
      }

      return byFile;
    });
    results.set(type, result);
  }

  return result;
};

/**
 * The problems Oxlint reports for a single fixture, a path relative to the fixtures.
 *
 * Assertions built on this mostly avoid looking at `rule`: the point of these tests is the behaviour, which
 * should survive Oxlint renaming or moving a rule.
 */
export const lint = async (type: ConfigType, fixture: string): Promise<Problem[]> =>
  (await lintAll(type)).get(fixture) ?? [];

/**
 * Lints a copy of a fixture with `--fix` and returns the fixed source, split into lines. The copy lives next
 * to the fixture, so the same `tsconfig.json` applies, and is removed afterwards.
 */
export const fixedLines = async (type: ConfigType, fixture: string): Promise<string[]> => {
  const copy = `fix-${type}-${fixture}`;
  const path = join(FIXTURES, copy);

  await copyFile(join(FIXTURES, fixture), path);

  try {
    await oxlint(type, ['--fix', copy]);

    return (await readFile(path, 'utf8')).split('\n');
  } finally {
    await rm(path, { force: true });
  }
};

/** Problems on a given 1-based line. */
export const problemsOnLine = (problems: Problem[], line: number): Problem[] =>
  problems.filter((problem) => problem.line === line);

export const describeProblems = (problems: Problem[]): string =>
  problems.map((p) => `  ${p.line}:${p.column} ${p.severity} [${p.rule}] ${p.message}`).join('\n');

/**
 * Which of the given paths, relative to the fixtures, the rule set would lint. The files are created for the
 * check and removed again, along with any directory that had to be created for them.
 */
export const lintedPaths = async (type: ConfigType, paths: string[]): Promise<string[]> => {
  const createdDirs: string[] = [];
  const createdFiles: string[] = [];

  try {
    for (const path of paths) {
      const absolute = join(FIXTURES, path);
      const firstCreated = await mkdir(dirname(absolute), { recursive: true });

      if (firstCreated !== undefined) {
        createdDirs.push(firstCreated);
      }

      await writeFile(absolute, 'export {};\n');
      createdFiles.push(absolute);
    }

    const listed = new Set((await oxlint(type, ['--debug=files', '.'])).split('\n').map((line) => line.trim()));

    return paths.filter((path) => listed.has(path));
  } finally {
    for (const path of [...createdFiles, ...createdDirs]) {
      await rm(path, { recursive: true, force: true });
    }
  }
};
