const STORAGE_KEY = "opspulse-state-v1";

const priorityForm = document.getElementById("priorityForm");
const escalationForm = document.getElementById("escalationForm");
const priorityList = document.getElementById("priorityList");
const escalationList = document.getElementById("escalationList");
const stats = document.getElementById("stats");
const clearDataBtn = document.getElementById("clearDataBtn");
const saveBriefBtn = document.getElementById("saveBriefBtn");
const dailyBrief = document.getElementById("dailyBrief");

const initialState = {
  priorities: [
    {
      id: crypto.randomUUID(),
      title: "Ship onboarding automation",
      owner: "Avery",
      status: "In Progress",
      dueDate: "2026-04-03",
    },
    {
      id: crypto.randomUUID(),
      title: "Prepare board KPI pack",
      owner: "Jordan",
      status: "Not Started",
      dueDate: "2026-04-08",
    },
  ],
  escalations: [
    {
      id: crypto.randomUUID(),
      customer: "Northstar Health",
      issue: "Data import timeout during peak hours",
      severity: "High",
      createdAt: new Date().toISOString(),
    },
  ],
  dailyBrief: "",
};

let state = loadState();

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return structuredClone(initialState);
  try {
    return JSON.parse(raw);
  } catch {
    return structuredClone(initialState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function render() {
  renderPriorities();
  renderEscalations();
  renderStats();
  dailyBrief.value = state.dailyBrief || "";
  saveState();
}

function renderPriorities() {
  priorityList.innerHTML = "";
  state.priorities.forEach((priority) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <strong>${priority.title}</strong>
        <div>${priority.owner} • Due ${priority.dueDate}</div>
      </div>
      <span class="pill">${priority.status}</span>
    `;
    li.title = "Click to cycle status";
    li.addEventListener("click", () => {
      const order = ["Not Started", "In Progress", "Blocked", "Done"];
      const index = order.indexOf(priority.status);
      priority.status = order[(index + 1) % order.length];
      render();
    });
    priorityList.appendChild(li);
  });
}

function renderEscalations() {
  escalationList.innerHTML = "";
  state.escalations.forEach((esc) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <strong>${esc.customer}</strong>
        <div>${esc.issue}</div>
      </div>
      <span class="pill">${esc.severity}</span>
    `;
    escalationList.appendChild(li);
  });
}

function renderStats() {
  const activePriorities = state.priorities.filter((p) => p.status !== "Done").length;
  const blockedCount = state.priorities.filter((p) => p.status === "Blocked").length;
  const criticalEscalations = state.escalations.filter((e) => e.severity === "Critical").length;
  const highEscalations = state.escalations.filter((e) => e.severity === "High").length;

  stats.innerHTML = `
    <div class="stat"><small>Active Priorities</small><strong>${activePriorities}</strong></div>
    <div class="stat"><small>Blocked Work</small><strong>${blockedCount}</strong></div>
    <div class="stat"><small>High/Critical Escalations</small><strong>${highEscalations + criticalEscalations}</strong></div>
    <div class="stat"><small>Total Escalations</small><strong>${state.escalations.length}</strong></div>
  `;
}

priorityForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.getElementById("priorityTitle").value.trim();
  const owner = document.getElementById("priorityOwner").value;
  const status = document.getElementById("priorityStatus").value;
  const dueDate = document.getElementById("priorityDueDate").value;
  if (!title || !owner || !status || !dueDate) return;
  state.priorities.unshift({ id: crypto.randomUUID(), title, owner, status, dueDate });
  priorityForm.reset();
  render();
});

escalationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const customer = document.getElementById("escalationCustomer").value.trim();
  const issue = document.getElementById("escalationIssue").value.trim();
  const severity = document.getElementById("escalationSeverity").value;
  if (!customer || !issue || !severity) return;
  state.escalations.unshift({
    id: crypto.randomUUID(),
    customer,
    issue,
    severity,
    createdAt: new Date().toISOString(),
  });
  escalationForm.reset();
  render();
});

saveBriefBtn.addEventListener("click", () => {
  state.dailyBrief = dailyBrief.value;
  render();
});

clearDataBtn.addEventListener("click", () => {
  state = structuredClone(initialState);
  render();
});

render();
