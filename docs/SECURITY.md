# Security Notes

## Current risk classification
This project is a browser-only prototype and must not be used to store confidential, regulated, customer or employee data.

## Implemented defensive measures
- Client-side validation for required fields and supported enum values.
- Reference checks for people and projects.
- Deletion safeguards for referenced records.
- HTML escaping helper used in the dashboard and people/project table rendering.
- Generic demo identities use reserved `.test` email addresses.

## Not implemented
- Authentication, authorisation or role-based access control.
- Server-side validation or API security.
- Encryption at rest or in transit beyond the hosting layer.
- Central audit logs, security monitoring or rate limiting.
- Secure attachment scanning/storage.
- Backup, restore or disaster recovery.

## Production requirements
Before production use, implement server-side access control on every resource, validated API schemas, parameterised database access, CSRF protections where applicable, secure cookies/session handling, content security policy, HTTPS, dependency scanning, secret management, audit logging, backup/restore tests and a privacy/data-retention review.

Report security concerns privately to the system owner. Do not publish exploit details or real personal data in public issues.
