const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const store = new Map();
const localStorage = {
  getItem: (key) => store.has(key) ? store.get(key) : null,
  setItem: (key, value) => store.set(key, String(value)),
  removeItem: (key) => store.delete(key),
};
const context = vm.createContext({ localStorage, console, Date, Math, crypto: undefined });
const source = fs.readFileSync(path.join(__dirname, "..", "storage.js"), "utf8");
vm.runInContext(source, context);

test("seed data is generic and domain lists are available", () => {
  assert.ok(context.getAllPeople().length >= 1);
  assert.ok(context.getAllProjects().length >= 1);
  assert.ok(context.getAllBugs().length >= 1);
  assert.ok(context.getAllPeople().every((p) => p.email.endsWith(".test")));
});

test("rejects blank issue summary", () => {
  assert.throws(() => context.createBug({ summary: "  " }), /Issue summary is required/);
});

test("rejects unsupported status and priority", () => {
  assert.throws(() => context.createBug({ summary: "Test", status: "unknown" }), /valid issue status/);
  assert.throws(() => context.createBug({ summary: "Test", priority: "urgent" }), /valid issue priority/);
});

test("rejects unsupported status and priority when updating an issue", () => {
  const bug = context.getAllBugs()[0];
  assert.throws(() => context.updateBug(bug.id, { status: "unknown" }), /valid issue status/);
  assert.throws(() => context.updateBug(bug.id, { priority: "urgent" }), /valid issue priority/);
});

test("rejects duplicate usernames and emails", () => {
  assert.throws(() => context.createPerson("Test", "User", "alex@example.test", "different"), /email address is already registered/);
  assert.throws(() => context.createPerson("Test", "User", "new@example.test", "ALEX_M"), /already in use/);
});

test("prevents deleting referenced people and projects", () => {
  const bug = context.getAllBugs()[0];
  assert.throws(() => context.deletePerson(bug.assignedTo), /linked to one or more issues/);
  assert.throws(() => context.deleteProject(bug.projectId), /contains linked issues/);
});

test("escapes HTML metacharacters", () => {
  assert.equal(context.escapeHTML(`<script>"x"&'y'</script>`), "&lt;script&gt;&quot;x&quot;&amp;&#39;y&#39;&lt;/script&gt;");
});
