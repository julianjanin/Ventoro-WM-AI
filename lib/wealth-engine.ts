export type WorkflowId = "sync" | "householding" | "portfolio" | "governance";

export type OverviewItem = {
  label: string;
  value: string;
  note: string;
};

export type WorkflowSnapshot = {
  id: WorkflowId;
  label: string;
  status: "online" | "watch" | "busy";
  backlog: number;
  throughput: string;
  sla: string;
  nextRun: string;
  note: string;
  accent: string;
};

export type HouseholdRecord = {
  id: string;
  name: string;
  tier: string;
  advisor: string;
  aum: string;
  objective: string;
  members: string;
  nextReview: string;
};

export type EntityRecord = {
  id: string;
  name: string;
  type: string;
  relationship: string;
  owner: string;
  status: string;
};

export type AccountRecord = {
  id: string;
  custodian: string;
  type: string;
  balance: string;
  liquidity: string;
  risk: string;
  nextAction: string;
};

export type DocumentRecord = {
  id: string;
  name: string;
  type: string;
  freshness: string;
  confidence: string;
  reviewer: string;
};

export type TaskRecord = {
  id: string;
  household: string;
  title: string;
  priority: "High" | "Medium" | "Normal";
  status: string;
  due: string;
};

export type RiskAlert = {
  id: string;
  household: string;
  severity: "High" | "Medium" | "Low";
  message: string;
  action: string;
};

export type ActivityRecord = {
  id: string;
  title: string;
  detail: string;
  time: string;
  tone: "good" | "warn" | "info";
};

export type WealthSnapshot = {
  generatedAt: string;
  overview: OverviewItem[];
  workflows: WorkflowSnapshot[];
  households: HouseholdRecord[];
  entities: EntityRecord[];
  accounts: AccountRecord[];
  documents: DocumentRecord[];
  tasks: TaskRecord[];
  alerts: RiskAlert[];
  activity: ActivityRecord[];
};

type EngineState = Omit<WealthSnapshot, "generatedAt"> & {
  counters: {
    householdsInScope: number;
    entityLinks: number;
    documentsCurrent: number;
    openFlags: number;
    portfolioActions: number;
  };
};

const GLOBAL_KEY = "__ventoroWealthEngine";

