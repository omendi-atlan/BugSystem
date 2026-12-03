# Contributing

## Workflow
1. Create an issue describing the change and acceptance criteria.
2. Create a short-lived branch: `feature/<short-name>` or `fix/<short-name>`.
3. Keep commits focused and use conventional prefixes (`feat:`, `fix:`, `docs:`, `test:`, `chore:`).
4. Run `npm test` and manually verify affected browser workflows.
5. Open a pull request with summary, screenshots where relevant, test evidence and known risks.
6. Request review before merging.

## Engineering expectations
- Preserve existing user data and storage compatibility unless a migration is explicitly documented.
- Do not add secrets or real personal data.
- Validate all input at the trust boundary.
- Escape untrusted content before HTML insertion; prefer DOM `textContent`.
- Update docs and tests alongside behavior changes.
