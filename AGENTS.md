# AGENTS.md

Guidance for AI coding agents working in this repository. It is
tool-agnostic. Human contributors should start with
[CONTRIBUTING.md](./CONTRIBUTING.md); this file adds what an agent needs to
work safely here.

## What this repository is

Arizona Bootstrap (AZBS) is the University of Arizona's customization of
[Bootstrap](https://getbootstrap.com/). It compiles Sass and JavaScript source
into static CSS and JS, and it has a Hugo documentation site.

- `scss/`: Sass source. The entry file is `scss/arizona-bootstrap.scss`.
- `js/src/`: JavaScript source for the Arizona-specific plugins.
- `site/`: Hugo docs site. Content is in `site/content/docs/<docs version>/`.
- `build/`: build helpers (Rollup, PostCSS, SRI, SVG minification).
- `scripts/`: shell scripts for the Docker build image and CI.
- `tests/`: Playwright visual regression tests that compare two deployed
  review sites.

Arizona Quickstart (the University's Drupal distribution) and many other
sites load AZBS from the Arizona Digital CDN. A change to a class, variable
or behavior affects all of those sites after release. Treat a rename or
removal as a breaking change (see [Deprecations](#deprecations)).

## Branches

- `main`: Arizona Bootstrap 5, based on upstream Bootstrap 5.
- `2.x`: Arizona Bootstrap 2, based on upstream Bootstrap 4. It gets only
  bug fixes, security updates and critical changes. Make a fix on `main`
  first, and backport it to `2.x` only if it applies there. Do not apply 5.x
  code or docs to `2.x` without checking.
- `5.x.x` release branches (for example `5.4.x`): used while a release is in
  development. Base your branch on the release branch only if the issue's
  milestone uses one. Otherwise, use `main`.

Name a branch after its issue, for example `issue/123`.

## Build, lint and test

The supported build runs in Docker, in the same image that CI uses
(`Dockerfile`, `.github/workflows/review-site.yml`). Use it to avoid
differences from local Node or Hugo versions.

Build the image and serve the docs at `http://localhost:9001`:

```sh
scripts/build-container.sh
```

This script runs the container with `-t -i` and stays in the foreground. It
fails without an interactive terminal, and it can still exit with status 0.
If you run commands without a terminal, use the script only to build the
image, and then start the server yourself:

```sh
docker run --rm -p 9001:9001 -v "$(pwd)":/arizona-bootstrap-source az-nodejs-ephemeral:latest npm run docs-develop
```

Run the same lint as CI:

```sh
docker run --rm -v "$(pwd)":/arizona-bootstrap-source az-nodejs-ephemeral:latest lint
```

Run one npm script in the container:

```sh
docker run --rm -v "$(pwd)":/arizona-bootstrap-source az-nodejs-ephemeral:latest sh -c 'copy-npm-config && npm run css-compile'
```

The `az-nodejs-ephemeral:latest` tag points to the image that was built
last. If `package.json` or `package-lock.json` changed, run
`scripts/build-container.sh` again first.

Without Docker, use npm directly:

- `npm run dist`: build CSS and JS into `dist/`.
- `npm run lint`: lint Sass and JavaScript.
- `npm run docs-build`: build the docs site into `_site/`.
- `npm test`: lint, build, build the docs and check the docs (the full CI
  check).

## Generated files

- `dist/` and `js/dist/` are build output. They are in `.gitignore` but are
  force-tracked, because CI commits them on pushes to `main` and `2.x`. Do not
  commit changes to them in a pull request.
- `_site/`, `resources/` and `hugo.yml` are generated and ignored.
- A local build changes `dist/`, `js/dist/` and sometimes `package-lock.json`.
  Before you commit, run `git status`, and restore the generated paths:
  `git checkout -- dist/ js/dist/ package-lock.json`. If `package-lock.json`
  had real changes before the build, keep them.
- `scss/_design-tokens.scss` is copied from
  [az-digital/design](https://github.com/az-digital/design). Do not edit it.
  Change token values in the design repository, and copy the file again.

## Sass conventions

- The source uses `@import`, the same as upstream Bootstrap 5. Do not convert
  files to `@use` / `@forward`.
- Keep the import order in `scss/arizona-bootstrap.scss`. Upstream functions
  come first, then design tokens, AZBS variables, overrides of upstream
  variables, and upstream variables. Upstream components and AZBS custom files
  follow.
- Put new Arizona-specific styles in `scss/custom/`. Put changes to upstream
  Bootstrap components in `scss/override/`. Do not edit files in
  `node_modules/bootstrap`.
- Use design token variables (`$az-…`) for brand values, not hard-coded
  colors or sizes.

## Deprecations

Quickstart and other sites use AZBS class names and variables in saved
content. Do not remove or rename a public class, variable or custom property
in one step.

- Keep the old name as a deprecated alias in `scss/deprecated/`. For example,
  the brand color renames (such as `midnight` to `tinta`) use
  `$deprecated-color-names` and `scss/deprecated/_colors.scss`.
- In the docs, list the old and new names on
  `site/content/docs/<docs version>/backwards-compatibility.md`, and mark the
  change with the `deprecated-in` shortcode.
- Remove deprecated aliases only in a major release. See
  [RELEASES.md](./RELEASES.md) for what each release type can contain.

## Docs

- The docs use Hugo. Content is Markdown in `site/content/docs/`, and
  shortcodes are in `site/layouts/shortcodes/` (for example `example`,
  `callout`, `added-in`, `deprecated-in`, `scss-docs`).
- Update the docs in the same pull request as a change to a class, variable
  or component.

## Pull requests

- Link the issue in the description, for example `Closes #123`.
- Do not change the `version` in `package.json`. Only the release workflow
  changes it.
- CI lints the code and deploys a review site for each pull request, at
  `https://review.digital.arizona.edu/arizona-bootstrap/<branch name>`.
- This repository is public. Do not put sensitive or internal information in
  code, commits, issues or pull requests.
