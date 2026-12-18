# Chibi

Chibi is a UI component library for building complex multi-step forms.

[Demo website](https://aphrodite-chibi.web.app) | [Storybook gallery](https://aphrodite-chibi-storybook.web.app) | [Comparison table](https://aphrodite-chibi.web.app/docs/comparison-table.html) | [Playwright burndown](https://aphrodite-chibi.web.app/docs/cypress-to-playwright-burndown.html) | [Figma designs](FIGMA-DESIGNS.md)

## Project Structure

```text
/ root/
├── playwright/
├── public/
├── skills/
├── snapshots/
│   └── ci/
│   └── local/
├── src/
│   └── components/
│   └── forms/
│   └── helpers/
│   └── layouts/
│   └── mvp/
│   └── pages/index.astro (🏁 Entry point)
│   └── state/
│   └── styles/
└── package.json

```

Here is an explanation of the main folders:

1. **📦 Components:** The UI components of Chibi. Each folder contains a React TypeScript file, a Storybook file, and at least one CSS file. If the folder contains more than one CSS file, the name explains how the component styles are divided into layout, state, design, or any unique case scenarios.
1. **📋 Forms:** Example folders showing how each component behaves inside a form.
1. **🧑‍💻 Helpers:** Scripts designed to smooth the integration between Chibi UI with Formisch and Valibot.
1. **🏦 MVP:** Minimum Viable Product (demos) for the Consumer, Business, and Mortgage landing applcations.
1. **📑 Pages:** Astro pages for accessing the examples of forms in action.
1. **📸 Snapshots:** The screenshots Playwright compares the component tests against, split into `local/` for our computers and `ci/` for the CI. See [Updating screenshots](#updating-screenshots) for how to update them.

## Terminal commands

All commands are run from the root of the project:

| Command              | Action                                                |
| :------------------- | :---------------------------------------------------- |
| `pn install`         | Installs dependencies                                 |
| `pn dev`             | Starts local dev server at `localhost:4321`           |
| `pn format`          | Format all files using Oxfmt                          |
| `pn lint`            | Lint all files using Oxlint                           |
| `pn playwright --ui` | Run component tests using Playwright UI mode          |
| `pn storybook`       | Preview components using Storybook                    |
| `pn test`            | Run unit tests using Vitest                           |
| `pn type:check`      | Check TypeScript types using tsc                      |
| `pn super-update`    | Update project dependencies and GitHub Action plugins |

## Updating screenshots

Playwright compares each component test against a saved screenshot. The screenshots are kept in two folders because the CI renders pixels slightly differently than our computers:

- `snapshots/local/`: Compared when running Playwright on your computer.
- `snapshots/ci/`: Compared by the CI on every pull request.

When a change is meant to alter how something looks, update both folders in the same pull request:

1. **Local:** Run `pn playwright --update-snapshots` and commit the changed files in `snapshots/local/`.
1. **CI:** On GitHub, go to **Actions → Update CI screenshots → Run workflow** and pick your branch.
1. When the run finishes, download the `ci-screenshots` artifact from the bottom of the run page.
1. Unzip it into `snapshots/ci/`, replacing the old files, and commit them.

If the CI fails on screenshots you didn't mean to change, don't update them: The failure is a visual change that needs fixing.

Testing the firebase-tools cache change: attempt 3
