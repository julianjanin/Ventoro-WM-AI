export type MachineId = "intake" | "claims" | "renewals";

export type OverviewItem = {
  label: string;
  value: string;
  note: string;
};

export type MachineSnapshot = {
  id: MachineId;
  label: string;
  status: "online" | "watch" | "busy";
  backlog: number;
  throughput: string;
  sla: string;
  nextRun: string;
  note: string;
  accent: string;
};

export type QueueRecord = {
  id: string;
  title: string;
  policy: string;
  client: string;
  age: string;
  status: string;
  priority: "High" | "Medium" | "Normal";
};

export type PolicyRecord = {
  id: string;
  holder: string;
  product: string;
  status: string;
  premium: string;
  renewal: string;
  nextStep: string;
};

export type ClaimRecord = {
  id: string;
  claimant: string;
  policy: string;
  status: string;
  reserve: string;
  age: string;
  nextStep: string;
};

export type ActivityRecord = {
  id: string;
  title: string;
  detail: string;
  time: string;
  tone: "good" | "warn" | "info";
};

export type DashboardSnapshot = {
  generatedAt: string;
  overview: OverviewItem[];
  machines: MachineSnapshot[];
  queue: QueueRecord[];
  policies: PolicyRecord[];
  claims: ClaimRecord[];
  activity: ActivityRecord[];
};

type EngineState = Omit<DashboardSnapshot, "generatedAt"> & {
  overview: OverviewItem[];
  machines: MachineSnapshot[];
  queue: QueueRecord[];
  policies: PolicyRecord[];
  claims: ClaimRecord[];
  activity: ActivityRecord[];
  counters: {
    machineRuns: Record<MachineId, number>;
    intakeBound: number;
    claimsClosed: number;
    renewalsMoved: number;
  };
};

const GLOBAL_KEY = "__ventoroInsuranceEngine";

