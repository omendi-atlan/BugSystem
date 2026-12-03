# Product Requirements

## Product objective
Provide a simple issue register for small teams to record software defects, assign responsibility, group issues by project and monitor progress.

## User roles (proposed; not implemented)
- **Administrator:** manages users, projects and configuration.
- **Project manager:** manages project issues and assignments.
- **Contributor:** views assigned issues and updates permitted fields.
- **Reporter:** submits issues and views permitted records.

## Functional requirements

| ID | Requirement | Current state |
|---|---|---|
| FR-01 | Display issues grouped by workflow status | Implemented |
| FR-02 | Create an issue with summary, description, reporter, assignee, project, status and priority | Implemented with client-side validation |
| FR-03 | View issue details | Implemented |
| FR-04 | Edit issue fields | Implemented |
| FR-05 | Delete an issue after confirmation | Implemented |
| FR-06 | Create and list people | Implemented |
| FR-07 | Prevent duplicate usernames and email addresses | Implemented in local storage layer |
| FR-08 | Create and list projects | Implemented |
| FR-09 | Prevent deletion of referenced people/projects | Implemented in local storage layer |
| FR-10 | Persist data between page reloads in the same browser/origin | Implemented |
| FR-11 | Synchronise data across users/devices | Not implemented |
| FR-12 | Authenticate users and enforce roles | Not implemented |
| FR-13 | Maintain an immutable audit history | Not implemented |
| FR-14 | Upload issue attachments | Not implemented |
| FR-15 | Export and restore datasets | Not implemented |

## Non-functional requirements for outsourced delivery
- Maintainable, documented source code and consistent naming.
- Responsive layout for mobile, tablet and desktop.
- Accessible forms, labels, keyboard navigation and visible focus states.
- Server-side validation and authorisation in the production architecture.
- Automated unit, integration and end-to-end testing.
- HTTPS-only deployment, managed secrets, backups and monitoring.
- Documented deployment, rollback, support and incident procedures.

## Assumptions
The supplied application is the baseline. No external API, database, hosting account, authentication provider, branding guide or formal service-level agreement was supplied. These decisions require stakeholder approval before production implementation.