const initialState = (): EngineState => ({
  overview: [
    {
      label: "Households in scope",
      value: "48",
      note: "+6 added this month",
    },
    {
      label: "Entity links",
      value: "214",
      note: "Trusts, LLCs, and beneficiaries connected",
    },
    {
      label: "Documents current",
      value: "96%",
      note: "Freshness tracked across the active book",
    },
    {
      label: "Risk flags",
      value: "07",
      note: "Open items under review with advisors",
    },
  ],
  workflows: [
    {
      id: "sync",
      label: "Unified data fabric",
      status: "online",
      backlog: 12,
      throughput: "68 / hr",
      sla: "99.2%",
      nextRun: "In 04m",
      note:
        "Refreshes custodian, CRM, market, and document data into one governed view.",
      accent: "#77e7d0",
    },
    {
      id: "householding",
      label: "Entity resolution",
      status: "watch",
      backlog: 9,
      throughput: "31 / hr",
      sla: "96.8%",
      nextRun: "Now",
      note:
        "Links trusts, LLCs, operating companies, and beneficiaries into the household graph.",
      accent: "#d6c28d",
    },
    {
      id: "portfolio",
      label: "Portfolio review",
      status: "online",
      backlog: 14,
      throughput: "24 / hr",
      sla: "95.4%",
      nextRun: "In 07m",
      note:
        "Checks concentration, liquidity, tax drag, and goal alignment before a recommendation is drafted.",
      accent: "#9db7ff",
    },
    {
      id: "governance",
      label: "Tax and compliance sweep",
      status: "online",
      backlog: 7,
      throughput: "18 / hr",
      sla: "98.7%",
      nextRun: "In 11m",
      note:
        "Scans documents, exception queues, and policy drift for advisor review.",
      accent: "#c2f3df",
    },
  ],
  households: [
    {
      id: "HH-1024",
      name: "Rowan Family Office",
      tier: "UHNW",
      advisor: "Alyssa Whitaker",
      aum: "$2.8B",
      objective:
        "Preserve concentration while funding the next liquidity event.",
      members: "3 principals, 2 trusts, 4 operating entities",
      nextReview: "Today",
    },
    {
      id: "HH-1041",
      name: "Meyer Legacy Group",
      tier: "Private client",
      advisor: "Jordan Lee",
      aum: "$740M",
      objective:
        "Coordinate tax-aware rebalancing ahead of a planned estate transfer.",
      members: "2 spouses, 1 dynasty trust, 3 charitable vehicles",
      nextReview: "Tomorrow",
    },
    {
      id: "HH-1077",
      name: "Lattice Holdings",
      tier: "Family office",
      advisor: "Samir Patel",
      aum: "$1.6B",
      objective:
        "Balance growth capital, cash needs, and direct ownership complexity.",
      members: "Founders, revocable trust, holding company, 6 accounts",
      nextReview: "Thursday",
    },
    {
      id: "HH-1092",
      name: "Sloane Multi-Gen",
      tier: "Private client",
      advisor: "Mina Torres",
      aum: "$430M",
      objective:
        "Improve household visibility across trusts, beneficiaries, and alternatives.",
      members: "4 generations, 5 trusts, 2 foundations",
      nextReview: "Next week",
    },
  ],
  entities: [
    {
      id: "ENT-204",
      name: "Rowan Trust",
      type: "Trust",
      relationship: "Beneficiary flow linked to Rowan Family Office",
      owner: "Next generation",
      status: "Review",
    },
    {
      id: "ENT-211",
      name: "Lattice Ventures LLC",
      type: "LLC",
      relationship: "Cash-flow and control mapped to founders",
      owner: "Operating company",
      status: "Active",
    },
    {
      id: "ENT-227",
      name: "Meyer Charitable Remainder Trust",
      type: "Trust",
      relationship: "Estate plan and tax model connected",
      owner: "Advisory board",
      status: "Watch",
    },
    {
      id: "ENT-231",
      name: "Sloane Holdings LP",
      type: "Partnership",
      relationship: "Alternative assets and direct holdings",
      owner: "Family office",
      status: "Active",
    },
  ],
  accounts: [
    {
      id: "AC-1001",
      custodian: "Northern Trust",
      type: "Taxable portfolio",
      balance: "$412M",
      liquidity: "High",
      risk: "Balanced",
      nextAction: "Review direct indexing overlay",
    },
    {
      id: "AC-1008",
      custodian: "J.P. Morgan",
      type: "Private credit sleeve",
      balance: "$188M",
      liquidity: "Low",
      risk: "Watch",
      nextAction: "Confirm capital call schedule",
    },
    {
      id: "AC-1015",
      custodian: "State Street",
      type: "Alternatives platform",
      balance: "$263M",
      liquidity: "Medium",
      risk: "Balanced",
      nextAction: "Refresh valuation feed",
    },
    {
      id: "AC-1021",
      custodian: "Goldman Sachs",
      type: "Managed account",
      balance: "$94M",
      liquidity: "High",
      risk: "Monitor",
      nextAction: "Surface tax-loss window",
    },
  ],
  documents: [
    {
      id: "DOC-11",
      name: "2025 trust instrument",
      type: "Trust agreement",
      freshness: "2d",
      confidence: "96%",
      reviewer: "Legal review",
    },
    {
      id: "DOC-15",
      name: "Q2 partnership package",
      type: "K-1 + operating agreement",
      freshness: "5d",
      confidence: "92%",
      reviewer: "Tax ops",
    },
    {
      id: "DOC-22",
      name: "Estate memo draft",
      type: "Planning brief",
      freshness: "1d",
      confidence: "89%",
      reviewer: "Advisor review",
    },
    {
      id: "DOC-31",
      name: "Investment policy statement",
      type: "IPS",
      freshness: "3d",
      confidence: "98%",
      reviewer: "Chief investment officer",
    },
  ],
  tasks: [
    {
      id: "TASK-41",
      household: "Rowan Family Office",
      title: "Tax-loss window review",
      priority: "High",
      status: "Awaiting approval",
      due: "Today",
    },
    {
      id: "TASK-44",
      household: "Meyer Legacy Group",
      title: "Estate transfer scenario memo",
      priority: "High",
      status: "Drafting",
      due: "Tomorrow",
    },
    {
      id: "TASK-47",
      household: "Lattice Holdings",
      title: "Liquidity and direct holdings review",
      priority: "Medium",
      status: "Queued",
      due: "Thursday",
    },
    {
      id: "TASK-52",
      household: "Sloane Multi-Gen",
      title: "Beneficiary update confirmation",
      priority: "Normal",
      status: "Pending signatures",
      due: "Next week",
    },
  ],
  alerts: [
    {
      id: "AL-08",
      household: "Lattice Holdings",
      severity: "Medium",
      message: "Two positions remain above the concentration ceiling.",
      action: "Prepare rebalancing memo",
    },
    {
      id: "AL-11",
      household: "Meyer Legacy Group",
      severity: "High",
      message: "Trust document language needs review against current law.",
      action: "Route to legal review",
    },
    {
      id: "AL-17",
      household: "Rowan Family Office",
      severity: "Low",
      message: "Private credit valuation feed arrived late this cycle.",
      action: "Refresh alternative pricing",
    },
  ],
  activity: [
    {
      id: "evt-1",
      title: "Custodian sync completed",
      detail: "Client records, market data, and document freshness were refreshed.",
      time: "09:12",
      tone: "good",
    },
    {
      id: "evt-2",
      title: "Household graph linked",
      detail: "A trust and operating company were connected for the same family.",
      time: "08:44",
      tone: "warn",
    },
    {
      id: "evt-3",
      title: "Tax scan drafted",
      detail: "A realized-gain window and two RMD prompts were queued for review.",
      time: "08:11",
      tone: "info",
    },
    {
      id: "evt-4",
      title: "Compliance exception closed",
      detail: "One IPS drift item was resolved and logged with provenance.",
      time: "07:48",
      tone: "good",
    },
  ],
  counters: {
    householdsInScope: 48,
    entityLinks: 214,
    documentsCurrent: 96,
    openFlags: 7,
    portfolioActions: 0,
  },
});