const initialState = (): EngineState => ({
  overview: [
    {
      label: "Policies in force",
      value: "1,284",
      note: "+18 this week",
    },
    {
      label: "Claims open",
      value: "14",
      note: "4 routed in the last hour",
    },
    {
      label: "Renewals due",
      value: "61",
      note: "22 within 7 days",
    },
    {
      label: "First response",
      value: "6.4m",
      note: "Down 18% from yesterday",
    },
  ],
  machines: [
    {
      id: "intake",
      label: "Intake machine",
      status: "online",
      backlog: 23,
      throughput: "41 / hr",
      sla: "98.2%",
      nextRun: "In 04m",
      note: "Reads submissions, flags missing documents, and pre-fills the policy file.",
      accent: "#6ee7d8",
    },
    {
      id: "claims",
      label: "Claims machine",
      status: "watch",
      backlog: 11,
      throughput: "29 / hr",
      sla: "96.7%",
      nextRun: "Now",
      note: "Ranks severity, schedules adjusters, and attaches reserve context.",
      accent: "#f7c56f",
    },
    {
      id: "renewals",
      label: "Renewals machine",
      status: "online",
      backlog: 17,
      throughput: "22 / hr",
      sla: "93.4%",
      nextRun: "In 11m",
      note: "Bundles expiring policies, payment reminders, and broker tasks.",
      accent: "#9bc7ff",
    },
  ],
  queue: [
    {
      id: "Q-4481",
      title: "New business application",
      policy: "HOM-1029",
      client: "North Harbor Homes",
      age: "12m",
      status: "Assigned to underwriting",
      priority: "High",
    },
    {
      id: "Q-4482",
      title: "Claim photo package",
      policy: "AUT-5572",
      client: "Mason Fields",
      age: "27m",
      status: "Awaiting triage",
      priority: "Medium",
    },
    {
      id: "Q-4483",
      title: "Renewal packet",
      policy: "COM-4108",
      client: "Mercer Logistics",
      age: "41m",
      status: "Ready for review",
      priority: "High",
    },
    {
      id: "Q-4484",
      title: "Certificate request",
      policy: "GL-8890",
      client: "Orion Studio",
      age: "54m",
      status: "Waiting on attachment",
      priority: "Normal",
    },
  ],
  policies: [
    {
      id: "HOM-1029",
      holder: "North Harbor Homes",
      product: "Home + auto bundle",
      status: "Active",
      premium: "$4,820",
      renewal: "Jun 14, 2027",
      nextStep: "Send renewal preview in 61 days",
    },
    {
      id: "AUT-5572",
      holder: "Mason Fields",
      product: "Personal auto",
      status: "Billing hold",
      premium: "$1,240",
      renewal: "May 1, 2027",
      nextStep: "Upload proof of garaging address",
    },
    {
      id: "COM-4108",
      holder: "Mercer Logistics",
      product: "Commercial package",
      status: "Renewal due",
      premium: "$11,230",
      renewal: "Apr 18, 2027",
      nextStep: "Broker review queued",
    },
    {
      id: "GL-8890",
      holder: "Orion Studio",
      product: "General liability",
      status: "Active",
      premium: "$3,870",
      renewal: "Aug 29, 2027",
      nextStep: "Certificate issued",
    },
  ],
  claims: [
    {
      id: "CLM-2291",
      claimant: "North Harbor Homes",
      policy: "HOM-1029",
      status: "Assigned",
      reserve: "$28,000",
      age: "2h",
      nextStep: "Adjuster review",
    },
    {
      id: "CLM-2297",
      claimant: "Mason Fields",
      policy: "AUT-5572",
      status: "New",
      reserve: "$12,500",
      age: "24m",
      nextStep: "Triage packet",
    },
    {
      id: "CLM-2304",
      claimant: "Orion Studio",
      policy: "GL-8890",
      status: "Investigation",
      reserve: "$18,500",
      age: "6h",
      nextStep: "Evidence summary",
    },
  ],
  activity: [
    {
      id: "evt-1",
      title: "Carrier sync completed",
      detail: "All policy files refreshed and checksums matched.",
      time: "09:12",
      tone: "good",
    },
    {
      id: "evt-2",
      title: "Claim reserve adjusted",
      detail: "Water-loss claim moved from triage to assigned.",
      time: "08:44",
      tone: "warn",
    },
    {
      id: "evt-3",
      title: "Renewal preview drafted",
      detail: "Two commercial policies are staged for broker review.",
      time: "08:11",
      tone: "info",
    },
  ],
  counters: {
    machineRuns: {
      intake: 0,
      claims: 0,
      renewals: 0,
    },
    intakeBound: 18,
    claimsClosed: 0,
    renewalsMoved: 7,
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
  ].slice(0, 5);
}

function bumpThroughput(current: string, delta: number): string {
  const numeric = Number.parseInt(current, 10);
  if (Number.isNaN(numeric)) return current;
  return `${Math.max(1, numeric + delta)} / hr`;
}

function nextRenewalDate(offsetDays: number): string {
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

export function isMachineId(value: string): value is MachineId {
  return value === "intake" || value === "claims" || value === "renewals";
}

export function getDashboardSnapshot(): DashboardSnapshot {
  const state = getState();
  return {
    generatedAt: new Date().toISOString(),
    overview: clone(state.overview),
    machines: clone(state.machines),
    queue: clone(state.queue),
    policies: clone(state.policies),
    claims: clone(state.claims),
    activity: clone(state.activity),
  };
}

export function getPolicyView() {
  const snapshot = getDashboardSnapshot();
  return {
    generatedAt: snapshot.generatedAt,
    policies: snapshot.policies,
    claims: snapshot.claims,
    activity: snapshot.activity,
  };
}

export function searchRecords(query: string) {
  const needle = normalizeQuery(query);
  const snapshot = getDashboardSnapshot();

  if (!needle) {
    return {
      policies: snapshot.policies,
      claims: snapshot.claims,
    };
  }

  return {
    policies: snapshot.policies.filter((policy) =>
      [
        policy.id,
        policy.holder,
        policy.product,
        policy.status,
        policy.nextStep,
      ]
        .join(" ")
        .toLowerCase()
        .includes(needle),
    ),
    claims: snapshot.claims.filter((claim) =>
      [
        claim.id,
        claim.claimant,
        claim.policy,
        claim.status,
        claim.nextStep,
      ]
        .join(" ")
        .toLowerCase()
        .includes(needle),
    ),
  };
}

export function runMachine(machineId: MachineId) {
  const state = getState();
  const machineIndex = state.machines.findIndex((machine) => machine.id === machineId);
  if (machineIndex < 0) {
    return getDashboardSnapshot();
  }

  const machine = state.machines[machineIndex]!;
  machine.status = "busy";
  machine.nextRun = "Running";

  if (machineId === "intake") {
    const queuedItem = state.queue.shift();
    if (queuedItem) {
      state.policies.unshift({
        id: queuedItem.policy,
        holder: queuedItem.client,
        product: "Coverage bundle",
        status: "Bound",
        premium: "$6,240",
        renewal: nextRenewalDate(61),
        nextStep: "Schedule welcome call",
      });
      state.counters.intakeBound += 1;
      machine.backlog = Math.max(0, machine.backlog - 1);
      machine.throughput = bumpThroughput(machine.throughput, 2);
      machine.note =
        "Intake extracted the application, filled the core profile, and routed underwriting.";
      pushActivity(
        "Intake cycle completed",
        `${queuedItem.policy} moved from queue into the policy book.`,
        "good",
      );
    } else {
      machine.note = "No submissions are waiting in the intake lane.";
      pushActivity("Intake lane clear", "There was nothing new to route.", "info");
    }
  }

  if (machineId === "claims") {
    const claim = state.claims.find((item) => item.status !== "Closed");
    if (claim) {
      if (claim.status === "New") {
        claim.status = "Assigned";
        claim.nextStep = "Adjuster review";
      } else if (claim.status === "Assigned") {
        claim.status = "Inspection scheduled";
        claim.nextStep = "Await field notes";
      } else if (claim.status === "Inspection scheduled") {
        claim.status = "Closed";
        claim.nextStep = "Payment release";
        state.counters.claimsClosed += 1;
      } else {
        claim.status = "Assigned";
        claim.nextStep = "Adjuster review";
      }
      machine.backlog = Math.max(0, machine.backlog - 1);
      machine.throughput = bumpThroughput(machine.throughput, 1);
      machine.note = `Claim ${claim.id} advanced to ${claim.status.toLowerCase()}.`;
      pushActivity(
        "Claims triage advanced",
        `${claim.id} is now ${claim.status.toLowerCase()} for ${claim.claimant}.`,
        claim.status === "Closed" ? "good" : "warn",
      );
    } else {
      machine.note = "Claims queue is fully processed right now.";
      pushActivity("Claims queue clear", "No open claims required routing.", "info");
    }
  }

  if (machineId === "renewals") {
    const renewal = state.policies.find((policy) => policy.status === "Renewal due");
    if (renewal) {
      renewal.status = "Renewed";
      renewal.nextStep = "Payment confirmed";
      renewal.renewal = nextRenewalDate(365);
      state.counters.renewalsMoved += 1;
      machine.backlog = Math.max(0, machine.backlog - 2);
      machine.throughput = bumpThroughput(machine.throughput, 3);
      machine.note =
        "Renewal batch opened the notice bundle and pushed a payment-ready file to the broker.";
      pushActivity(
        "Renewal batch dispatched",
        `${renewal.id} moved from due to renewed status.`,
        "good",
      );
    } else {
      machine.note = "No policies need renewal routing at the moment.";
      pushActivity("Renewal lane clear", "Nothing needed a reminder.", "info");
    }
  }

  machine.status = "online";
  machine.nextRun = minutesFromNow(machineId === "claims" ? 3 : machineId === "renewals" ? 11 : 4);

  return getDashboardSnapshot();
}
