import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { analyzeCommits } from '@semantic-release/commit-analyzer';

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));

test('the npm package contains exactly the expected files', () => {
  const output = execFileSync('npm', ['pack', '--dry-run', '--json'], {
    encoding: 'utf8',
  });
  // npm 12 and later key the result by package name instead of using a list.
  const [result] = Object.values(JSON.parse(output));

  expect(result.files.map((file) => file.path).sort()).toEqual([
    'LICENSE',
    'README.md',
    'dist/css/jquery.peekabar.css',
    'dist/css/jquery.peekabar.css.map',
    'dist/css/jquery.peekabar.min.css',
    'dist/css/jquery.peekabar.min.css.map',
    'dist/index.d.ts',
    'dist/js/jquery.peekabar.js',
    'dist/js/jquery.peekabar.min.js',
    'dist/js/jquery.peekabar.min.js.map',
    'package.json',
  ]);
});

test('the built files keep the license header', () => {
  for (const file of ['jquery.peekabar.js', 'jquery.peekabar.min.js']) {
    expect(readFileSync(`dist/js/${file}`, 'utf8')).toMatch(
      /^\/\*![\s\S]*MIT License/,
    );
  }
});

test('the built CSS is plain ASCII, so it can be inlined or concatenated', () => {
  for (const file of ['jquery.peekabar.css', 'jquery.peekabar.min.css']) {
    // eslint-disable-next-line no-control-regex -- the ASCII range
    expect(readFileSync(`dist/css/${file}`, 'utf8')).toMatch(/^[\x00-\x7f]*$/);
  }
});

test.describe('commit messages decide the release', () => {
  const [, config] = readJson('.releaserc.json').plugins.find(
    ([name]) => name === '@semantic-release/commit-analyzer',
  );

  for (const [message, release] of [
    ['feat!: x', 'major'],
    ['chore(deps)!: x', 'major'],
    ['fix: x\n\nBREAKING CHANGE: y', 'major'],
    ['feat: x', 'minor'],
    ['fix: x', 'patch'],
    ['fix(deps): x', 'patch'],
    ['chore: x', 'patch'],
    ['refactor: x', 'patch'],
    ['perf: x', 'patch'],
    // As GitHub writes a squash merge.
    ['feat: x (#200)\n\n* a\n* b', 'minor'],
    ['fix(deps): x (#201)\n\nBody.', 'patch'],
    ['chore(deps): x (#195)', null],
    ['chore(deps): x', null],
    ['docs: x', null],
    ['ci: x', null],
    ['test: x', null],
  ]) {
    test(`${JSON.stringify(message)} → ${release}`, async () => {
      const result = await analyzeCommits(config, {
        cwd: process.cwd(),
        commits: [{ hash: 'abc', message }],
        logger: { log() {} },
      });

      expect(result ?? null).toBe(release);
    });
  }
});
