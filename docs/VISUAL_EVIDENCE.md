# BugSystem visual evidence

## Capture method

Run the repository's **Capture browser visual evidence** workflow manually from the `visual-portfolio/bugsystem-browser-demo` branch. It serves the checked-out static application, drives it with Playwright Chromium, and commits captures under `assets/screenshots/` on this branch only.

## Planned captures

| Asset | Actual state captured | Verification |
|---|---|---|
| `bugsystem-dashboard.png` | Dashboard after the application's own first-run demo seeding | Dashboard response succeeds and Kanban board is present |
| `bugsystem-created-issue.png` | Issue created through the real issue form and displayed by the real detail page | Form submission redirects to the created issue URL |

The issue created by automation exists only in the isolated browser context. It is not written to a server or user dataset.

## Authenticity boundary

These are browser captures of the repository's real HTML, CSS and JavaScript, not generated mockups. They demonstrate the browser prototype only. They do not establish multi-user operation, authentication, a server database, backup, or production readiness.

## Reproduction

The workflow installs Playwright Chromium, starts Python's static HTTP server, runs `.github/scripts/capture-visuals.mjs`, and stores the PNG files on the current feature branch. Review the generated images before merging README references.
