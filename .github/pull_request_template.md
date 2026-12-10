<!--
Notes for people and agents filling this in:
- Put a general summary of your changes in the Title above.
- Keep every heading below, in this order. Write "None" or "N/A" rather than deleting a section.
- Comments like this one don't render. Replace the placeholder text, keep or delete the comments.
- Write "How to test" so someone with only this PR and a clean checkout can repeat it and get the same result.
- Report what you actually ran. If you didn't run a check, say so under "Not verified"; don't tick its box.
- Tick a check box only after the check is green on this PR, or note why it's red or skipped.
-->

## Summary

<!-- One or two sentences: what this PR does, and the motivation: why it's needed and what problem it solves.
     This project only accepts pull requests related to open issues. If suggesting a new feature or change,
     discuss it in an issue first. If fixing a bug, the issue should describe it with steps to reproduce. -->

Closes #

## Changes

<!-- The notable changes, as a short list. Name files or areas a reviewer should look at first. -->

-

## How to test

<!-- Write this so a reviewer, a person or an agent, can repeat it exactly and get the same result.
     Start from a clean checkout of this branch. Give commands to copy, and pages with what they should show. -->

### Automated

<!-- Commands you ran, in order, and their result. Add others you ran. -->

```sh
npm ci
npm run dist        # result:
npm run lint        # result:
npm run docs        # result:
```

### Manual

<!-- Numbered steps: open this URL, do this, expect that. Include viewport and browser where it matters. -->

1. Open <!-- a page from Review links -->
2. <!-- action -->
3. Expect: <!-- result -->

### Environment

<!-- Node version (`node -v`), OS, browser(s), and whether this ran locally, in Docker, in a cloud session, or only in CI. -->

### Not verified

<!-- Anything you couldn't run or check, and why (no network, needs a real device, etc.). "None" if everything was verified. -->

## Review links

<!-- Paste the links a reviewer should open, with the specific pages. -->

- Review site: <!-- The "Build & deploy review site" check comments the URL on this PR once it finishes,
     https://review.digital.arizona.edu/arizona-bootstrap/<branch>/. Link the exact pages that changed. -->
- Visual regression report: <!-- Run the "Manual visual regression (before/after)" workflow with this PR's
     review site as after_url, and link the report from its run summary. Or "No visual changes". -->
- Before/after screenshots: <!-- for visual changes the report doesn't cover, e.g. hover, focus, or other viewports -->

## Accessibility

<!-- What you checked. Tick only what you actually did; write N/A for changes with no UI. -->

- [ ] Keyboard: every interactive element is reachable and usable, in a sensible order, with a visible focus style
- [ ] Screen reader: names, roles, and states are announced correctly (say which reader and browser)
- [ ] Color contrast meets WCAG 2.2 AA for text and UI, including hover, focus, and disabled states
- [ ] Works at 200% zoom and 320px width without loss of content (reflow)
- [ ] Respects `prefers-reduced-motion` for any animation or transition
- [ ] Docs examples use correct semantics and ARIA, so people copying them get accessible markup

## Browser compatibility

<!-- Supported browsers are set in .browserslistrc (Autoprefixer uses it) and follow Bootstrap's browser support.
     Tick the browsers you actually tested in, with versions. Write N/A for changes with no UI. -->

- [ ] Chrome <!-- version -->
- [ ] Firefox <!-- version -->
- [ ] Safari on macOS <!-- version -->
- [ ] Edge <!-- version -->
- [ ] Safari on iOS <!-- version, real device or simulator -->
- [ ] Chrome on Android <!-- version, real device or emulator -->
- [ ] New CSS features or JS APIs are supported by every browser in .browserslistrc (checked on caniuse.com or MDN), or have a fallback or `@supports` guard
- [ ] Browser-specific code (vendor prefixes, hacks, workarounds) is noted here with the reason:

### Layout and direction

- [ ] Responsive: checked at the Bootstrap breakpoints that matter (xs, sm, md, lg, xl, xxl)
- [ ] RTL: checked an RTL example page (e.g. examples/album-rtl), if the change touches layout, spacing, or direction
- [ ] Bootstrap: doesn't break documented Bootstrap markup or JS APIs

## Impact

<!-- Arizona Bootstrap comes first: Bootstrap alignment, then who downstream is affected. -->

- [ ] Follows Bootstrap's own conventions (Sass API, utilities, component markup); any departure is explained above
- [ ] Changes compiled CSS or JS in `dist/`
- [ ] Renames or removes classes, variables, or markup that sites may rely on (breaking or visual change)
- [ ] Affects **Arizona Quickstart** (az-digital/az_quickstart): linked an az_quickstart issue or PR, or explained why none is needed
- [ ] Affects the **Arizona Digital Design System** (az-digital/design): its `components-html` markup or `patches/` need matching changes
- [ ] Changes **design tokens**: the change was made in az-digital/design first and `scss/_design-tokens*.scss` copied from it, not edited by hand
- [ ] Should be backported to `2.x` (see "Triggering a Patch Release for Version 2.x" in RELEASES.md)

### Release notes

<!-- For changes consumers will notice: a short note for the release, with how to use or migrate. "None" otherwise. -->

## Types of changes

<!-- Tick every box that applies. The highest level ticked is the release this change needs,
     following RELEASES.md. Unsure? Tick "Other or unknown" and say why above. -->

### Arizona Bootstrap build artifacts (CSS, JavaScript, docs)
- **Patch release changes**
   - [ ] Bug fix
   - [ ] Accessibility, performance, or security improvement
   - [ ] Code change to satisfy automated linting checks
   - [ ] Documentation clarification
   - [ ] Critical institutional link or brand change
   - [ ] Adding or updating an experimental feature
- **Minor release changes**
   - [ ] New feature (component, utility, variable, or option)
   - [ ] Change to behavior that existing sites might rely on
   - [ ] Change that risks regressions
   - [ ] Non-critical institutional link or brand change
   - [ ] Risky or disruptive cleanup to comply with coding standards
   - [ ] Tracking a significant upstream Bootstrap update
   - [ ] Promoting an experimental feature to stable
- **Major release changes**
   - [ ] Incompatible change to the CSS or JavaScript (e.g. removed classes or variables, a new Bootstrap major version)
- **Other or unknown**
   - [ ] Other or unknown

### Development dependencies and tooling
- **Patch release changes**
   - [ ] Version bump that dependabot suggests
   - [ ] Change matching minor upstream Bootstrap maintenance
   - [ ] Minor improvement to local development or CI
- **Minor release changes**
   - [ ] Significant refactoring of the build environment
   - [ ] Major change to CI configuration (such as GitHub Actions)
- **Other or unknown**
   - [ ] Other or unknown

## Checks

<!-- Names match the Checks tab. Note anything red, skipped, or expected to fail, with the reason. -->

- [ ] **Check code for linting errors**: CSS & SCSS (Stylelint), unused SCSS variables (fusv), JavaScript (ESLint)
- [ ] **Build & deploy review site**: the review site built, and I checked the change on it
- [ ] **Manual visual regression (before/after)**: run against this PR's review site. Every diff is intended and explained above, or N/A

## Checklist

<!-- If you're unsure about any of these, don't hesitate to ask. We're here to help! -->

- [ ] My code follows the code style of this project.
- [ ] I updated the docs for any change to components, classes, or variables.
- [ ] I added or updated tests where it makes sense.
- [ ] I have read the **CONTRIBUTING** document.
