# Changelog

## [5.4.0](https://github.com/kunalnagarco/jquery.peekABar/compare/v5.3.0...v5.4.0) (2026-12-17)

### Features

* add pushContent, stack, role and returnFocus options, and toggle() and isVisible() ([#200](https://github.com/kunalnagarco/jquery.peekABar/issues/200)) ([76724e0](https://github.com/kunalnagarco/jquery.peekABar/commit/76724e09d3c16aa63e4fd1ab95cfc9a89f2e152d))

## [5.3.0](https://github.com/kunalnagarco/jquery.peekABar/compare/v5.2.1...v5.3.0) (2026-12-16)

### Features

* add TypeScript types ([#198](https://github.com/kunalnagarco/jquery.peekABar/issues/198)) ([c091528](https://github.com/kunalnagarco/jquery.peekABar/commit/c091528c97bcb37d2f75523b643f65c28fc86426))

## [5.2.1](https://github.com/kunalnagarco/jquery.peekABar/compare/v5.2.0...v5.2.1) (2026-12-16)

### Bug Fixes

* let the bar grow after an interrupted slide animation ([#197](https://github.com/kunalnagarco/jquery.peekABar/issues/197)) ([4a4769f](https://github.com/kunalnagarco/jquery.peekABar/commit/4a4769f34d898178ed2b28a9117ba44bcdc3e7f8))

## [5.2.0](https://github.com/kunalnagarco/jquery.peekABar/compare/v5.1.0...v5.2.0) (2026-12-16)

### Features

* add close button, plain text, hover pause and reduced motion options ([#196](https://github.com/kunalnagarco/jquery.peekABar/issues/196)) ([b5e4146](https://github.com/kunalnagarco/jquery.peekABar/commit/b5e4146579cc175cac2247ced216e0b02672e786))

### Chores

* **deps:** update actions/cache action to v6 ([#191](https://github.com/kunalnagarco/jquery.peekABar/issues/191)) ([8ab8d47](https://github.com/kunalnagarco/jquery.peekABar/commit/8ab8d47b265e1cee799ae983fdd73c0957cbe5cb))
* **deps:** update node.js to v24.24.0 ([#189](https://github.com/kunalnagarco/jquery.peekABar/issues/189)) ([42d2b62](https://github.com/kunalnagarco/jquery.peekABar/commit/42d2b62313e25e1b5861d5a0642e4f91946ad86e))
* **deps:** update yarn to v4.19.0 ([#190](https://github.com/kunalnagarco/jquery.peekABar/issues/190)) ([43f6ab7](https://github.com/kunalnagarco/jquery.peekABar/commit/43f6ab79ae71f631c8b9ff5bf076038f35e08bf1))

## [5.1.0](https://github.com/kunalnagarco/jquery.peekABar/compare/v5.0.3...v5.1.0) (2026-12-16)

### Features

* fix plugin bugs, add module support, tests and docs ([#192](https://github.com/kunalnagarco/jquery.peekABar/issues/192)) ([f5b6800](https://github.com/kunalnagarco/jquery.peekABar/commit/f5b6800c2bc6fb46665e86dc1cea459ac6fc46d8))

## [5.0.3](https://github.com/kunalnagarco/jquery.peekABar/compare/v5.0.2...v5.0.3) (2026-11-01)

### Chores

* **deps:** update semantic-release monorepo ([03e0e9e](https://github.com/kunalnagarco/jquery.peekABar/commit/03e0e9e1ec893d1cfbd627f2c32dc8383a2a221a))

## [5.0.2](https://github.com/kunalnagarco/jquery.peekABar/compare/v5.0.1...v5.0.2) (2026-10-01)

### Chores

* **deps:** update dependency conventional-changelog-conventionalcommits to v9.3.1 ([00f8b4a](https://github.com/kunalnagarco/jquery.peekABar/commit/00f8b4a86a14745990b3ef9a6444794c670b85c4))

## [5.0.1](https://github.com/kunalnagarco/jquery.peekABar/compare/v5.0.0...v5.0.1) (2026-07-10)

### Chores

* **readme:** enable npm, build, and license badges ([#187](https://github.com/kunalnagarco/jquery.peekABar/issues/187)) ([2e833d3](https://github.com/kunalnagarco/jquery.peekABar/commit/2e833d30f97a2003841796850f9a317d7318e312))

## [5.0.0](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.26...v5.0.0) (2026-04-14)

### ⚠ BREAKING CHANGES

* v4.0.26 was incorrectly released as a patch. The
breaking changes introduced in that release (IE11 support dropped, dist
files changed from ES5 to ES2015+) should have triggered a major bump
to 5.0.0. This commit corrects the release rule configuration and
re-triggers the major version bump.

### Bug Fixes

* correct breaking change version bump in semantic-release config ([#184](https://github.com/kunalnagarco/jquery.peekABar/issues/184)) ([d6b17eb](https://github.com/kunalnagarco/jquery.peekABar/commit/d6b17eb9616f60dab13e2d4a47d0bdbb6ef85277))

## [4.0.26](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.25...v4.0.26) (2026-04-14)

### ⚠ BREAKING CHANGES

* dist files are now ES2015+ output instead of ES5.
Babel transpilation has been removed. IE11 is no longer supported.

* docs: document browser support drop and add destroy() method

### Bug Fixes

* resolve bugs and improve plugin quality ([#179](https://github.com/kunalnagarco/jquery.peekABar/issues/179)) ([6131e8c](https://github.com/kunalnagarco/jquery.peekABar/commit/6131e8c92047da379f9d12820b68b69182fc9d86))

### Chores

* add CLAUDE.md with project rules ([#182](https://github.com/kunalnagarco/jquery.peekABar/issues/182)) ([2e0963d](https://github.com/kunalnagarco/jquery.peekABar/commit/2e0963d74cba8e0f16c7f1aa4910d9a52cbfcc0b))
* **deps:** update babel monorepo ([fc8fc4e](https://github.com/kunalnagarco/jquery.peekABar/commit/fc8fc4e59435bdb055a44ad8b6def20de33c8885))
* **deps:** update node.js to v24.14.1 ([#177](https://github.com/kunalnagarco/jquery.peekABar/issues/177)) ([5a2b155](https://github.com/kunalnagarco/jquery.peekABar/commit/5a2b155d25dd0b1c026272a4bdacc10b1bd2effb))
* **deps:** update semantic-release monorepo ([#178](https://github.com/kunalnagarco/jquery.peekABar/issues/178)) ([77e4c73](https://github.com/kunalnagarco/jquery.peekABar/commit/77e4c737c06c30884b698481100905bdb8c202a4))
* replace grunt tooling with esbuild and drop IE11 support ([#181](https://github.com/kunalnagarco/jquery.peekABar/issues/181)) ([19a5686](https://github.com/kunalnagarco/jquery.peekABar/commit/19a56866018ca4d57f89757b71dd5f7ff6281270))
* update license header to standard format ([#180](https://github.com/kunalnagarco/jquery.peekABar/issues/180)) ([829ecda](https://github.com/kunalnagarco/jquery.peekABar/commit/829ecda6af7d0498a347ad73e56e701de817389f))

## [4.0.25](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.24...v4.0.25) (2026-03-01)

### Chores

* **deps:** update dependency prettier to v3.8.1 ([0bc0e10](https://github.com/kunalnagarco/jquery.peekABar/commit/0bc0e10b988f9cf24b864abab79ebe809473a3bc))

## [4.0.24](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.23...v4.0.24) (2026-01-04)

### Chores

* **deps:** update actions/cache action to v5 ([#173](https://github.com/kunalnagarco/jquery.peekABar/issues/173)) ([3933c74](https://github.com/kunalnagarco/jquery.peekABar/commit/3933c74040f15c4ece661166955a5a39fec17756))
* **deps:** update actions/checkout action to v6 ([#174](https://github.com/kunalnagarco/jquery.peekABar/issues/174)) ([2289708](https://github.com/kunalnagarco/jquery.peekABar/commit/22897087cc12bb305b0645c0ea19f8651abcad2f))
* **deps:** update actions/setup-node action to v6 ([#175](https://github.com/kunalnagarco/jquery.peekABar/issues/175)) ([a760259](https://github.com/kunalnagarco/jquery.peekABar/commit/a760259ab91e7b0342bea261fccd1945d8c46b23))
* **deps:** update babel monorepo to v7.28.5 ([4a45c93](https://github.com/kunalnagarco/jquery.peekABar/commit/4a45c93aebf2528af8eea72f55e1dfd7b4d55d74))
* **deps:** update dependency grunt-sass to v4.0.1 ([e2c76d5](https://github.com/kunalnagarco/jquery.peekABar/commit/e2c76d56894c94db94a5ba3172ff0ca133c71521))
* **deps:** update node.js to v24 ([#176](https://github.com/kunalnagarco/jquery.peekABar/issues/176)) ([8f7945f](https://github.com/kunalnagarco/jquery.peekABar/commit/8f7945f57849b8e5381a3961e1fc8fae7d136ab6))

## [4.0.23](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.22...v4.0.23) (2025-11-03)

### Chores

* **deps:** update actions/checkout action to v5 ([#172](https://github.com/kunalnagarco/jquery.peekABar/issues/172)) ([b988735](https://github.com/kunalnagarco/jquery.peekABar/commit/b988735a88f59dddd8bdbe4045b86bf19ed55daf))
* **deps:** update node.js to v22.21.1 ([#170](https://github.com/kunalnagarco/jquery.peekABar/issues/170)) ([29df3f9](https://github.com/kunalnagarco/jquery.peekABar/commit/29df3f93e2d6e4ffe6cafbf3b9de4bf1bd60f473))
* **deps:** update semantic-release monorepo ([#171](https://github.com/kunalnagarco/jquery.peekABar/issues/171)) ([67d61ac](https://github.com/kunalnagarco/jquery.peekABar/commit/67d61ac09a8ad870a8ec51d9a38aa6f014294d00))

## [4.0.22](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.21...v4.0.22) (2025-11-01)

### Chores

* **deps:** update dependency conventional-changelog-conventionalcommits to v9.1.0 ([81beece](https://github.com/kunalnagarco/jquery.peekABar/commit/81beece10239f46da7d79bf2a4458880186cdc0a))

## [4.0.21](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.20...v4.0.21) (2025-08-01)

### Chores

* **deps:** update babel monorepo to v7.28.0 ([a315410](https://github.com/kunalnagarco/jquery.peekABar/commit/a315410134cb6092229f7c1f3949513391a5ea53))

## [4.0.20](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.19...v4.0.20) (2025-06-01)

### Chores

* **deps:** update dependency conventional-changelog-conventionalcommits to v9 ([#169](https://github.com/kunalnagarco/jquery.peekABar/issues/169)) ([0229e8e](https://github.com/kunalnagarco/jquery.peekABar/commit/0229e8e9b246141ffbb3146910410506c5ad8fa6))

## [4.0.19](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.18...v4.0.19) (2025-06-01)

### Chores

* **deps:** update semantic-release monorepo ([bbcc5f0](https://github.com/kunalnagarco/jquery.peekABar/commit/bbcc5f0319fd8fa734b6542f73eeb0796f28aabf))

## [4.0.18](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.17...v4.0.18) (2025-05-30)

### Chores

* **deps:** update node.js to v22.16.0 ([#168](https://github.com/kunalnagarco/jquery.peekABar/issues/168)) ([ee08420](https://github.com/kunalnagarco/jquery.peekABar/commit/ee084206146656ef4ebe274dbec7b67a9923d5ac))

## [4.0.17](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.16...v4.0.17) (2025-05-01)

### Chores

* **deps:** update dependency prettier to v3.5.3 ([38171a2](https://github.com/kunalnagarco/jquery.peekABar/commit/38171a27ed43e7a537048c9025b22b9ae7e5c53a))

## [4.0.16](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.15...v4.0.16) (2025-04-06)

### Chores

* **deps:** update dependency prism to v1.30.0 ([#167](https://github.com/kunalnagarco/jquery.peekABar/issues/167)) ([2c1dbf2](https://github.com/kunalnagarco/jquery.peekABar/commit/2c1dbf2c7ad7ef7617e797e24460f374db540fec))

## [4.0.15](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.14...v4.0.15) (2025-04-01)

### Chores

* **deps:** update babel monorepo ([206cd6e](https://github.com/kunalnagarco/jquery.peekABar/commit/206cd6e56da45742b7951d769260779c0aee862d))

## [4.0.14](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.13...v4.0.14) (2025-03-02)

### Chores

* **deps:** update dependency grunt-sass to v4 ([#165](https://github.com/kunalnagarco/jquery.peekABar/issues/165)) ([95cbd91](https://github.com/kunalnagarco/jquery.peekABar/commit/95cbd91725951b834382f989b9f787a0ddd5bd9a))
* remove node-sass ([#166](https://github.com/kunalnagarco/jquery.peekABar/issues/166)) ([d67592f](https://github.com/kunalnagarco/jquery.peekABar/commit/d67592f7c983a4aed1ff5fff695a7e0f9ffa06ca))

## [4.0.13](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.12...v4.0.13) (2025-03-02)

### Chores

* **deps:** update node.js to v22.14.0 ([#164](https://github.com/kunalnagarco/jquery.peekABar/issues/164)) ([82d0e3d](https://github.com/kunalnagarco/jquery.peekABar/commit/82d0e3dc0608e43f87d09d4a95db8e812984ef66))

## [4.0.12](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.11...v4.0.12) (2025-03-01)

### Chores

* **deps:** update dependency prettier to v3.5.2 ([c16cfa9](https://github.com/kunalnagarco/jquery.peekABar/commit/c16cfa9f87553db63c0b0046507fab359d8b499a))

## [4.0.11](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.10...v4.0.11) (2025-01-04)

### Chores

* **deps:** update node.js to v22.12.0 ([#163](https://github.com/kunalnagarco/jquery.peekABar/issues/163)) ([4e75fc6](https://github.com/kunalnagarco/jquery.peekABar/commit/4e75fc6276dd120f83ff490747c59715af1cd48e))

## [4.0.10](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.9...v4.0.10) (2025-01-01)

### Chores

* **deps:** update semantic-release monorepo ([6c9de44](https://github.com/kunalnagarco/jquery.peekABar/commit/6c9de4409cb737096548f1bcfbd98794780c505e))

## [4.0.9](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.8...v4.0.9) (2024-11-07)

### Chores

* **deps:** update dependency @semantic-release/github to v11 ([#161](https://github.com/kunalnagarco/jquery.peekABar/issues/161)) ([14f515f](https://github.com/kunalnagarco/jquery.peekABar/commit/14f515f052edb367ec93709dde7859d16250083e))
* **deps:** update dependency lightbox2 to v2.11.5 ([#159](https://github.com/kunalnagarco/jquery.peekABar/issues/159)) ([78d3ced](https://github.com/kunalnagarco/jquery.peekABar/commit/78d3ced92174cb5ee5fa504e14428ec0dd74ca35))
* **deps:** update dependency node to v22 ([#162](https://github.com/kunalnagarco/jquery.peekABar/issues/162)) ([bfdf476](https://github.com/kunalnagarco/jquery.peekABar/commit/bfdf476d9d8d27e79567170995136505afbc42bf))

## [4.0.8](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.7...v4.0.8) (2024-11-01)

### Chores

* **deps:** lock file maintenance ([fe15dd0](https://github.com/kunalnagarco/jquery.peekABar/commit/fe15dd03568db43f63fbf9d0d467f82232b87eb3))

## [4.0.7](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.6...v4.0.7) (2024-11-01)

### Chores

* **deps:** update babel monorepo to v7.26.0 ([25b3c25](https://github.com/kunalnagarco/jquery.peekABar/commit/25b3c25236987a9e0bb68bb32d4f6aa6705c4626))

## [4.0.6](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.5...v4.0.6) (2024-09-03)

### Chores

* **deps:** update dependency node to v20.17.0 ([#158](https://github.com/kunalnagarco/jquery.peekABar/issues/158)) ([876da1f](https://github.com/kunalnagarco/jquery.peekABar/commit/876da1fbe65bdd8e9a8187b7474e138dc8e0606d))

## [4.0.5](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.4...v4.0.5) (2024-09-01)

### Chores

* **deps:** update semantic-release monorepo ([7c5d2f8](https://github.com/kunalnagarco/jquery.peekABar/commit/7c5d2f85ec17973f3ab46e3665a84e2dca75b11f))

## [4.0.4](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.3...v4.0.4) (2024-08-02)

### Chores

* **deps:** update dependency node to v20.16.0 ([#157](https://github.com/kunalnagarco/jquery.peekABar/issues/157)) ([883aa23](https://github.com/kunalnagarco/jquery.peekABar/commit/883aa23e9dff89201eee33924c8f5bedf96ec62e))

## [4.0.3](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.2...v4.0.3) (2024-08-01)

### Chores

* **deps:** update babel monorepo ([568294f](https://github.com/kunalnagarco/jquery.peekABar/commit/568294f61b333b6f456fffccd50a7b1ecadc70cf))

## [4.0.2](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.1...v4.0.2) (2024-08-01)

### Chores

* **deps:** update dependency prettier to v3.3.3 ([e2c7586](https://github.com/kunalnagarco/jquery.peekABar/commit/e2c7586a0fba6de7a479d863114c66f2af9ae512))

## [4.0.1](https://github.com/kunalnagarco/jquery.peekABar/compare/v4.0.0...v4.0.1) (2024-07-23)

### Chores

* Update docs ([#156](https://github.com/kunalnagarco/jquery.peekABar/issues/156)) ([9ddf2d4](https://github.com/kunalnagarco/jquery.peekABar/commit/9ddf2d493eb484ae0cc27f0c85e42095f56cef23))

## [4.0.0](https://github.com/kunalnagarco/jquery.peekABar/compare/v3.7.0...v4.0.0) (2024-07-23)

### ⚠ BREAKING CHANGES

* Release new org scoped package

### Features

* Release new org scoped package ([#155](https://github.com/kunalnagarco/jquery.peekABar/issues/155)) ([98a7bd8](https://github.com/kunalnagarco/jquery.peekABar/commit/98a7bd88357371f99b6bb871bded3147b34c4b94))

## [3.7.0](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.27...v3.7.0) (2024-07-08)

### Features

* Update org references after moving repo ([#154](https://github.com/kunalnagar/jquery.peekABar/issues/154)) ([cdef271](https://github.com/kunalnagar/jquery.peekABar/commit/cdef2716d13620e5d8440dd92292c1d6d95c375b))

## [3.6.27](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.26...v3.6.27) (2024-07-07)

### Chores

* **deps:** update babel monorepo to v7.24.7 ([c191672](https://github.com/kunalnagar/jquery.peekABar/commit/c191672c7802ff051a247053fbee36c5faf1425c))
* **deps:** update dependency @semantic-release/github to v10.0.6 ([958f852](https://github.com/kunalnagar/jquery.peekABar/commit/958f85250b96ad982c8f3b71e6a882f53c7dece2))
* **deps:** update dependency conventional-changelog-conventionalcommits to v8 ([#151](https://github.com/kunalnagar/jquery.peekABar/issues/151)) ([097a723](https://github.com/kunalnagar/jquery.peekABar/commit/097a723b206365876048bceb79fa6708ccff4eed))
* **deps:** update dependency node to v20.14.0 ([#150](https://github.com/kunalnagar/jquery.peekABar/issues/150)) ([2b9974e](https://github.com/kunalnagar/jquery.peekABar/commit/2b9974ecb8586973cefab492fcd8ac4e9df2c6a5))
* **deps:** update dependency node to v20.15.0 ([#152](https://github.com/kunalnagar/jquery.peekABar/issues/152)) ([33a2d36](https://github.com/kunalnagar/jquery.peekABar/commit/33a2d368691ad5912fda4ee38a7588d8027e571a))
* **deps:** update semantic-release monorepo ([#153](https://github.com/kunalnagar/jquery.peekABar/issues/153)) ([79965f2](https://github.com/kunalnagar/jquery.peekABar/commit/79965f21515536b8288ed192ddff159d92f199b9))

## [3.6.26](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.25...v3.6.26) (2024-06-01)


### Chores

* **deps:** update semantic-release monorepo ([15db27d](https://github.com/kunalnagar/jquery.peekABar/commit/15db27d03536a1539d959fed174e2dccf595144f))

## [3.6.25](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.24...v3.6.25) (2024-05-09)


### Chores

* **deps:** update dependency node to v20.13.0 ([#149](https://github.com/kunalnagar/jquery.peekABar/issues/149)) ([4db2205](https://github.com/kunalnagar/jquery.peekABar/commit/4db22057c4795975fdd152afb3fd38abe86ef2f3))

## [3.6.24](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.23...v3.6.24) (2024-05-01)


### Chores

* **deps:** update babel monorepo to v7.24.5 ([6475b8f](https://github.com/kunalnagar/jquery.peekABar/commit/6475b8f63dbff8467e7e4d628149ff7fc609247b))

## [3.6.23](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.22...v3.6.23) (2024-05-01)


### Chores

* **deps:** lock file maintenance ([450c389](https://github.com/kunalnagar/jquery.peekABar/commit/450c38944d723cd5250c9a23f09de26b06698de1))

## [3.6.22](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.21...v3.6.22) (2024-04-30)


### Bug Fixes

* Update README for cssClass option ([#148](https://github.com/kunalnagar/jquery.peekABar/issues/148)) ([befe7e0](https://github.com/kunalnagar/jquery.peekABar/commit/befe7e03e60fee1fef3ea832cc2a7175c1a3f664))

## [3.6.21](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.20...v3.6.21) (2024-04-09)


### Chores

* **deps:** update dependency node to v20.12.1 ([#146](https://github.com/kunalnagar/jquery.peekABar/issues/146)) ([304faee](https://github.com/kunalnagar/jquery.peekABar/commit/304faeef287b29601a1ce5dc726cb02b4d2cb236))

## [3.6.20](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.19...v3.6.20) (2024-04-08)


### Chores

* **deps:** lock file maintenance ([c9498ef](https://github.com/kunalnagar/jquery.peekABar/commit/c9498ef95f9d6f9006d0a4099107128f5b111c0e))

## [3.6.19](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.18...v3.6.19) (2024-04-07)


### Chores

* **deps:** update dependency @semantic-release/github to v10.0.3 ([bf740f5](https://github.com/kunalnagar/jquery.peekABar/commit/bf740f546e018ab64fc866f60aa4fd430db5d5d3))

## [3.6.18](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.17...v3.6.18) (2024-04-04)


### Chores

* **deps:** update dependency semantic-release to v23.0.7 ([859add3](https://github.com/kunalnagar/jquery.peekABar/commit/859add314e96b2ecc0ac5e08fe1981ed554a6617))

## [3.6.17](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.16...v3.6.17) (2024-04-03)


### Chores

* **deps:** update babel monorepo to v7.24.4 ([a7cc854](https://github.com/kunalnagar/jquery.peekABar/commit/a7cc854f16b7efe743e2cc971a1cc7abed15fe1e))

## [3.6.16](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.15...v3.6.16) (2024-04-01)


### Chores

* **deps:** lock file maintenance ([5a22264](https://github.com/kunalnagar/jquery.peekABar/commit/5a22264ec148a9638b2072408c440e38ab4dd4d0))

## [3.6.15](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.14...v3.6.15) (2024-03-28)


### Chores

* **deps:** update dependency @semantic-release/release-notes-generator to v13 ([#144](https://github.com/kunalnagar/jquery.peekABar/issues/144)) ([5b9d7ed](https://github.com/kunalnagar/jquery.peekABar/commit/5b9d7ed3d1acf582a57b50ce3fbe686b6dc4e4ca))
* **deps:** update dependency node to v20.12.0 ([#145](https://github.com/kunalnagar/jquery.peekABar/issues/145)) ([13154db](https://github.com/kunalnagar/jquery.peekABar/commit/13154dbdb844750d255a1920027524e34a53b90d))

## [3.6.14](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.13...v3.6.14) (2024-03-25)


### Chores

* **deps:** lock file maintenance ([9eb911b](https://github.com/kunalnagar/jquery.peekABar/commit/9eb911bcefba116e16da368d87d1822f46456063))

## [3.6.13](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.12...v3.6.13) (2024-03-24)


### Chores

* **deps:** update dependency semantic-release to v23.0.6 ([47c96b4](https://github.com/kunalnagar/jquery.peekABar/commit/47c96b4706725963933d9b1519fc08e27deed74c))

## [3.6.12](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.11...v3.6.12) (2024-03-20)


### Chores

* **deps:** update babel monorepo to v7.24.3 ([158d79e](https://github.com/kunalnagar/jquery.peekABar/commit/158d79e43c8bdcef884f3dff0e73b67ab1dbf0df))

## [3.6.11](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.10...v3.6.11) (2024-03-20)


### Chores

* **deps:** update dependency @semantic-release/commit-analyzer to v12 ([#143](https://github.com/kunalnagar/jquery.peekABar/issues/143)) ([3e308bc](https://github.com/kunalnagar/jquery.peekABar/commit/3e308bc5b7bba5581542d307403dba7c20798c46))

## [3.6.10](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.9...v3.6.10) (2024-03-19)


### Chores

* **deps:** update babel monorepo to v7.24.1 ([72368dc](https://github.com/kunalnagar/jquery.peekABar/commit/72368dc019b51184b8966b03b8f1d74fd63e5403))

## [3.6.9](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.8...v3.6.9) (2024-03-18)


### Chores

* **deps:** update dependency semantic-release to v23.0.5 ([bf02ccd](https://github.com/kunalnagar/jquery.peekABar/commit/bf02ccd796fb4e4479423db19666525dc1b6efba))

## [3.6.8](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.7...v3.6.8) (2024-03-18)


### Chores

* **deps:** lock file maintenance ([a71ba08](https://github.com/kunalnagar/jquery.peekABar/commit/a71ba089135ad6b3672aab242cb73e18ae8773b9))

## [3.6.7](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.6...v3.6.7) (2024-03-17)


### Chores

* **deps:** update semantic-release monorepo ([#142](https://github.com/kunalnagar/jquery.peekABar/issues/142)) ([6cf8067](https://github.com/kunalnagar/jquery.peekABar/commit/6cf806777955bb77c9418d59763faed21dd175bc))
* Update README with Deprecation notice ([#141](https://github.com/kunalnagar/jquery.peekABar/issues/141)) ([3f27f86](https://github.com/kunalnagar/jquery.peekABar/commit/3f27f862bf6a89d398f45f68bf73800c62318fdd))

## [3.6.6](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.5...v3.6.6) (2024-03-16)


### Chores

* **deps:** update dependency semantic-release to v23.0.4 ([6cec601](https://github.com/kunalnagar/jquery.peekABar/commit/6cec601b6f82e4cfd6fb616e0016d620ae06cf09))

## [3.6.5](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.4...v3.6.5) (2024-03-15)


### Chores

* **deps:** update dependency semantic-release to v23.0.3 ([00ac75b](https://github.com/kunalnagar/jquery.peekABar/commit/00ac75b561467055402268eb62f9c38ab95609a0))

## [3.6.4](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.3...v3.6.4) (2024-03-11)


### Chores

* **deps:** lock file maintenance ([cd122f8](https://github.com/kunalnagar/jquery.peekABar/commit/cd122f818899531f560c503ffec6188980dc6c1d))

## [3.6.3](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.2...v3.6.3) (2024-03-04)


### Chores

* **deps:** lock file maintenance ([54a7820](https://github.com/kunalnagar/jquery.peekABar/commit/54a782076e2eece3773d50b0002ad746a0ba42b4))

## [3.6.2](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.1...v3.6.2) (2024-03-02)


### Chores

* **deps:** update dependency @semantic-release/npm to v11.0.3 ([f356f46](https://github.com/kunalnagar/jquery.peekABar/commit/f356f463687a1fb45c3281d71fe595b50bd2fd75))

## [3.6.1](https://github.com/kunalnagar/jquery.peekABar/compare/v3.6.0...v3.6.1) (2024-02-28)


### Chores

* **deps:** update babel monorepo to v7.24.0 ([7ac87e6](https://github.com/kunalnagar/jquery.peekABar/commit/7ac87e6524970f2bc0bd9968515b34c749db5c1a))

## [3.6.0](https://github.com/kunalnagar/jquery.peekABar/compare/v3.5.2...v3.6.0) (2024-02-27)


### Features

* Create LICENSE ([2b953e1](https://github.com/kunalnagar/jquery.peekABar/commit/2b953e119e1861458e86e4ecdb8ba3d352769e9a))

## [3.5.2](https://github.com/kunalnagar/jquery.peekABar/compare/v3.5.1...v3.5.2) (2024-02-24)


### Chores

* **deps:** lock file maintenance ([bcc2317](https://github.com/kunalnagar/jquery.peekABar/commit/bcc2317bdfeabf7fb4df79b1a3f4eaa520c5aa4d))

## [3.5.1](https://github.com/kunalnagar/jquery.peekABar/compare/v3.5.0...v3.5.1) (2024-02-24)


### Chores

* **deps:** update dependency prettier to v3.2.5 ([0973eb7](https://github.com/kunalnagar/jquery.peekABar/commit/0973eb7a087adcd9c8380295f1ead679fe9565c3))
* **deps:** update dependency prism to v1.29.0 ([#138](https://github.com/kunalnagar/jquery.peekABar/issues/138)) ([a8832d4](https://github.com/kunalnagar/jquery.peekABar/commit/a8832d430df68af1e0f763d4533d6faca39f2fc1))
* **deps:** update dependency semantic-release to v23 ([#139](https://github.com/kunalnagar/jquery.peekABar/issues/139)) ([e4b7b42](https://github.com/kunalnagar/jquery.peekABar/commit/e4b7b4249966f22538f52e4f324e538f5c5f364c))

## [3.5.0](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.43...v3.5.0) (2024-02-24)


### Features

* Upgrade Node version ([#137](https://github.com/kunalnagar/jquery.peekABar/issues/137)) ([1c097dd](https://github.com/kunalnagar/jquery.peekABar/commit/1c097dd65037ce33d3929cfb0b945f40bd21a5a1))

## [3.4.43](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.42...v3.4.43) (2024-02-19)


### Chores

* **deps:** lock file maintenance ([55c8c37](https://github.com/kunalnagar/jquery.peekABar/commit/55c8c379723089a558d4c8af203f82999a2cc3d6))

## [3.4.42](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.41...v3.4.42) (2024-02-12)


### Chores

* **deps:** lock file maintenance ([285e424](https://github.com/kunalnagar/jquery.peekABar/commit/285e424d12ac7d0cdc7436686af0dd1c09fa84bc))

## [3.4.41](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.40...v3.4.41) (2024-02-05)


### Chores

* **deps:** lock file maintenance ([38432ab](https://github.com/kunalnagar/jquery.peekABar/commit/38432ab15c6ff41fb879bfe2e40f9ec4c70abc37))

## [3.4.40](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.39...v3.4.40) (2024-02-01)


### Chores

* **deps:** update dependency prettier to v3.2.4 ([76a00a9](https://github.com/kunalnagar/jquery.peekABar/commit/76a00a91b5aa1fff4db8f7d1dc547bfbfdf23b7f))

## [3.4.39](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.38...v3.4.39) (2024-02-01)


### Chores

* **deps:** update babel monorepo to v7.23.9 ([e482b57](https://github.com/kunalnagar/jquery.peekABar/commit/e482b57de464ae3c3d050497985c0684b0d3a9a3))

## [3.4.38](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.37...v3.4.38) (2024-01-22)


### Chores

* **deps:** lock file maintenance ([14bf9f2](https://github.com/kunalnagar/jquery.peekABar/commit/14bf9f27ab6649111d8d54eeca943fadae190e4f))

## [3.4.37](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.36...v3.4.37) (2024-01-15)


### Chores

* **deps:** lock file maintenance ([710a1e6](https://github.com/kunalnagar/jquery.peekABar/commit/710a1e652b8e14f5e13816b86779b9d1957b808c))

## [3.4.36](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.35...v3.4.36) (2024-01-08)


### Chores

* **deps:** lock file maintenance ([c845c56](https://github.com/kunalnagar/jquery.peekABar/commit/c845c564b59e44f3804c41183745dcbbd3c54a62))

## [3.4.35](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.34...v3.4.35) (2024-01-01)


### Chores

* **deps:** lock file maintenance ([e027b81](https://github.com/kunalnagar/jquery.peekABar/commit/e027b813126df3a081ced99485f191087c5784a9))

## [3.4.34](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.33...v3.4.34) (2024-01-01)


### Chores

* **deps:** update semantic-release monorepo ([93b0c8e](https://github.com/kunalnagar/jquery.peekABar/commit/93b0c8e01f2180b99fa82142ba2ec762179768f8))

## [3.4.33](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.32...v3.4.33) (2024-01-01)


### Chores

* **deps:** update babel monorepo to v7.23.7 ([c5a5687](https://github.com/kunalnagar/jquery.peekABar/commit/c5a56876908aeb255a7552b2428b2d45652189d3))

## [3.4.32](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.31...v3.4.32) (2023-12-25)


### Chores

* **deps:** lock file maintenance ([9884251](https://github.com/kunalnagar/jquery.peekABar/commit/988425126827b57efb291a2b0053cb5c57aab8e5))

## [3.4.31](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.30...v3.4.31) (2023-12-23)


### Chores

* **deps:** update actions/checkout action to v4 ([#134](https://github.com/kunalnagar/jquery.peekABar/issues/134)) ([d2a7bda](https://github.com/kunalnagar/jquery.peekABar/commit/d2a7bda2c5a11e2562350b3c0d48c1d233e56853))
* **deps:** update dependency conventional-changelog-conventionalcommits to v7 ([#132](https://github.com/kunalnagar/jquery.peekABar/issues/132)) ([2b4d502](https://github.com/kunalnagar/jquery.peekABar/commit/2b4d502dbfd34990b3a6f017aa23008f5696dcc0))
* **deps:** update dependency prettier to v3 ([#133](https://github.com/kunalnagar/jquery.peekABar/issues/133)) ([6c2a5d4](https://github.com/kunalnagar/jquery.peekABar/commit/6c2a5d4e0ad3ec071c2634d1e3a3e6652b26a171))

## [3.4.30](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.29...v3.4.30) (2023-12-18)


### Chores

* **deps:** lock file maintenance ([5700fab](https://github.com/kunalnagar/jquery.peekABar/commit/5700fabd51cb6683367da38b33c8a20a836c27c1))

## [3.4.29](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.28...v3.4.29) (2023-12-11)


### Chores

* **deps:** lock file maintenance ([4adc2de](https://github.com/kunalnagar/jquery.peekABar/commit/4adc2de8c5aa77045dfe57e104e95fa79c8d1ad5))

## [3.4.28](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.27...v3.4.28) (2023-12-04)


### Chores

* **deps:** lock file maintenance ([cd4249e](https://github.com/kunalnagar/jquery.peekABar/commit/cd4249ec974d72307c67dee1d0947e4ec02db774))

## [3.4.27](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.26...v3.4.27) (2023-12-02)


### Chores

* **deps:** update actions/setup-node action to v4 ([#136](https://github.com/kunalnagar/jquery.peekABar/issues/136)) ([9a815ea](https://github.com/kunalnagar/jquery.peekABar/commit/9a815ea69c66af09ed916372f9974f4709fd7b2f))
* **deps:** update semantic-release monorepo ([#135](https://github.com/kunalnagar/jquery.peekABar/issues/135)) ([bd073df](https://github.com/kunalnagar/jquery.peekABar/commit/bd073df1717c3adeb4ff7de7558fa589b6417290))

## [3.4.26](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.25...v3.4.26) (2023-12-01)


### Chores

* **deps:** update dependency @semantic-release/github to v9.2.4 ([ba3ae4d](https://github.com/kunalnagar/jquery.peekABar/commit/ba3ae4db01275790be03e9d51a04afd665113286))

## [3.4.25](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.24...v3.4.25) (2023-12-01)


### Chores

* **deps:** update babel monorepo to v7.23.5 ([73707bf](https://github.com/kunalnagar/jquery.peekABar/commit/73707bf113024fa0fd8a398b21df332a7b177bb3))

## [3.4.24](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.23...v3.4.24) (2023-11-27)


### Chores

* **deps:** lock file maintenance ([f992a34](https://github.com/kunalnagar/jquery.peekABar/commit/f992a34490d71c2fea4d4c382d87e8ecae45fcbc))

## [3.4.23](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.22...v3.4.23) (2023-11-20)


### Chores

* **deps:** lock file maintenance ([48e16ca](https://github.com/kunalnagar/jquery.peekABar/commit/48e16ca90cccd3005f5fb4c6d89ff9b8aa4fbd65))

## [3.4.22](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.21...v3.4.22) (2023-11-13)


### Chores

* **deps:** lock file maintenance ([9332342](https://github.com/kunalnagar/jquery.peekABar/commit/9332342924ed5cf37a797de6ad568843626a81bd))

## [3.4.21](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.20...v3.4.21) (2023-11-06)


### Chores

* **deps:** lock file maintenance ([89b82c9](https://github.com/kunalnagar/jquery.peekABar/commit/89b82c9c713d8ac85227c1b102ba61ad4fb9d487))

## [3.4.20](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.19...v3.4.20) (2023-11-01)


### Chores

* **deps:** update babel monorepo to v7.23.2 ([78c7791](https://github.com/kunalnagar/jquery.peekABar/commit/78c7791bba59e5cd673f35f5626852ddb37b3aff))

## [3.4.19](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.18...v3.4.19) (2023-10-30)


### Chores

* **deps:** lock file maintenance ([7ef3b52](https://github.com/kunalnagar/jquery.peekABar/commit/7ef3b527ebbe4adfdb87f566d8225320b58bfe24))

## [3.4.18](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.17...v3.4.18) (2023-10-23)


### Chores

* **deps:** lock file maintenance ([55cfe6b](https://github.com/kunalnagar/jquery.peekABar/commit/55cfe6bc0af370b0d444bcee923f9384e31d1ada))

## [3.4.17](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.16...v3.4.17) (2023-10-16)


### Chores

* **deps:** lock file maintenance ([de9c7ca](https://github.com/kunalnagar/jquery.peekABar/commit/de9c7ca265637c6fd23fc371ee0e59a205714aed))

## [3.4.16](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.15...v3.4.16) (2023-10-01)


### Chores

* **deps:** update semantic-release monorepo ([914ae8e](https://github.com/kunalnagar/jquery.peekABar/commit/914ae8e39125f0a316ef29cd5e502f02e2fdbdc6))

## [3.4.15](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.14...v3.4.15) (2023-10-01)


### Chores

* **deps:** update babel monorepo ([ba99cc2](https://github.com/kunalnagar/jquery.peekABar/commit/ba99cc26d39ba26f33fb3bce203f3bbf439f4d09))

## [3.4.14](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.13...v3.4.14) (2023-09-25)


### Chores

* **deps:** lock file maintenance ([06a2045](https://github.com/kunalnagar/jquery.peekABar/commit/06a20453c80b9fb976602a66d30455a64849a9f0))

## [3.4.13](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.12...v3.4.13) (2023-09-18)


### Chores

* **deps:** lock file maintenance ([cb64131](https://github.com/kunalnagar/jquery.peekABar/commit/cb641311c13f2700cdbe68cd1e1acb2056f1a1b2))

## [3.4.12](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.11...v3.4.12) (2023-09-11)


### Chores

* **deps:** lock file maintenance ([85b617a](https://github.com/kunalnagar/jquery.peekABar/commit/85b617a0ca4057fd673071aa1f6bdc4598e5c04b))

## [3.4.11](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.10...v3.4.11) (2023-09-04)


### Chores

* **deps:** lock file maintenance ([bc24c63](https://github.com/kunalnagar/jquery.peekABar/commit/bc24c63780c65cbf2aed86a8402c6cc1bba190b1))

## [3.4.10](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.9...v3.4.10) (2023-09-01)


### Chores

* **deps:** update semantic-release monorepo ([07a2571](https://github.com/kunalnagar/jquery.peekABar/commit/07a2571ecf357f9768d52412bd1d8d45af64d817))

## [3.4.9](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.8...v3.4.9) (2023-09-01)


### Chores

* **deps:** update babel monorepo ([8c8a541](https://github.com/kunalnagar/jquery.peekABar/commit/8c8a541bc4dade86b99914c810f2508264fec447))

## [3.4.8](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.7...v3.4.8) (2023-08-28)


### Chores

* **deps:** lock file maintenance ([5e710b5](https://github.com/kunalnagar/jquery.peekABar/commit/5e710b59ce8b049aac7de0609c03379bbb4ac321))

## [3.4.7](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.6...v3.4.7) (2023-08-21)


### Chores

* **deps:** lock file maintenance ([155ed7c](https://github.com/kunalnagar/jquery.peekABar/commit/155ed7c2c5e0b0fd9449e0c07779111c6649a927))

## [3.4.6](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.5...v3.4.6) (2023-08-14)


### Chores

* **deps:** lock file maintenance ([e7c6165](https://github.com/kunalnagar/jquery.peekABar/commit/e7c6165b4af2b52a80e8d482a9721cce3201ae5d))

## [3.4.5](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.4...v3.4.5) (2023-08-07)


### Chores

* **deps:** lock file maintenance ([b5e9ac6](https://github.com/kunalnagar/jquery.peekABar/commit/b5e9ac68ba9172816c62edb118cad2d4d06d529c))

## [3.4.4](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.3...v3.4.4) (2023-08-07)


### Chores

* **deps:** lock file maintenance ([eb98ad3](https://github.com/kunalnagar/jquery.peekABar/commit/eb98ad365d4dac348760d8486092eb0a58b9e6b4))

## [3.4.3](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.2...v3.4.3) (2023-07-24)


### Chores

* **deps:** lock file maintenance ([1253327](https://github.com/kunalnagar/jquery.peekABar/commit/12533271eb7e3e89274f5c5f19036bae3b920a8c))

## [3.4.2](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.1...v3.4.2) (2023-07-24)


### Chores

* **deps:** lock file maintenance ([cd25adf](https://github.com/kunalnagar/jquery.peekABar/commit/cd25adf385ba5d3978da3517928ab03fc9de2558))

## [3.4.1](https://github.com/kunalnagar/jquery.peekABar/compare/v3.4.0...v3.4.1) (2023-07-10)


### Chores

* **deps:** lock file maintenance ([a79eed3](https://github.com/kunalnagar/jquery.peekABar/commit/a79eed3d9dded46936f3c40db9cc87785c3de51e))

## [3.4.0](https://github.com/kunalnagar/jquery.peekABar/compare/v3.3.2...v3.4.0) (2023-07-04)


### Features

* Switch to yarn ([#130](https://github.com/kunalnagar/jquery.peekABar/issues/130)) ([dc3fb25](https://github.com/kunalnagar/jquery.peekABar/commit/dc3fb25234c207846297aab96eee04982ab02ec2))


### Chores

* Upgrade dependencies ([#131](https://github.com/kunalnagar/jquery.peekABar/issues/131)) ([3216e89](https://github.com/kunalnagar/jquery.peekABar/commit/3216e89afb73dc16205ff93f3f734d59d405f51b))

## [3.3.2](https://github.com/kunalnagar/jquery.peekABar/compare/v3.3.1...v3.3.2) (2023-07-04)


### Chores

* **deps:** update dependency conventional-changelog-conventionalcommits to v6 ([#127](https://github.com/kunalnagar/jquery.peekABar/issues/127)) ([4b6fa6c](https://github.com/kunalnagar/jquery.peekABar/commit/4b6fa6c194285813495c3acede1452935a0c6657))
* **deps:** update dependency grunt-contrib-cssmin to v5 ([#128](https://github.com/kunalnagar/jquery.peekABar/issues/128)) ([2043adc](https://github.com/kunalnagar/jquery.peekABar/commit/2043adcf76da9831eb61731b60527d175998a58e))

## [3.3.1](https://github.com/kunalnagar/jquery.peekABar/compare/v3.3.0...v3.3.1) (2023-07-04)


### Chores

* **deps:** lock file maintenance ([#122](https://github.com/kunalnagar/jquery.peekABar/issues/122)) ([91602cb](https://github.com/kunalnagar/jquery.peekABar/commit/91602cb7769b26be553b8ddf760073a0b70dab5f))
* **deps:** update dependency @semantic-release/npm to v9.0.2 ([#125](https://github.com/kunalnagar/jquery.peekABar/issues/125)) ([ecdd086](https://github.com/kunalnagar/jquery.peekABar/commit/ecdd086527b421b6f14b7154e424dbcdad871490))
* **deps:** update dependency prettier to v2.8.8 ([#126](https://github.com/kunalnagar/jquery.peekABar/issues/126)) ([62228d4](https://github.com/kunalnagar/jquery.peekABar/commit/62228d42018cbfd164d064fccdec609a0da37dac))

## [3.3.0](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.96...v3.3.0) (2023-07-04)


### Features

* Upgrade node version to LTS Hydrogen (18) ([#129](https://github.com/kunalnagar/jquery.peekABar/issues/129)) ([93ce761](https://github.com/kunalnagar/jquery.peekABar/commit/93ce7611e9af02f7c4b06512cf07ac32efe72907))


### Chores

* **deps:** lock file maintenance ([6ce855e](https://github.com/kunalnagar/jquery.peekABar/commit/6ce855e20f590416cbeb3bdb5409e0c608c4db69))
* **deps:** update dependency lightbox2 to v2.11.4 ([#121](https://github.com/kunalnagar/jquery.peekABar/issues/121)) ([ac6c038](https://github.com/kunalnagar/jquery.peekABar/commit/ac6c03809d5ef8832f5c29f54836592afa21236c))

## [3.2.96](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.95...v3.2.96) (2023-04-03)


### Chores

* **deps:** lock file maintenance ([1c5cbda](https://github.com/kunalnagar/jquery.peekABar/commit/1c5cbdac9d70c3eb07212869a3cc654939fb90ec))

## [3.2.95](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.94...v3.2.95) (2023-03-27)


### Chores

* **deps:** lock file maintenance ([f41ebef](https://github.com/kunalnagar/jquery.peekABar/commit/f41ebef1705814f193b5e97843fdf54ea0fd0640))

## [3.2.94](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.93...v3.2.94) (2023-03-20)


### Chores

* **deps:** lock file maintenance ([025fd61](https://github.com/kunalnagar/jquery.peekABar/commit/025fd616cc81db4f34739ea7ad7c9df330b8a92a))

## [3.2.93](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.92...v3.2.93) (2023-03-20)


### Chores

* **deps:** lock file maintenance ([0288f7d](https://github.com/kunalnagar/jquery.peekABar/commit/0288f7daed20ca5b1e26e5e3306b728dfa2fba90))

## [3.2.92](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.91...v3.2.92) (2023-03-13)


### Chores

* **deps:** lock file maintenance ([eeac6c1](https://github.com/kunalnagar/jquery.peekABar/commit/eeac6c1d9937b9213f93d34f1fd6e34621fc4990))

## [3.2.91](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.90...v3.2.91) (2023-03-06)


### Chores

* **deps:** lock file maintenance ([1e0d6bd](https://github.com/kunalnagar/jquery.peekABar/commit/1e0d6bd90a88fdcc81c37f27c932c86472d1041b))

## [3.2.90](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.89...v3.2.90) (2023-02-27)


### Chores

* **deps:** lock file maintenance ([338d677](https://github.com/kunalnagar/jquery.peekABar/commit/338d6771069262cee0edb60a4bd3702b3d7d36c1))

## [3.2.89](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.88...v3.2.89) (2023-02-20)


### Chores

* **deps:** lock file maintenance ([2b198bc](https://github.com/kunalnagar/jquery.peekABar/commit/2b198bc73a045113a6bcc67d2f2889d05fc999f8))

## [3.2.88](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.87...v3.2.88) (2023-02-20)


### Chores

* **deps:** lock file maintenance ([106f2e4](https://github.com/kunalnagar/jquery.peekABar/commit/106f2e45fe402603d9ee13bb78f5afca142bae44))

## [3.2.87](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.86...v3.2.87) (2023-02-13)


### Chores

* **deps:** lock file maintenance ([5d99d80](https://github.com/kunalnagar/jquery.peekABar/commit/5d99d805392d0afdff3b0ebfbfb80d637ccdd80a))

## [3.2.86](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.85...v3.2.86) (2023-02-06)


### Chores

* **deps:** lock file maintenance ([22f7e7a](https://github.com/kunalnagar/jquery.peekABar/commit/22f7e7a94811aaa5ca1ca39b99d8f44b7b5511d2))

## [3.2.85](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.84...v3.2.85) (2023-01-30)


### Chores

* **deps:** lock file maintenance ([a9d43dc](https://github.com/kunalnagar/jquery.peekABar/commit/a9d43dc402595a00e14bad89e587df14486646f3))

## [3.2.84](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.83...v3.2.84) (2023-01-30)


### Chores

* **deps:** lock file maintenance ([dcdb235](https://github.com/kunalnagar/jquery.peekABar/commit/dcdb235fcd4f0e9be31eb71eb538020820ee7285))

## [3.2.83](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.82...v3.2.83) (2023-01-23)


### Chores

* **deps:** lock file maintenance ([4899e94](https://github.com/kunalnagar/jquery.peekABar/commit/4899e94c41e98237068175c8557a84fc2bafd5fc))

## [3.2.82](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.81...v3.2.82) (2023-01-23)


### Chores

* **deps:** lock file maintenance ([bd1795a](https://github.com/kunalnagar/jquery.peekABar/commit/bd1795ae2dcacf104563892364e1429669671a2c))

## [3.2.81](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.80...v3.2.81) (2023-01-16)


### Chores

* **deps:** lock file maintenance ([a212ac2](https://github.com/kunalnagar/jquery.peekABar/commit/a212ac222a47837f907186bd42e8df3ce29eb217))

## [3.2.80](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.79...v3.2.80) (2023-01-14)


### Chores

* **deps:** lock file maintenance ([#118](https://github.com/kunalnagar/jquery.peekABar/issues/118)) ([0a5cc49](https://github.com/kunalnagar/jquery.peekABar/commit/0a5cc4906acb5ed2b30b82c90a28d6711c790244))

## [3.2.79](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.78...v3.2.79) (2023-01-02)


### Chores

* **deps:** update dependency @babel/core to v7.20.7 ([#119](https://github.com/kunalnagar/jquery.peekABar/issues/119)) ([68b7f41](https://github.com/kunalnagar/jquery.peekABar/commit/68b7f4133227cd821fcd6b62d3cffe8aac547836))
* **deps:** update dependency prettier to v2.8.1 ([#120](https://github.com/kunalnagar/jquery.peekABar/issues/120)) ([20b0c81](https://github.com/kunalnagar/jquery.peekABar/commit/20b0c8122dc6254c0d3761acf2ea944831d581cf))

## [3.2.78](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.77...v3.2.78) (2022-12-23)


### Chores

* **deps:** lock file maintenance ([#117](https://github.com/kunalnagar/jquery.peekABar/issues/117)) ([072e2b8](https://github.com/kunalnagar/jquery.peekABar/commit/072e2b801a3b6bed43ec7c9d7c60c15452b3c1df))

## [3.2.77](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.76...v3.2.77) (2022-12-11)


### Chores

* **deps:** lock file maintenance ([#116](https://github.com/kunalnagar/jquery.peekABar/issues/116)) ([281cba6](https://github.com/kunalnagar/jquery.peekABar/commit/281cba687aa1f3f28323a1eca5363fc1307fd8af))

## [3.2.76](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.75...v3.2.76) (2022-12-04)


### Chores

* **deps:** lock file maintenance ([#106](https://github.com/kunalnagar/jquery.peekABar/issues/106)) ([0951ad6](https://github.com/kunalnagar/jquery.peekABar/commit/0951ad6ca1a87d04919b587a29ff649cb0a06037))

## [3.2.75](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.74...v3.2.75) (2022-12-03)


### Chores

* **deps:** update dependency @babel/core to v7.20.5 ([#114](https://github.com/kunalnagar/jquery.peekABar/issues/114)) ([d8148f4](https://github.com/kunalnagar/jquery.peekABar/commit/d8148f47c2d1396f7d9efaa1d057bc1cf64ca584))
* **deps:** update dependency conventional-changelog-conventionalcommits to v5 ([#115](https://github.com/kunalnagar/jquery.peekABar/issues/115)) ([de50cca](https://github.com/kunalnagar/jquery.peekABar/commit/de50ccaf81cd3665ea76ab566a170b00f36deaff))

### [3.2.74](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.73...v3.2.74) (2022-11-27)


### Chores

* **deps:** update babel monorepo to v7.20.2 ([#110](https://github.com/kunalnagar/jquery.peekABar/issues/110)) ([ff11588](https://github.com/kunalnagar/jquery.peekABar/commit/ff11588f0522f964766569793956fe1cf870386e))
* **deps:** update dependency prettier to v2.8.0 ([#105](https://github.com/kunalnagar/jquery.peekABar/issues/105)) ([7ff2fd2](https://github.com/kunalnagar/jquery.peekABar/commit/7ff2fd262a9767aebfca5ae046f34039c3d0d4a5))

### [3.2.73](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.72...v3.2.73) (2022-11-07)


### Chores

* **deps:** update actions/checkout action to v3 ([#113](https://github.com/kunalnagar/jquery.peekABar/issues/113)) ([0ddebc2](https://github.com/kunalnagar/jquery.peekABar/commit/0ddebc2afee65dbc4825bfc16fa123651c19a8c4))
* **deps:** update dependency node-sass to v7.0.3 ([#111](https://github.com/kunalnagar/jquery.peekABar/issues/111)) ([07e514f](https://github.com/kunalnagar/jquery.peekABar/commit/07e514fde6d93e9e1519899566c52279c29b9260))
* **deps:** update node.js to v14.21.1 ([#112](https://github.com/kunalnagar/jquery.peekABar/issues/112)) ([300a875](https://github.com/kunalnagar/jquery.peekABar/commit/300a875dec5e96efc04fa7a70415120b9854bb7c))

### [3.2.72](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.71...v3.2.72) (2022-09-10)


### Chores

* **deps:** update babel monorepo to v7.19.0 ([#104](https://github.com/kunalnagar/jquery.peekABar/issues/104)) ([e79ceb2](https://github.com/kunalnagar/jquery.peekABar/commit/e79ceb292139e5ade677011107d80a2ce057511c))
* **deps:** update dependency scss-tokenizer to 0.4.3 [security] ([#109](https://github.com/kunalnagar/jquery.peekABar/issues/109)) ([b7b3b8f](https://github.com/kunalnagar/jquery.peekABar/commit/b7b3b8f8fed5c8f712e6a991ee74641fdfb10ea4))

### [3.2.71](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.70...v3.2.71) (2022-09-05)


### Chores

* **deps:** update dependency semantic-release to v19.0.5 ([#107](https://github.com/kunalnagar/jquery.peekABar/issues/107)) ([6bb11ba](https://github.com/kunalnagar/jquery.peekABar/commit/6bb11ba362074b974d9f905c6bd7c1c26da98e40))
* **deps:** update node.js to v14.20.0 ([#108](https://github.com/kunalnagar/jquery.peekABar/issues/108)) ([9a97ae1](https://github.com/kunalnagar/jquery.peekABar/commit/9a97ae1c7f51a56796762e3ca37bcd3baeca63b6))

### [3.2.70](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.69...v3.2.70) (2022-08-01)


### Chores

* **deps:** lock file maintenance ([#101](https://github.com/kunalnagar/jquery.peekABar/issues/101)) ([a3ecc01](https://github.com/kunalnagar/jquery.peekABar/commit/a3ecc01313e0461593c594fe4b64eb2f96f7d694))

### [3.2.69](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.68...v3.2.69) (2022-07-03)


### Chores

* **deps:** update babel monorepo to v7.18.6 ([#102](https://github.com/kunalnagar/jquery.peekABar/issues/102)) ([2392d1f](https://github.com/kunalnagar/jquery.peekABar/commit/2392d1f72a86355f5f019b8daf9c3c29b37d5034))
* **deps:** update dependency @semantic-release/npm to v9.0.1 ([#103](https://github.com/kunalnagar/jquery.peekABar/issues/103)) ([c710491](https://github.com/kunalnagar/jquery.peekABar/commit/c710491a59ffe3681833c82513c5bd6b849a73c4))

### [3.2.68](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.67...v3.2.68) (2022-06-12)


### Chores

* **deps:** lock file maintenance ([#99](https://github.com/kunalnagar/jquery.peekABar/issues/99)) ([e003850](https://github.com/kunalnagar/jquery.peekABar/commit/e003850b91125184742dacc56e4d408c71c559b2))
* **deps:** update babel monorepo to v7.18.2 ([#96](https://github.com/kunalnagar/jquery.peekABar/issues/96)) ([5ab04d5](https://github.com/kunalnagar/jquery.peekABar/commit/5ab04d5296aa33dd5f5bfcd743e2e59cb070a5d6))
* **deps:** update dependency semantic-release to 19.0.3 [security] ([#100](https://github.com/kunalnagar/jquery.peekABar/issues/100)) ([781e633](https://github.com/kunalnagar/jquery.peekABar/commit/781e6330d28bd18dd018b8482be3d936096ac48e))

### [3.2.67](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.66...v3.2.67) (2022-06-04)


### Chores

* **deps:** lock file maintenance ([#93](https://github.com/kunalnagar/jquery.peekABar/issues/93)) ([814eb0e](https://github.com/kunalnagar/jquery.peekABar/commit/814eb0ece45c755714814eaa49979cc07eb84a03))
* **deps:** update dependency grunt to 1.5.3 [security] ([#94](https://github.com/kunalnagar/jquery.peekABar/issues/94)) ([c8e2784](https://github.com/kunalnagar/jquery.peekABar/commit/c8e27849343618db06647a41f81fbac01cc5d7f3))
* **deps:** update dependency grunt to v1.5.3 ([#95](https://github.com/kunalnagar/jquery.peekABar/issues/95)) ([d06f7fc](https://github.com/kunalnagar/jquery.peekABar/commit/d06f7fc4db0a56d0289add4f4d6f89aaee73d3d9))
* **deps:** update dependency npm to 8.11.0 [security] ([#97](https://github.com/kunalnagar/jquery.peekABar/issues/97)) ([299cd4f](https://github.com/kunalnagar/jquery.peekABar/commit/299cd4f8a15dfc3bb4a90ed487274e54203be988))
* **deps:** update dependency semver-regex to 3.1.4 [security] ([#98](https://github.com/kunalnagar/jquery.peekABar/issues/98)) ([9e19670](https://github.com/kunalnagar/jquery.peekABar/commit/9e19670da8391bbde1074088dfd588c6295eec5a))

### [3.2.66](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.65...v3.2.66) (2022-05-02)


### Chores

* **deps:** lock file maintenance ([#89](https://github.com/kunalnagar/jquery.peekABar/issues/89)) ([4b59b08](https://github.com/kunalnagar/jquery.peekABar/commit/4b59b089ee95e41662f0010325be07c2c14cce36))

### [3.2.65](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.64...v3.2.65) (2022-05-02)


### Chores

* **deps:** update babel monorepo to v7.17.10 ([#91](https://github.com/kunalnagar/jquery.peekABar/issues/91)) ([b575ff1](https://github.com/kunalnagar/jquery.peekABar/commit/b575ff1f2fab54eec71fa1ac9b28660c1c988c38))
* **deps:** update dependency grunt to 1.5.2 [security] ([#90](https://github.com/kunalnagar/jquery.peekABar/issues/90)) ([fff0c1d](https://github.com/kunalnagar/jquery.peekABar/commit/fff0c1d28f25712e250dde9576a8adbd737f5a38))
* **deps:** update dependency grunt to v1.5.2 ([#92](https://github.com/kunalnagar/jquery.peekABar/issues/92)) ([c73e839](https://github.com/kunalnagar/jquery.peekABar/commit/c73e839c11040ee9b3d2005809e4dc185fe07e99))

### [3.2.64](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.63...v3.2.64) (2022-04-18)


### Chores

* **deps:** update dependency async to 2.6.4 [security] ([#88](https://github.com/kunalnagar/jquery.peekABar/issues/88)) ([d53e325](https://github.com/kunalnagar/jquery.peekABar/commit/d53e325a3fc7f2d41d1ec4ca0c5a5ac0d9cfc48c))
* **deps:** update dependency minimist to 1.2.6 [security] ([#85](https://github.com/kunalnagar/jquery.peekABar/issues/85)) ([a25459f](https://github.com/kunalnagar/jquery.peekABar/commit/a25459fa4eb78f318377825bd1b2e42c01701597))

### [3.2.63](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.62...v3.2.63) (2022-04-18)


### Chores

* **deps:** lock file maintenance ([#81](https://github.com/kunalnagar/jquery.peekABar/issues/81)) ([66a24d9](https://github.com/kunalnagar/jquery.peekABar/commit/66a24d9c59a2a2e1c98576f1dbd8d249d6912fb2))
* **deps:** update dependency prettier to v2.6.2 ([#86](https://github.com/kunalnagar/jquery.peekABar/issues/86)) ([9c23506](https://github.com/kunalnagar/jquery.peekABar/commit/9c23506f094352df3d8e8bd174e5c68863d58793))
* **deps:** update dependency prism to v1.28.0 ([#87](https://github.com/kunalnagar/jquery.peekABar/issues/87)) ([b788b82](https://github.com/kunalnagar/jquery.peekABar/commit/b788b82beee6ce9a71c81c2ed93f576d1c29716e))

### [3.2.62](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.61...v3.2.62) (2022-03-20)


### Chores

* **deps:** update dependency @babel/core to v7.17.8 ([#83](https://github.com/kunalnagar/jquery.peekABar/issues/83)) ([59cbdc0](https://github.com/kunalnagar/jquery.peekABar/commit/59cbdc049df77d8b65d4cd68c69839fd8c791a1b))
* **deps:** update dependency prettier to v2.6.0 ([#84](https://github.com/kunalnagar/jquery.peekABar/issues/84)) ([8841cb0](https://github.com/kunalnagar/jquery.peekABar/commit/8841cb0f5b761159d1ebeb1e14076d45c98e19e6))

### [3.2.61](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.60...v3.2.61) (2022-03-07)


### Chores

* **deps:** update dependency ansi-regex to 5.0.1 [security] ([#79](https://github.com/kunalnagar/jquery.peekABar/issues/79)) ([0fcfc16](https://github.com/kunalnagar/jquery.peekABar/commit/0fcfc16daaf09c030d2a6ed999efd4f1de6b7040))

### [3.2.60](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.59...v3.2.60) (2022-02-07)


### Chores

* **deps:** lock file maintenance ([#76](https://github.com/kunalnagar/jquery.peekABar/issues/76)) ([cdde9e9](https://github.com/kunalnagar/jquery.peekABar/commit/cdde9e951d4e0f49898ab485414db3593094aa62))
* **deps:** update dependency @babel/core to v7.17.0 ([#77](https://github.com/kunalnagar/jquery.peekABar/issues/77)) ([ac5ee8d](https://github.com/kunalnagar/jquery.peekABar/commit/ac5ee8d3abad88bcba60101f130e5666bd40aef0))
* **deps:** update dependency semantic-release to v19.0.2 ([#78](https://github.com/kunalnagar/jquery.peekABar/issues/78)) ([1b82328](https://github.com/kunalnagar/jquery.peekABar/commit/1b823287295040ecdbbed899d59080f97c684c66))

### [3.2.59](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.58...v3.2.59) (2022-01-21)


### Chores

* **deps:** lock file maintenance ([#74](https://github.com/kunalnagar/jquery.peekABar/issues/74)) ([e1e5e61](https://github.com/kunalnagar/jquery.peekABar/commit/e1e5e61f0ce57b1cd56de1c711f4ba1d7005503a))

### [3.2.58](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.57...v3.2.58) (2022-01-21)


### Chores

* **deps:** update babel monorepo ([#72](https://github.com/kunalnagar/jquery.peekABar/issues/72)) ([db34444](https://github.com/kunalnagar/jquery.peekABar/commit/db34444d52ba81c67f9ab48c03f70f38234fd68d))
* **deps:** update dependency conventional-changelog-conventionalcommits to v4.6.3 ([#73](https://github.com/kunalnagar/jquery.peekABar/issues/73)) ([c5e7ac1](https://github.com/kunalnagar/jquery.peekABar/commit/c5e7ac19bf8fbf87b93d3590eaaa0097af827647))
* **deps:** update dependency marked to 4.0.10 [security] ([#75](https://github.com/kunalnagar/jquery.peekABar/issues/75)) ([6499ce3](https://github.com/kunalnagar/jquery.peekABar/commit/6499ce35829706695eba740bcdf6ab7087a0c4ac))

### [3.2.57](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.56...v3.2.57) (2021-12-28)


### Chores

* **deps:** lock file maintenance ([#71](https://github.com/kunalnagar/jquery.peekABar/issues/71)) ([554c62b](https://github.com/kunalnagar/jquery.peekABar/commit/554c62b55901dae89bbff9ed4280139608d70ba9))

### [3.2.56](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.55...v3.2.56) (2021-12-23)


### Chores

* **deps:** lock file maintenance ([#67](https://github.com/kunalnagar/jquery.peekABar/issues/67)) ([358afb3](https://github.com/kunalnagar/jquery.peekABar/commit/358afb35c17fdec2dc0980a0d2fc1e47934015bb))

### [3.2.55](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.54...v3.2.55) (2021-12-23)


### Chores

* **deps:** update babel monorepo to v7.16.5 ([#68](https://github.com/kunalnagar/jquery.peekABar/issues/68)) ([c541f74](https://github.com/kunalnagar/jquery.peekABar/commit/c541f74a93011da226a75a8c157dec811e13b790))
* **deps:** update node.js to v14.18.2 ([#69](https://github.com/kunalnagar/jquery.peekABar/issues/69)) ([1d4da07](https://github.com/kunalnagar/jquery.peekABar/commit/1d4da07a5adaaa995dc98a7894f2252c7af32a08))

### [3.2.54](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.53...v3.2.54) (2021-10-30)


### Chores

* **deps:** update babel monorepo to v7.16.0 ([e70984f](https://github.com/kunalnagar/jquery.peekABar/commit/e70984f312207963b459dd4d96aeff87974fe841))

### [3.2.53](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.52...v3.2.53) (2021-10-24)


### Chores

* **deps:** lock file maintenance ([#66](https://github.com/kunalnagar/jquery.peekABar/issues/66)) ([535b45b](https://github.com/kunalnagar/jquery.peekABar/commit/535b45bd6efb4884ab95ccd9b3dee87cac2c6d94))

### [3.2.52](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.51...v3.2.52) (2021-10-18)


### Chores

* **deps:** lock file maintenance ([#65](https://github.com/kunalnagar/jquery.peekABar/issues/65)) ([1821847](https://github.com/kunalnagar/jquery.peekABar/commit/18218470871f6892a210d928580fb47fcec637fe))

### [3.2.51](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.50...v3.2.51) (2021-10-16)


### Chores

* **deps:** update node.js to v14.18.1 ([82b52db](https://github.com/kunalnagar/jquery.peekABar/commit/82b52db52fcd85a15a3b6e64b02c0f849835d070))

### [3.2.50](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.49...v3.2.50) (2021-10-09)


### Chores

* **deps:** update babel monorepo to v7.15.8 ([c8f57d5](https://github.com/kunalnagar/jquery.peekABar/commit/c8f57d5e8c8e3c58ed801d31c3c3aef6dcad0ba1))

### [3.2.49](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.48...v3.2.49) (2021-10-02)


### Chores

* **deps:** update node.js to v14.18.0 ([65605bc](https://github.com/kunalnagar/jquery.peekABar/commit/65605bc7b9e333c9627264dd86a35fb736aa4f9b))

### [3.2.48](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.47...v3.2.48) (2021-09-30)


### Chores

* **deps:** lock file maintenance ([#64](https://github.com/kunalnagar/jquery.peekABar/issues/64)) ([a66ec01](https://github.com/kunalnagar/jquery.peekABar/commit/a66ec011141f273b3ff033a7eb8d6b6c69334fe6))

### [3.2.47](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.46...v3.2.47) (2021-09-23)


### Chores

* **deps:** lock file maintenance ([#63](https://github.com/kunalnagar/jquery.peekABar/issues/63)) ([49f061c](https://github.com/kunalnagar/jquery.peekABar/commit/49f061ca470c857a03eaa8ac908e8974efa3319b))

### [3.2.46](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.45...v3.2.46) (2021-09-18)


### Chores

* **deps:** update dependency prism to v1.25.0 ([cb11068](https://github.com/kunalnagar/jquery.peekABar/commit/cb1106848f8f055a15bc6f6134e15cf62b83f762))

### [3.2.45](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.44...v3.2.45) (2021-09-18)


### Chores

* **deps:** update dependency prettier to v2.4.1 ([476690f](https://github.com/kunalnagar/jquery.peekABar/commit/476690f1be568b8a89d925dbc963cbd31d5ef700))

### [3.2.44](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.43...v3.2.44) (2021-09-14)


### Chores

* **deps:** lock file maintenance ([#62](https://github.com/kunalnagar/jquery.peekABar/issues/62)) ([46aba03](https://github.com/kunalnagar/jquery.peekABar/commit/46aba0320370c68fca656f56f0f2bb4ebbd55769))

### [3.2.43](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.42...v3.2.43) (2021-09-11)


### Chores

* **deps:** update dependency prettier to v2.4.0 ([3f3807a](https://github.com/kunalnagar/jquery.peekABar/commit/3f3807a0a6625f7c2a6e7216293c80dc8f20daef))

### [3.2.42](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.41...v3.2.42) (2021-09-11)


### Chores

* **deps:** update dependency conventional-changelog-conventionalcommits to v4.6.1 ([44216b7](https://github.com/kunalnagar/jquery.peekABar/commit/44216b76456edc2935c5da02105ac78c42e0e80d))

### [3.2.41](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.40...v3.2.41) (2021-09-11)


### Chores

* **deps:** update dependency @babel/preset-env to v7.15.6 ([e8e2acf](https://github.com/kunalnagar/jquery.peekABar/commit/e8e2acf52d019b379e7f1bbb92391911195c3088))

### [3.2.40](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.39...v3.2.40) (2021-09-06)


### Chores

* **deps:** lock file maintenance ([#60](https://github.com/kunalnagar/jquery.peekABar/issues/60)) ([f08fc55](https://github.com/kunalnagar/jquery.peekABar/commit/f08fc558ad97919bf1dc2e9166127a3e17f6ce3d))

### [3.2.39](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.38...v3.2.39) (2021-09-05)


### Chores

* **deps:** update dependency @semantic-release/git to v9.0.1 ([abf1d5e](https://github.com/kunalnagar/jquery.peekABar/commit/abf1d5e0d79647c18e1f32113c0008d5af6d4d31))

### [3.2.38](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.37...v3.2.38) (2021-09-04)


### Chores

* **deps:** update dependency @babel/core to v7.15.5 ([b440878](https://github.com/kunalnagar/jquery.peekABar/commit/b44087874963571784d24492de34f3a5c3eb5bab))

### [3.2.37](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.36...v3.2.37) (2021-09-04)


### Chores

* **deps:** update node.js to v14.17.6 ([a022da2](https://github.com/kunalnagar/jquery.peekABar/commit/a022da212c29fb63bd26ce1dbe2839afd9ba4ce6))

### [3.2.36](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.35...v3.2.36) (2021-09-04)


### Chores

* **deps:** update babel monorepo to v7.15.4 ([db2d6e9](https://github.com/kunalnagar/jquery.peekABar/commit/db2d6e964599eae88293019424b3e1c0d11bdfbb))

### [3.2.35](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.34...v3.2.35) (2021-09-01)


### Chores

* **deps:** update dependency tar to 6.1.9 [security] ([#61](https://github.com/kunalnagar/jquery.peekABar/issues/61)) ([1d953ae](https://github.com/kunalnagar/jquery.peekABar/commit/1d953ae9c5a5e32b003979467fd724786e8f0c8d))

### [3.2.34](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.33...v3.2.34) (2021-08-28)


### Chores

* **deps:** update dependency semantic-release to v17.4.7 ([4dff303](https://github.com/kunalnagar/jquery.peekABar/commit/4dff30310194e169a89950a06bb73d461fdc3734))

### [3.2.33](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.32...v3.2.33) (2021-08-17)


### Chores

* **deps:** lock file maintenance ([#59](https://github.com/kunalnagar/jquery.peekABar/issues/59)) ([1c331d8](https://github.com/kunalnagar/jquery.peekABar/commit/1c331d8831517363ad9d0e2a6d36442fb1d87956))

### [3.2.32](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.31...v3.2.32) (2021-08-16)


### Chores

* **deps:** update dependency semantic-release to v17.4.5 ([5a9c056](https://github.com/kunalnagar/jquery.peekABar/commit/5a9c056d370e6b96208979440ebc6bfebb5b46df))

### [3.2.31](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.30...v3.2.31) (2021-08-14)


### Chores

* **deps:** lock file maintenance ([#58](https://github.com/kunalnagar/jquery.peekABar/issues/58)) ([953bdf6](https://github.com/kunalnagar/jquery.peekABar/commit/953bdf6dc1a61505b410205d741177ec9f5c9e65))

### [3.2.30](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.29...v3.2.30) (2021-08-11)


### Chores

* **deps:** update node.js to v14.17.5 ([f562713](https://github.com/kunalnagar/jquery.peekABar/commit/f562713cf2674b07ce365a198de9eacacfb3b00a))

### [3.2.29](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.28...v3.2.29) (2021-08-07)


### Chores

* **deps:** lock file maintenance ([#56](https://github.com/kunalnagar/jquery.peekABar/issues/56)) ([eb525bc](https://github.com/kunalnagar/jquery.peekABar/commit/eb525bccf4bbda5f6599514ffd802d6b9dabce43))
* **deps:** update dependency tar to 3.2.3 [security] ([#57](https://github.com/kunalnagar/jquery.peekABar/issues/57)) ([1128993](https://github.com/kunalnagar/jquery.peekABar/commit/1128993341abc5f182c384144d09101f0e54aab9))

### [3.2.28](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.27...v3.2.28) (2021-08-04)


### Chores

* **deps:** update babel monorepo to v7.15.0 ([5744fcd](https://github.com/kunalnagar/jquery.peekABar/commit/5744fcde144d69c9cbc2d483d7ccd8ecb605c780))

### [3.2.27](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.26...v3.2.27) (2021-08-01)


### Chores

* **deps:** update dependency @babel/preset-env to v7.14.9 ([a817408](https://github.com/kunalnagar/jquery.peekABar/commit/a8174087d690303fdad8aa320d746902a36e581e))

### [3.2.26](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.25...v3.2.26) (2021-07-29)


### Chores

* **deps:** update node.js to v14.17.4 ([25d25fa](https://github.com/kunalnagar/jquery.peekABar/commit/25d25fa2cf73e745676f5a28142a284c72898c19))

### [3.2.25](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.24...v3.2.25) (2021-07-20)


### Chores

* **deps:** update babel monorepo to v7.14.8 ([b43ffda](https://github.com/kunalnagar/jquery.peekABar/commit/b43ffdaf6cb76ddbe6580698bd8eee7282daad1d))

### [3.2.24](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.23...v3.2.24) (2021-07-15)


### Chores

* **deps:** lock file maintenance ([#55](https://github.com/kunalnagar/jquery.peekABar/issues/55)) ([db9714f](https://github.com/kunalnagar/jquery.peekABar/commit/db9714ff2da9756f63e3d0ba0cefd22d49da7ebe))

### [3.2.23](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.22...v3.2.23) (2021-07-06)


### Chores

* **deps:** lock file maintenance ([#54](https://github.com/kunalnagar/jquery.peekABar/issues/54)) ([a36711b](https://github.com/kunalnagar/jquery.peekABar/commit/a36711b9e9e148cfd3710638cbfecd8f529f0d6d))

### [3.2.22](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.21...v3.2.22) (2021-07-05)


### Chores

* **deps:** update node.js to v14.17.3 ([f717b79](https://github.com/kunalnagar/jquery.peekABar/commit/f717b791fba89a70e97d0d0ae87efc4e413dd26a))

### [3.2.21](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.20...v3.2.21) (2021-07-05)


### Chores

* **deps:** lock file maintenance ([#53](https://github.com/kunalnagar/jquery.peekABar/issues/53)) ([9a35d95](https://github.com/kunalnagar/jquery.peekABar/commit/9a35d9571b4f94fcef300062c2f4903c5baba3a0))

### [3.2.20](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.19...v3.2.20) (2021-07-03)


### Chores

* **deps:** update dependency prism to v1.24.1 ([b6b2b68](https://github.com/kunalnagar/jquery.peekABar/commit/b6b2b68138492d76d5534d3dfa2652af0c85751c))

### [3.2.19](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.18...v3.2.19) (2021-07-01)


### Chores

* **deps:** lock file maintenance ([#52](https://github.com/kunalnagar/jquery.peekABar/issues/52)) ([6cec45f](https://github.com/kunalnagar/jquery.peekABar/commit/6cec45f3da6394e226ef9fd4248ab92bdccfc4cc))
* **deps:** update node.js to v14.17.2 ([6b2b394](https://github.com/kunalnagar/jquery.peekABar/commit/6b2b394f53fd9a3e60e5aa5cef0309d368edb54e))

### [3.2.18](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.17...v3.2.18) (2021-06-28)


### Chores

* **deps:** lock file maintenance ([#51](https://github.com/kunalnagar/jquery.peekABar/issues/51)) ([c51a7d8](https://github.com/kunalnagar/jquery.peekABar/commit/c51a7d84c0a916813339fcef40a3d441a0789acc))

### [3.2.17](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.16...v3.2.17) (2021-06-28)


### Chores

* **deps:** update dependency prism to v1.24.0 ([ae65bf5](https://github.com/kunalnagar/jquery.peekABar/commit/ae65bf5dce6614ee9a923d2dbe3d6f7384cfdb48))

### [3.2.16](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.15...v3.2.16) (2021-06-26)


### Chores

* **deps:** update dependency prettier to v2.3.2 ([5bc3bfa](https://github.com/kunalnagar/jquery.peekABar/commit/5bc3bfa4a9637fbd48b0165d4d2222b433e97255))

### [3.2.15](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.14...v3.2.15) (2021-06-22)


### Chores

* **deps:** lock file maintenance ([#50](https://github.com/kunalnagar/jquery.peekABar/issues/50)) ([f68065a](https://github.com/kunalnagar/jquery.peekABar/commit/f68065a2781eb5b4449aff3f95c5c7eb7d11e6c1))

### [3.2.14](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.13...v3.2.14) (2021-06-21)


### Chores

* **deps:** update dependency @babel/preset-env to v7.14.7 ([c575458](https://github.com/kunalnagar/jquery.peekABar/commit/c575458e196a6c68314c11a242eecb0dd14b4f1b))

### [3.2.13](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.12...v3.2.13) (2021-06-21)


### Chores

* **deps:** lock file maintenance ([#49](https://github.com/kunalnagar/jquery.peekABar/issues/49)) ([c72e884](https://github.com/kunalnagar/jquery.peekABar/commit/c72e884873f8260a9f63b44a878b368165e041a2))

### [3.2.12](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.11...v3.2.12) (2021-06-15)


### Chores

* **deps:** update dependency semantic-release to v17.4.4 ([6ea5244](https://github.com/kunalnagar/jquery.peekABar/commit/6ea5244907d87705921d47031e0eeff918c79ebe))

### [3.2.11](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.10...v3.2.11) (2021-06-15)


### Chores

* **deps:** update node.js to v14.17.1 ([0daf67f](https://github.com/kunalnagar/jquery.peekABar/commit/0daf67fb33475f18c17b05f15916eacd9b280c3a))

### [3.2.10](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.9...v3.2.10) (2021-06-15)


### Chores

* **deps:** lock file maintenance ([#48](https://github.com/kunalnagar/jquery.peekABar/issues/48)) ([82a0976](https://github.com/kunalnagar/jquery.peekABar/commit/82a0976848655bec838ec6cc553193f62d5a952b))

### [3.2.9](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.8...v3.2.9) (2021-06-15)


### Chores

* **deps:** update dependency @babel/core to v7.14.6 ([a6449c2](https://github.com/kunalnagar/jquery.peekABar/commit/a6449c21a51ac63bb17a0a6f1d8dc91169c16de4))

### [3.2.8](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.7...v3.2.8) (2021-06-12)


### Chores

* **deps:** lock file maintenance ([#47](https://github.com/kunalnagar/jquery.peekABar/issues/47)) ([dec6fe6](https://github.com/kunalnagar/jquery.peekABar/commit/dec6fe6d227ba36100bc55b668e2ffbce9f0105f))

### [3.2.7](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.6...v3.2.7) (2021-06-11)


### Chores

* **deps:** update dependency @semantic-release/release-notes-generator to v9.0.3 ([5c0380f](https://github.com/kunalnagar/jquery.peekABar/commit/5c0380f1dd23fbf079653ead52357d8f64b0c18f))

### [3.2.6](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.5...v3.2.6) (2021-06-11)


### Chores

* **deps:** update babel monorepo to v7.14.5 ([2d9f5ee](https://github.com/kunalnagar/jquery.peekABar/commit/2d9f5ee3f43431d8a7f259b2ba750e2a525ce666))

### [3.2.5](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.4...v3.2.5) (2021-06-09)


### Chores

* **deps:** update dependency normalize-url to 6.0.1 [security] ([#46](https://github.com/kunalnagar/jquery.peekABar/issues/46)) ([ad60d0c](https://github.com/kunalnagar/jquery.peekABar/commit/ad60d0cacb3959d54267729f08fb384aaab2d44f))

### [3.2.4](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.3...v3.2.4) (2021-06-05)


### Chores

* **deps:** update dependency prettier to v2.3.1 ([f4c0eb7](https://github.com/kunalnagar/jquery.peekABar/commit/f4c0eb73d70bafc654486c8e63de872461bb2a5a))

### [3.2.3](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.2...v3.2.3) (2021-05-28)


### Chores

* **deps:** update dependency @babel/preset-env to v7.14.4 ([b7a67d3](https://github.com/kunalnagar/jquery.peekABar/commit/b7a67d35077db8369eb943fa03e18784a8a07ea7))

### [3.2.2](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.1...v3.2.2) (2021-05-24)


### Chores

* **deps:** update dependency grunt to v1.4.1 ([d6f9abf](https://github.com/kunalnagar/jquery.peekABar/commit/d6f9abfdf934aa4c063fc21c052d2a482e5d3298))

### [3.2.1](https://github.com/kunalnagar/jquery.peekABar/compare/v3.2.0...v3.2.1) (2021-05-21)


### Chores

* **deps:** pin dependencies ([260e550](https://github.com/kunalnagar/jquery.peekABar/commit/260e5509bdfedbf949eeee56a9bce18e04c4a8c3))

## [3.2.0](https://github.com/kunalnagar/jquery.peekABar/compare/v3.1.0...v3.2.0) (2021-05-21)


### Features

* Switch to Semantic Release ([#45](https://github.com/kunalnagar/jquery.peekABar/issues/45)) ([2bb41bc](https://github.com/kunalnagar/jquery.peekABar/commit/2bb41bc6fc582d14260d9f88f0cd27db7eb156e4))


### Chores

* Add missing package ([216ba9a](https://github.com/kunalnagar/jquery.peekABar/commit/216ba9adb695648f39e5e0123e92d3b8bf25cc55))
* Update README ([ac8d965](https://github.com/kunalnagar/jquery.peekABar/commit/ac8d965d860a63e9fb90f3d4c5b700dd14030767))
* Update Release configuration ([4e214d8](https://github.com/kunalnagar/jquery.peekABar/commit/4e214d84e5242973371a208f8654eaedc4387fa9))
* **deps:** bump hosted-git-info from 2.7.1 to 2.8.9 ([#43](https://github.com/kunalnagar/jquery.peekABar/issues/43)) ([24ee05d](https://github.com/kunalnagar/jquery.peekABar/commit/24ee05d6fd5750dc324fcefb8e820f9f73287372))
* **deps:** bump lodash from 4.17.19 to 4.17.21 ([#31](https://github.com/kunalnagar/jquery.peekABar/issues/31)) ([fb916c7](https://github.com/kunalnagar/jquery.peekABar/commit/fb916c75cb18234a8df2ffb0b1acf9d3b06a1b91))
* **deps:** bump y18n from 4.0.0 to 4.0.1 ([#18](https://github.com/kunalnagar/jquery.peekABar/issues/18)) ([1ca4652](https://github.com/kunalnagar/jquery.peekABar/commit/1ca4652e34d4cdfdae461518b79702aedecce072))
* **deps:** pin dependencies ([#25](https://github.com/kunalnagar/jquery.peekABar/issues/25)) ([d85a675](https://github.com/kunalnagar/jquery.peekABar/commit/d85a6754b43430ad0f304d2b36bc4f003a030a35))
* **deps:** update babel monorepo ([#27](https://github.com/kunalnagar/jquery.peekABar/issues/27)) ([0aefd35](https://github.com/kunalnagar/jquery.peekABar/commit/0aefd352f0b75bd6034e52a8ca1bd1df29f871d9))
* **deps:** update babel monorepo to v7.14.2 ([cf18351](https://github.com/kunalnagar/jquery.peekABar/commit/cf183516f84fcd243eb90a83961142641dd86acd))
* **deps:** update dependency @babel/core to v7.14.3 ([225b0c0](https://github.com/kunalnagar/jquery.peekABar/commit/225b0c024ad848448c5336368c274ae9ea821905))
* **deps:** update dependency grunt to v1.4.0 ([#28](https://github.com/kunalnagar/jquery.peekABar/issues/28)) ([9bfae43](https://github.com/kunalnagar/jquery.peekABar/commit/9bfae43bf576bb8f396d714dcefb65a8778f54ca))
* **deps:** update dependency handlebars to 4.7.7 [security] ([#22](https://github.com/kunalnagar/jquery.peekABar/issues/22)) ([f9a2004](https://github.com/kunalnagar/jquery.peekABar/commit/f9a200480d56c7509151bcee69c253f4d5ce1cc4))
* **deps:** update dependency lightbox2 to v2.11.3 ([#26](https://github.com/kunalnagar/jquery.peekABar/issues/26)) ([6ec39db](https://github.com/kunalnagar/jquery.peekABar/commit/6ec39dbe5be6bb91ebe6bbfc165fc705f55ac42e))
* **deps:** update dependency prettier to v2.2.1 ([#29](https://github.com/kunalnagar/jquery.peekABar/issues/29)) ([2f64bbf](https://github.com/kunalnagar/jquery.peekABar/commit/2f64bbf213c3b57d677042b27a2f4f93609e6cf4))
* **deps:** update dependency prettier to v2.3.0 ([#42](https://github.com/kunalnagar/jquery.peekABar/issues/42)) ([56c1521](https://github.com/kunalnagar/jquery.peekABar/commit/56c1521567b6438a620866dc0c2d953f752b6f7a))
* **deps:** update dependency prism to v1.23.0 ([#30](https://github.com/kunalnagar/jquery.peekABar/issues/30)) ([61e25d7](https://github.com/kunalnagar/jquery.peekABar/commit/61e25d753813b568e7c039cfd8c4de590579a935))
* **deps:** update node.js to v14.16.1 ([#44](https://github.com/kunalnagar/jquery.peekABar/issues/44)) ([1fea29b](https://github.com/kunalnagar/jquery.peekABar/commit/1fea29bae827fe603d7467d38fa245b4ec0f4a0c))
* **deps:** update node.js to v14.17.0 ([1979dca](https://github.com/kunalnagar/jquery.peekABar/commit/1979dca77142295c0f8efc5f59848c55c0e48981))
* Update Renovate config ([ca9fdd5](https://github.com/kunalnagar/jquery.peekABar/commit/ca9fdd57629510e13def3f6b14078964e6e6ea9a))

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [3.1.0](https://github.com/kunalnagar/jquery.peekABar/compare/v3.0.2...v3.1.0) (2020-12-16)


### Features

* Better deployment process ([962ba19](https://github.com/kunalnagar/jquery.peekABar/commit/962ba19b7eb23e1c77211aa74e474101be71c2d8))


### Chores

* **deps:** bump ini from 1.3.5 to 1.3.8 ([#17](https://github.com/kunalnagar/jquery.peekABar/issues/17)) ([8c0a107](https://github.com/kunalnagar/jquery.peekABar/commit/8c0a107610d7fe5c48bfac55cdbddf09f2239a70))

### [3.0.2](https://github.com/kunalnagar/jquery.peekABar/compare/v2.0.1...v3.0.2) (2020-12-16)


### Features

* Improve DevOps flow ([#5](https://github.com/kunalnagar/jquery.peekABar/issues/5)) ([494503a](https://github.com/kunalnagar/jquery.peekABar/commit/494503af2948752bfb4a998071e9e5fbf859a458))


### Chores

* **deps:** bump ini from 1.3.5 to 1.3.8 ([#17](https://github.com/kunalnagar/jquery.peekABar/issues/17)) ([8c0a107](https://github.com/kunalnagar/jquery.peekABar/commit/8c0a107610d7fe5c48bfac55cdbddf09f2239a70))
* Bump version ([f93f6f0](https://github.com/kunalnagar/jquery.peekABar/commit/f93f6f020fbba6372ea04c1cc538247ddd758796))
* Remove dependabot ([2bcd55c](https://github.com/kunalnagar/jquery.peekABar/commit/2bcd55c00851540fb63418a9dffa0f868ebbcc3a))
* **deps:** bump lodash from 4.17.14 to 4.17.19 ([#8](https://github.com/kunalnagar/jquery.peekABar/issues/8)) ([0834fb9](https://github.com/kunalnagar/jquery.peekABar/commit/0834fb914f918e076bfcf57b108380ea969b297a))
* **deps-dev:** bump @babel/core from 7.11.0 to 7.11.1 ([#13](https://github.com/kunalnagar/jquery.peekABar/issues/13)) ([ffa2248](https://github.com/kunalnagar/jquery.peekABar/commit/ffa2248d074d401106ef9428c5279eec7fa88fe1))
* **deps-dev:** bump @babel/core from 7.11.1 to 7.11.4 ([#15](https://github.com/kunalnagar/jquery.peekABar/issues/15)) ([db85a0e](https://github.com/kunalnagar/jquery.peekABar/commit/db85a0e7decbe7e2465364fe956b735a18a5ede6))
* **deps-dev:** bump @babel/core from 7.5.4 to 7.11.0 ([#11](https://github.com/kunalnagar/jquery.peekABar/issues/11)) ([8ea1b83](https://github.com/kunalnagar/jquery.peekABar/commit/8ea1b832675dbd7804c6a486935e1bda2e8ff3e1))
* **deps-dev:** bump grunt from 1.2.1 to 1.3.0 ([#16](https://github.com/kunalnagar/jquery.peekABar/issues/16)) ([7be5f20](https://github.com/kunalnagar/jquery.peekABar/commit/7be5f20ad8f9336ccbd32120a0a80b73871f2ca5))
* Update PR limit ([f9613ce](https://github.com/kunalnagar/jquery.peekABar/commit/f9613ce53e8d00aeedcf9a9afc7dce7d3dd22dc4))
* **deps-dev:** bump @babel/preset-env from 7.5.4 to 7.11.0 ([#10](https://github.com/kunalnagar/jquery.peekABar/issues/10)) ([554baa2](https://github.com/kunalnagar/jquery.peekABar/commit/554baa20f276f34638e86bb62adab892e45f82a0))
* **deps-dev:** bump grunt-sass from 3.0.2 to 3.1.0 ([#12](https://github.com/kunalnagar/jquery.peekABar/issues/12)) ([4b57d00](https://github.com/kunalnagar/jquery.peekABar/commit/4b57d005795c9c3b60e13aea646d08f01445c726))
* Disable dependabot rebase ([63d4c62](https://github.com/kunalnagar/jquery.peekABar/commit/63d4c62920853df15acf83f5a04fdb3a120e9992))
* **deps-dev:** bump grunt from 1.0.4 to 1.2.1 ([#9](https://github.com/kunalnagar/jquery.peekABar/issues/9)) ([bd32de5](https://github.com/kunalnagar/jquery.peekABar/commit/bd32de5d5410fb1ab39baefba85238ef6a70efea))
* Integrate Dependabot ([#7](https://github.com/kunalnagar/jquery.peekABar/issues/7)) ([2d614fc](https://github.com/kunalnagar/jquery.peekABar/commit/2d614fc159209dd311125d28f3a8cf14fa854f96))
* Trigger gh-pages flow ([f3a7fcd](https://github.com/kunalnagar/jquery.peekABar/commit/f3a7fcddaf916f5091f6bee6897a1982e3b84ab0))
* Update demo ([00158a2](https://github.com/kunalnagar/jquery.peekABar/commit/00158a29ec5c6624d01d4a3174d588dc93d954fe))
