# Architecture

## Current architecture

BugSystem is a multi-page static web application. Each HTML page owns its page-level rendering and event handlers. `style.css` supplies shared presentation. `storage.js` exposes domain operations and acts as a browser persistence adapter.

```text
Browser
  ├── index.html             Dashboard / Kanban
  ├── create-issue.html      Create issue form
  ├── view-issue.html        Issue detail / edit / delete
  ├── people.html            People CRUD
  ├── projects.html          Project CRUD
  ├── style.css              Shared styling
  └── storage.js             Domain operations
         └── window.localStorage
```

## Entities

### Person
- `id` — stable identifier
- `name`, `surname`
- `email`
- `username` — unique within the local dataset

### Project
- `id`
- `name` — unique within the local dataset

### Issue
- `id`
- `summary`, `description`
- `identifiedBy` — optional Person ID
- `assignedTo` — optional Person ID
- `projectId` — optional Project ID
- `dateIdentified`, `targetResolutionDate`, `actualResolutionDate`
- `status` — `open`, `in-progress`, `resolved`, `closed`, `overdue`
- `priority` — `low`, `medium`, `high`, `critical`
- `resolutionSummary`
- `createdAt`, `updatedAt` — present for newly created/updated records

## Relationships
- One Person may report many issues.
- One Person may be assigned many issues.
- One Project may contain many issues.
- An issue may be unassigned or not associated with a project.
- Current deletion rules block deletion of people/projects while referenced by an issue.

## Boundaries and constraints
The browser storage adapter is not a backend. Records are isolated by browser profile and origin. There is no concurrent-write coordination, central source of truth, access control or server-side trust boundary.

## Recommended target architecture for a commercial release
```text
Web client
   │ HTTPS
   ▼
Backend API ─── Authentication / Authorisation
   │
   ├── Relational database (PostgreSQL)
   ├── Object storage (attachments)
   ├── Notification worker (email/in-app)
   ├── Audit event store
   └── Observability (logs, metrics, traces)
```

A future implementation should use schema migrations, API contract tests, server-side validation, structured audit events, secrets management, automated backups and environment-specific configuration. Do not treat the target architecture as implemented in this prototype.
