/* BugSystem domain storage.
 * Prototype adapter: browser localStorage only. Replace with an API repository
 * before enabling multi-user or production use.
 */
"use strict";

const STORAGE_KEYS = Object.freeze({
  people: "bt_people",
  projects: "bt_projects",
  bugs: "bt_bugs",
});

function _getList(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error("Stored data is not a list.");
    return parsed;
  } catch (error) {
    console.error(`BugSystem could not read ${key}.`, error);
    throw new Error(`Stored ${key.replace("bt_", "")} data is invalid. Export or reset the affected browser data before continuing.`);
  }
}

function _saveList(key, list) {
  if (!Array.isArray(list)) throw new TypeError("Storage value must be an array.");
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch (error) {
    if (error && error.name === "QuotaExceededError") {
      throw new Error("Browser storage is full. Export your data or remove unused records.");
    }
    throw new Error("Could not save data to this browser. Check storage permissions and try again.");
  }
}

function _makeId(prefix) {
  const randomPart = typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  return `${prefix}_${randomPart}`;
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function _required(value, label, max = 200) {
  const clean = String(value ?? "").trim();
  if (!clean) throw new Error(`${label} is required.`);
  if (clean.length > max) throw new Error(`${label} must be ${max} characters or fewer.`);
  return clean;
}

function getAllPeople() { return _getList(STORAGE_KEYS.people); }
function findPerson(id) { return getAllPeople().find((person) => person.id === id) || null; }

function createPerson(name, surname, email, username) {
  const people = getAllPeople();
  const cleanName = _required(name, "First name", 80);
  const cleanSurname = _required(surname, "Surname", 80);
  const cleanEmail = _required(email, "Email", 254).toLowerCase();
  const cleanUsername = _required(username, "Username", 40).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) throw new Error("Enter a valid email address.");
  if (!/^[a-z0-9._-]+$/.test(cleanUsername)) throw new Error("Username may contain lowercase letters, numbers, dots, underscores and hyphens.");
  if (people.some((person) => person.username?.toLowerCase() === cleanUsername)) {
    throw new Error(`Username "${cleanUsername}" is already in use.`);
  }
  if (people.some((person) => person.email?.toLowerCase() === cleanEmail)) {
    throw new Error("That email address is already registered.");
  }
  const person = { id: _makeId("person"), name: cleanName, surname: cleanSurname, email: cleanEmail, username: cleanUsername };
  people.push(person);
  _saveList(STORAGE_KEYS.people, people);
  return person;
}

function deletePerson(id) {
  const linked = getAllBugs().some((bug) => bug.identifiedBy === id || bug.assignedTo === id);
  if (linked) throw new Error("This person is linked to one or more issues. Reassign or remove those references before deleting the person.");
  _saveList(STORAGE_KEYS.people, getAllPeople().filter((person) => person.id !== id));
}

function getAllProjects() { return _getList(STORAGE_KEYS.projects); }
function findProject(id) { return getAllProjects().find((project) => project.id === id) || null; }

function createProject(name) {
  const projects = getAllProjects();
  const cleanName = _required(name, "Project name", 100);
  if (projects.some((project) => project.name?.trim().toLowerCase() === cleanName.toLowerCase())) {
    throw new Error("A project with that name already exists.");
  }
  const project = { id: _makeId("project"), name: cleanName };
  projects.push(project);
  _saveList(STORAGE_KEYS.projects, projects);
  return project;
}

function deleteProject(id) {
  if (getAllBugs().some((bug) => bug.projectId === id)) {
    throw new Error("This project contains linked issues. Reassign or delete those issues before deleting the project.");
  }
  _saveList(STORAGE_KEYS.projects, getAllProjects().filter((project) => project.id !== id));
}

function getAllBugs() { return _getList(STORAGE_KEYS.bugs); }
function findBug(id) { return getAllBugs().find((bug) => bug.id === id) || null; }