function getState(): EngineState {
  const scope = globalThis as typeof globalThis & {
    [GLOBAL_KEY]?: EngineState;
  };

  if (!scope[GLOBAL_KEY]) {
    scope[GLOBAL_KEY] = initialState();
  }

  return scope[GLOBAL_KEY]!;
}

function clone<T>(value: T): T {
  return structuredClone(value);
}

function formatClock(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function minutesFromNow(minutes: number): string {
  if (minutes <= 0) return "Now";
  return `In ${minutes.toString().padStart(2, "0")}m`;
}

function pushActivity(
  title: string,
  detail: string,
  tone: ActivityRecord["tone"],
): void {
  const state = getState();
  state.activity = [
    {
      id: `evt-${Date.now()}-${state.activity.length + 1}`,
      title,
      detail,
      time: formatClock(new Date()),
      tone,
    },
    ...state.activity,
  ].slice(0, 6);
}

function bumpThroughput(current: string, delta: number): string {
  const numeric = Number.parseInt(current, 10);
  if (Number.isNaN(numeric)) return current;
  return `${Math.max(1, numeric + delta)} / hr`;
}

function nextReviewDate(offsetDays: number): string {
  const next = new Date();
  next.setDate(next.getDate() + offsetDays);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(next);
}

function normalizeQuery(query: string): string {
  return query.trim().toLowerCase();
}

function updateOverview(label: string, updater: (current: string) => string) {
  const state = getState();
  const item = state.overview.find((entry) => entry.label === label);
  if (!item) return;
  item.value = updater(item.value);
}

function incrementValue(value: string, delta: number): string {
  const numeric = Number.parseInt(value.replace(/[^\d]/g, ""), 10);
  if (Number.isNaN(numeric)) return value;
  return String(Math.max(0, numeric + delta));
}

export function isWorkflowId(value: string): value is WorkflowId {
  return (
    value === "sync" ||
    value === "householding" ||
    value === "portfolio" ||
    value === "governance"
  );
}

export function getDashboardSnapshot(): WealthSnapshot {
  const state = getState();
  return {
    generatedAt: new Date().toISOString(),
    overview: clone(state.overview),
    workflows: clone(state.workflows),
    households: clone(state.households),
    entities: clone(state.entities),
    accounts: clone(state.accounts),
    documents: clone(state.documents),
    tasks: clone(state.tasks),
    alerts: clone(state.alerts),
    activity: clone(state.activity),
  };
}

export function getHouseholdView() {
  const snapshot = getDashboardSnapshot();
  return {
    generatedAt: snapshot.generatedAt,
    households: snapshot.households,
    entities: snapshot.entities,
    accounts: snapshot.accounts,
    documents: snapshot.documents,
    tasks: snapshot.tasks,
    alerts: snapshot.alerts,
    activity: snapshot.activity,
  };
}

function filterRecords<T extends Record<string, string>>(
  rows: T[],
  needle: string,
  fields: Array<keyof T>,
): T[] {
  if (!needle) return rows;

  return rows.filter((row) =>
    fields
      .map((field) => row[field])
      .join(" ")
      .toLowerCase()
      .includes(needle),
  );
}

export function searchRecords(query: string) {
  const needle = normalizeQuery(query);
  const snapshot = getDashboardSnapshot();

  return {
    households: filterRecords(snapshot.households, needle, [
      "id",
      "name",
      "tier",
      "advisor",
      "objective",
      "members",
      "nextReview",
    ]),
    entities: filterRecords(snapshot.entities, needle, [
      "id",
      "name",
      "type",
      "relationship",
      "owner",
      "status",
    ]),
    accounts: filterRecords(snapshot.accounts, needle, [
      "id",
      "custodian",
      "type",
      "balance",
      "liquidity",
      "risk",
      "nextAction",
    ]),
    documents: filterRecords(snapshot.documents, needle, [
      "id",
      "name",
      "type",
      "freshness",
      "confidence",
      "reviewer",
    ]),
    tasks: filterRecords(snapshot.tasks, needle, [
      "id",
      "household",
      "title",
      "priority",
      "status",
      "due",
    ]),
    alerts: filterRecords(snapshot.alerts, needle, [
      "id",
      "household",
      "severity",
      "message",
      "action",
    ]),
  };
}

function pickWorkflow(state: EngineState, workflowId: WorkflowId) {
  const workflow = state.workflows.find((entry) => entry.id === workflowId);
  if (!workflow) {
    return null;
  }

  workflow.status = "busy";
  workflow.nextRun = "Running";
  return workflow;
}

export function runWorkflow(workflowId: WorkflowId) {
  const state = getState();
  const workflow = pickWorkflow(state, workflowId);

  if (!workflow) {
    return getDashboardSnapshot();
  }

  if (workflowId === "sync") {
    const document = state.documents[0];
    if (document) {
      document.freshness = "Now";
      document.confidence = "99%";
    }

    updateOverview("Documents current", (value) => `${incrementValue(value, 1)}%`);
    updateOverview("Households in scope", (value) => incrementValue(value, 1));
    workflow.backlog = Math.max(0, workflow.backlog - 1);
    workflow.throughput = bumpThroughput(workflow.throughput, 2);
    workflow.note =
      "The governed fabric refreshed custodian, CRM, and market feeds for the active book.";
    pushActivity(
      "Data fabric refreshed",
      "Client records and document freshness were synchronized across the platform.",
      "good",
    );
  }

  if (workflowId === "householding") {
    const entity = state.entities.find((item) => item.status === "Watch") ?? state.entities[0];
    if (entity) {
      entity.status = "Linked";
    }

    updateOverview("Entity links", (value) => incrementValue(value, 4));
    workflow.backlog = Math.max(0, workflow.backlog - 1);
    workflow.throughput = bumpThroughput(workflow.throughput, 1);
    workflow.note =
      "Householding linked a trust, holding company, and beneficiary flow for the same family.";
    pushActivity(
      "Household graph expanded",
      "A trust and operating company were linked into the relationship graph.",
      "warn",
    );
  }

  if (workflowId === "portfolio") {
    const account = state.accounts.find((item) => item.risk !== "Balanced");
    if (account) {
      account.risk = "Balanced";
      account.nextAction = "Review with advisor";
    }

    const task = state.tasks.find((item) => item.priority === "High");
    if (task) {
      task.status = "Draft ready";
    }

    updateOverview("Risk flags", (value) =>
      String(Math.max(0, Number.parseInt(value, 10) - 1)).padStart(2, "0"),
    );
    state.counters.portfolioActions += 1;
    workflow.backlog = Math.max(0, workflow.backlog - 1);
    workflow.throughput = bumpThroughput(workflow.throughput, 1);
    workflow.note =
      "Portfolio review balanced concentration, liquidity, and tax-aware execution priorities.";
    pushActivity(
      "Portfolio review advanced",
      "One household moved from monitoring to advisor review with a draft recommendation.",
      "info",
    );
  }

  if (workflowId === "governance") {
    const alert = state.alerts.find((item) => item.severity !== "Low");
    if (alert) {
      alert.severity = "Low";
      alert.action = "Logged and monitored";
    }

    updateOverview("Risk flags", (value) =>
      String(Math.max(0, Number.parseInt(value, 10) - 1)).padStart(2, "0"),
    );
    state.counters.openFlags = Math.max(0, state.counters.openFlags - 1);
    workflow.backlog = Math.max(0, workflow.backlog - 1);
    workflow.throughput = bumpThroughput(workflow.throughput, 2);
    workflow.note =
      "Governance sweep logged the latest exception trail and closed the next review item.";
    pushActivity(
      "Governance sweep closed",
      "One compliance exception was resolved and logged with source provenance.",
      "good",
    );
  }

  workflow.status = "online";
  workflow.nextRun = minutesFromNow(
    workflowId === "portfolio" ? 6 : workflowId === "governance" ? 9 : workflowId === "sync" ? 4 : 3,
  );

  return getDashboardSnapshot();
}
