# Acceptance Criteria

A delivery is accepted only when the relevant criteria are demonstrated in the target environment.

| ID | Acceptance criterion | Evidence |
|---|---|---|
| AC-01 | Dashboard loads and renders all known issues in the correct status columns | Browser test / screenshot |
| AC-02 | User can create an issue with a valid summary and selected references | New record visible on dashboard |
| AC-03 | Missing summary and invalid enum values are rejected | Validation test |
| AC-04 | User can open an issue and see its saved details | Detail page |
| AC-05 | User can edit an issue and changes persist after reload | Edit / reload test |
| AC-06 | User can delete an issue after confirmation | Issue absent after reload |
| AC-07 | Duplicate username and email are rejected | People form test |
| AC-08 | Duplicate project name is rejected | Projects form test |
| AC-09 | Referenced people/projects cannot be deleted | Relationship validation test |
| AC-10 | User-entered HTML is rendered as text, not executable markup, in hardened templates | XSS regression test |
| AC-11 | Layout remains usable at 360px, 768px and desktop widths | Responsive test |
| AC-12 | A new operator can follow setup instructions without developer intervention | Handover walkthrough |

## Release gate
The current package is a prototype handover baseline. Production acceptance additionally requires approved hosting, backend/API, database, authentication, access-control, backup, monitoring, security and privacy requirements. Those capabilities are not claimed as delivered.