function createBug(data = {}) {
  const bugs = getAllBugs();
  const summary = _required(data.summary, "Issue summary", 120);
  const validStatuses = ["open", "in-progress", "resolved", "closed", "overdue"];
  const validPriorities = ["low", "medium", "high", "critical"];
  const status = data.status || "open";
  const priority = data.priority || "medium";
  if (!validStatuses.includes(status)) throw new Error("Select a valid issue status.");
  if (!validPriorities.includes(priority)) throw new Error("Select a valid issue priority.");
  if (data.identifiedBy && !findPerson(data.identifiedBy)) throw new Error("The selected reporter no longer exists.");
  if (data.assignedTo && !findPerson(data.assignedTo)) throw new Error("The selected assignee no longer exists.");
  if (data.projectId && !findProject(data.projectId)) throw new Error("The selected project no longer exists.");
  if (data.targetResolutionDate && data.dateIdentified && data.targetResolutionDate < data.dateIdentified) {
    throw new Error("Target resolution date cannot be earlier than the date identified.");
  }
  const now = new Date().toISOString();
  const bug = {
    id: _makeId("bug"), summary,
    description: String(data.description || "").trim(),
    identifiedBy: data.identifiedBy || null,
    dateIdentified: data.dateIdentified || now.slice(0, 10),
    projectId: data.projectId || null,
    assignedTo: data.assignedTo || null,
    status, priority,
    targetResolutionDate: data.targetResolutionDate || null,
    actualResolutionDate: data.actualResolutionDate || null,
    resolutionSummary: String(data.resolutionSummary || "").trim(),
    createdAt: now, updatedAt: now,
  };
  bugs.push(bug);
  _saveList(STORAGE_KEYS.bugs, bugs);
  return bug;
}

function updateBug(id, changes = {}) {
  const bugs = getAllBugs();
  const index = bugs.findIndex((bug) => bug.id === id);
  if (index === -1) throw new Error(`Issue not found: ${id}`);
  const current = bugs[index];
  const next = { ...current, ...changes, id: current.id, updatedAt: new Date().toISOString() };
  next.summary = _required(next.summary, "Issue summary", 120);
  const validStatuses = ["open", "in-progress", "resolved", "closed", "overdue"];
  const validPriorities = ["low", "medium", "high", "critical"];
  if (!validStatuses.includes(next.status)) throw new Error("Select a valid issue status.");
  if (!validPriorities.includes(next.priority)) throw new Error("Select a valid issue priority.");
  if (next.identifiedBy && !findPerson(next.identifiedBy)) throw new Error("The selected reporter no longer exists.");
  if (next.assignedTo && !findPerson(next.assignedTo)) throw new Error("The selected assignee no longer exists.");
  if (next.projectId && !findProject(next.projectId)) throw new Error("The selected project no longer exists.");
  if (next.targetResolutionDate && next.dateIdentified && next.targetResolutionDate < next.dateIdentified) {
    throw new Error("Target resolution date cannot be earlier than the date identified.");
  }
  bugs[index] = next;
  _saveList(STORAGE_KEYS.bugs, bugs);
  return next;
}

function deleteBug(id) {
  _saveList(STORAGE_KEYS.bugs, getAllBugs().filter((bug) => bug.id !== id));
}

/* Seed only generic demonstration records. No real team member details. */
const SEED_VERSION = "6";
function _seed() {
  if (localStorage.getItem("bt_seeded") === SEED_VERSION) return;
  if (getAllPeople().length === 0) {
    _saveList(STORAGE_KEYS.people, [
      { id: "person_demo_1", name: "Alex", surname: "Morgan", email: "alex@example.test", username: "alex_m" },
      { id: "person_demo_2", name: "Jordan", surname: "Taylor", email: "jordan@example.test", username: "jordan_t" },
      { id: "person_demo_3", name: "Sam", surname: "Reed", email: "sam@example.test", username: "sam_r" }
    ]);
  }
  if (getAllProjects().length === 0) {
    _saveList(STORAGE_KEYS.projects, [
      { id: "project_demo_1", name: "Customer Portal" },
      { id: "project_demo_2", name: "Commerce Platform" }
    ]);
  }
  if (getAllBugs().length === 0) {
    const people = getAllPeople();
    const projects = getAllProjects();
    const today = new Date().toISOString().slice(0, 10);
    _saveList(STORAGE_KEYS.bugs, [
      { id: "bug_demo_1", summary: "Password reset email is delayed", description: "Demonstration issue for the customer portal workflow.", identifiedBy: people[0]?.id || null, dateIdentified: today, projectId: projects[0]?.id || null, assignedTo: people[1]?.id || null, status: "open", priority: "high", targetResolutionDate: null, actualResolutionDate: null, resolutionSummary: "" },
      { id: "bug_demo_2", summary: "Product filter does not retain selection", description: "Demonstration issue for the commerce catalogue workflow.", identifiedBy: people[1]?.id || null, dateIdentified: today, projectId: projects[1]?.id || null, assignedTo: people[2]?.id || null, status: "in-progress", priority: "medium", targetResolutionDate: null, actualResolutionDate: null, resolutionSummary: "" }
    ]);
  }
  localStorage.setItem("bt_seeded", SEED_VERSION);
}
_seed();
