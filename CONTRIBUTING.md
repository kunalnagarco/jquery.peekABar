# Contributing

## Setup

This project uses [Yarn 4](https://yarnpkg.com/), pinned via the `packageManager`
field and managed by [Corepack](https://github.com/nodejs/corepack). Use the
Node version in `.nvmrc` (for example with `nvm use`). It no longer includes
Corepack, so install that once, then install and build:

```bash
npm install --global corepack@0.37.0
corepack enable        # activates the pinned Yarn version automatically
yarn install --immutable
yarn build
```

## Commands

| Command           | What it does                                                                                 |
| ----------------- | -------------------------------------------------------------------------------------------- |
| `yarn build`      | Builds the JS and CSS into `dist/`                                                           |
| `yarn lint`       | Checks the code with ESLint and Prettier                                                     |
| `yarn format`     | Fixes what ESLint and Prettier can fix                                                       |
| `yarn test`       | Runs the unit tests; fails below 100% coverage                                               |
| `yarn test:types` | Checks the type declarations in `src/types/`                                                 |
| `yarn test:watch` | Reruns the unit tests on every change                                                        |
| `yarn test:e2e`   | Tests `dist/` in Chromium, Firefox and WebKit (Safari), with jQuery 1.12 to 4.x; build first |

Before the first `yarn test:e2e`, run `yarn playwright install`.

Unit tests (`src/js/peekabar.test.js`) cover behaviour using a simulated page.
Browser tests (`e2e/`) cover what needs a real one: layout, animations, module
formats and the supported jQuery versions.

## Pull requests

1. Branch off `master`. Never push to it directly, because every push can
   release.
2. Keep the default behaviour as it is, unless you are fixing a bug. New features
   are options that are off by default.
3. Add tests, and update `README.md` and `src/types/index.d.ts` if options or
   behaviour change.
4. Write commit messages as
   [Conventional Commits](https://www.conventionalcommits.org/). They decide the
   next version:

   | Commit                                            | Release |
   | ------------------------------------------------- | ------- |
   | `feat!:` or a `BREAKING CHANGE:` footer           | Major   |
   | `feat:`                                           | Minor   |
   | `fix:`, `perf:`, `chore:`, `refactor:`            | Patch   |
   | `docs:`, `test:`, `ci:`, `build:`, `chore(deps):` | None    |

Use `chore(deps):` for development dependencies, which never reach users. Use
`fix(deps):` when an update changes what users get, such as a security fix in a
runtime dependency, or in esbuild or Sass if it affects the built files.

## Dependencies

Dependencies run in the job that publishes to npm, so `.yarnrc.yml` is strict:

- **Versions must be at least 7 days old.** Yarn calls newer ones "quarantined".
  Renovate waits too, except for lockfile maintenance, where only Yarn checks the
  age. That update fails while any version pinned in `package.json` is too new.
  For an urgent security fix, add the package to `npmPreapprovedPackages` in
  `.yarnrc.yml`, and remove it again later.
- **Install scripts are disabled.** If a new package really needs one, allow only
  that package through `dependenciesMeta` in `package.json`.

## CI

`.github/workflows/ci.yml` lints, tests and builds every pushed branch and every
pull request from a fork. It needs no secrets.

## Releasing

Releases are automated by [semantic-release](https://semantic-release.gitbook.io/)
on every push to `master` (see `.github/workflows/cd.yml`). Version bumps,
changelog entries, the GitHub release, and the npm publish all happen in CI —
never publish from a local machine.

npm publishing uses **OIDC [trusted publishing](https://docs.npmjs.com/trusted-publishers)**
rather than a long-lived `NPM_TOKEN`, so no npm secret is stored in the repo and
every release is published with [provenance](https://docs.npmjs.com/generating-provenance-statements)
automatically. This requires a one-time setup on npmjs.com: under the package's
**Settings → Trusted Publisher**, add a GitHub Actions publisher for the
`kunalnagarco/jquery.peekABar` repository and the `cd.yml` workflow.

The release job only starts once all checks in `ci.yml` have passed.
