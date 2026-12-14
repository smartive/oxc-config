import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { format } from 'oxfmt';
import { formatConfig } from '../dist/index.js';

const formatted = async (fileName: string, source: string): Promise<string> => {
  const result = await format(fileName, source, formatConfig());

  assert.deepEqual(result.errors, []);

  return result.code;
};

/** What `@smartive/prettier-config` produces, which Oxfmt with `formatConfig()` must reproduce. */
describe('formatConfig() with Oxfmt', () => {
  it('uses single quotes, semicolons and trailing commas', async () => {
    assert.equal(
      await formatted('a.ts', 'const a = {\n  b: "c"\n}\nconst d = [\n  1,\n  2\n]'),
      "const a = {\n  b: 'c',\n};\nconst d = [1, 2];\n",
    );
  });

  it('wraps at 125 characters, not at 80 or 100', async () => {
    /** `call(first, 'xxx…');`, exactly `length` characters long. */
    const callOf = (length: number): string => `call(first, '${'x'.repeat(length - "call(first, '');".length)}');`;

    const fits = callOf(125);
    const tooLong = callOf(126);

    assert.equal(await formatted('a.ts', fits), `${fits}\n`);
    assert.notEqual(await formatted('a.ts', tooLong), `${tooLong}\n`);
  });

  it('keeps double quotes in JSX attributes', async () => {
    assert.equal(await formatted('a.tsx', "const a = <div className='x' />;"), 'const a = <div className="x" />;\n');
  });

  it('does not sort package.json keys', async () => {
    const manifest = '{\n  "version": "1.0.0",\n  "name": "x"\n}\n';

    assert.equal(await formatted('package.json', manifest), manifest);
  });
});
