# BugSystem

**Issue tracking and project coordination — browser prototype**

BugSystem is a lightweight issue-tracking application for recording defects, assigning ownership, organising work by project, and tracking issue status through a Kanban-style dashboard.

## See the application

The following images were captured by running this repository's actual HTML, CSS and JavaScript in Chromium. The issue detail capture follows a real submission through the issue form.

![BugSystem Kanban dashboard showing the Backlog, Ready, In Progress and Done columns](assets/screenshots/bugsystem-dashboard.png)

*The browser-based Kanban dashboard, populated with the repository's first-run demonstration records.*

![BugSystem issue detail page after creating an issue through the application form](assets/screenshots/bugsystem-created-issue.png)

*A demonstration issue created through the real form and displayed by the application's issue detail page. The capture uses an isolated browser context.*

See [visual evidence provenance and reproduction](docs/VISUAL_EVIDENCE.md) for the capture workflow and limitations.

> **Current delivery classification:** functional browser prototype / technical demonstration. It is not a secure multi-user production service. Data is stored in the current browser's `localStorage`; there is no authentication, server API, central database, backup service, or role-based access control.

## Product capabilities

- Kanban dashboard with Backlog, Ready, In Progress and Done columns
- Create, inspect, edit and delete issue records
- Track issue summary, description, reporter, assignee, project, priority, status and target date
- Manage people and projects
- Persist records in browser local storage
- Generic demonstration records for first-run evaluation

## Quick start

### Requirements
- A modern evergreen browser
- Python 3.10+ **or** Node.js 18+ (only to serve the static files locally)

### Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000/ and select `index.html` if the server does not resolve the directory index automatically.

Alternatively, use the VS Code Live Server extension.

## Repository structure

```text
.
├── index.html
├── create-issue.html
├── view-issue.html
├── people.html
├── projects.html
├── storage.js
├── style.css
├── docs/
└── tests/
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Product requirements](docs/PRODUCT_REQUIREMENTS.md)
- [Acceptance criteria](docs/ACCEPTANCE_CRITERIA.md)
- [QA and test plan](docs/QA_AND_TEST_PLAN.md)
- [Security considerations](docs/SECURITY.md)
- [Deployment plan](docs/DEPLOYMENT.md)
- [Handover checklist](docs/HANDOVER.md)
- [Contributing](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)

## Quality and security

The storage layer validates required values, enumerated status/priority values, and referenced people/projects. It prevents deletion of people or projects while issues still reference them. User-controlled text is escaped in the dashboard and directory templates.

These safeguards reduce common prototype risks but do not replace server-side validation, authentication, authorisation, secure session management, audit logging, or a production database.

## Current limitations

- Browser-local storage only; data is not shared between users or devices.
- No authentication, authorisation, or role-based access control.
- No central database, backup, or restore service.
- Browser-based end-to-end tests and accessibility checks remain outstanding.
- No open-source licence has been assigned. Confirm ownership and licensing rights before public distribution or commercial reuse.

See [HANDOVER.md](docs/HANDOVER.md) for the recommended next steps.
