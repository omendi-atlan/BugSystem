# QA and Test Plan

## Test levels
1. **Unit:** storage/domain validation and relationship rules.
2. **Integration:** page forms calling storage operations and refreshing the UI.
3. **End-to-end:** create, edit, assign, resolve and delete an issue.
4. **Compatibility:** current Chrome, Edge, Firefox and Safari.
5. **Responsive:** 360px mobile, 768px tablet and desktop.
6. **Security:** stored/reflected XSS, invalid input, malformed local storage and browser quota handling.
7. **Accessibility:** keyboard-only navigation, labels, focus visibility, contrast and semantic structure.

## Local test command
Node.js 18+:

```bash
npm test
```

The automated storage tests use Node's built-in test runner and a lightweight localStorage shim. Browser UI and cross-browser tests remain manual until a browser automation framework is selected.

## Minimum regression scenarios
- Empty, valid, invalid and oversized issue summaries.
- Invalid status and priority values.
- Missing or stale reporter, assignee and project references.
- Duplicate usernames, emails and project names.
- Attempt to delete referenced people and projects.
- Corrupt JSON in browser storage.
- Storage quota failure.
- User-supplied strings containing `<script>`, quotes and HTML attributes.
- Navigation with missing and unknown issue IDs.
- Refresh after each create/update/delete action.

## Evidence required for release
Attach test run output, browser/version matrix, screenshots of key workflows, known-defect register and signed acceptance record.
