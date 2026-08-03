"use client";

import { useEffect, useState, useTransition } from "react";
import type {
  AccountRecord,
  HouseholdRecord,
  RiskAlert,
  TaskRecord,
  WealthSnapshot,
  WorkflowId,
  EntityRecord,
  DocumentRecord,
} from "../lib/wealth-engine";

type WealthConsoleProps = {
  mode: "home" | "portal";
  initialSnapshot: WealthSnapshot;
  searchPlaceholder?: string;
  title?: string;
  subtitle?: string;
};

type SearchResults = {
  households: HouseholdRecord[];
  entities: EntityRecord[];
  accounts: AccountRecord[];
  documents: DocumentRecord[];
  tasks: TaskRecord[];
  alerts: RiskAlert[];
};

function workflowTone(status: string) {
  if (status === "watch") return "wm-chip wm-chip--warn";
  if (status === "busy") return "wm-chip wm-chip--busy";
  return "wm-chip wm-chip--good";
}

function sectionLabel(mode: "home" | "portal") {
  return mode === "portal" ? "Advisor workspace" : "Live platform";
}

export function WealthConsole({
  mode,
  initialSnapshot,
  searchPlaceholder = "Search households, trusts, entities, or tasks",
  title,
  subtitle,
}: WealthConsoleProps) {
  const [snapshot, setSnapshot] = useState(initialSnapshot);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResults>({
    households: initialSnapshot.households,
    entities: initialSnapshot.entities,
    accounts: initialSnapshot.accounts,
    documents: initialSnapshot.documents,
    tasks: initialSnapshot.tasks,
    alerts: initialSnapshot.alerts,
  });
  const [searchState, setSearchState] = useState<"idle" | "loading">("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [pendingWorkflow, setPendingWorkflow] = useState<WorkflowId | null>(
    null,
  );
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (mode !== "portal") return;

    const query = searchQuery.trim();
    if (!query) {
      setSearchState("idle");
      setSearchResults({
        households: initialSnapshot.households,
        entities: initialSnapshot.entities,
        accounts: initialSnapshot.accounts,
        documents: initialSnapshot.documents,
        tasks: initialSnapshot.tasks,
        alerts: initialSnapshot.alerts,
      });
      return;
    }

    let cancelled = false;
    const timeout = setTimeout(async () => {
      setSearchState("loading");
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      const payload = (await response.json()) as SearchResults;
      if (!cancelled) {
        setSearchResults(payload);
        setSearchState("idle");
      }
    }, 180);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [initialSnapshot, mode, searchQuery]);

  async function runWorkflow(workflowId: WorkflowId) {
    setMessage(null);
    setPendingWorkflow(workflowId);

    try {
      const response = await fetch(`/api/machines/${workflowId}`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Workflow request failed");
      }

      const payload = (await response.json()) as WealthSnapshot;
      startTransition(() => {
        setSnapshot(payload);
      });

      setMessage(
        workflowId === "portfolio"
          ? "Portfolio review advanced the active household."
          : workflowId === "governance"
            ? "Governance sweep resolved the next exception."
            : workflowId === "householding"
              ? "Householding linked the next set of entities."
              : "Data fabric refreshed the current records.",
      );
    } catch {
      setMessage("That cycle could not be completed right now.");
    } finally {
      setPendingWorkflow(null);
    }
  }

  const currentHouseholds =
    mode === "portal" && searchQuery.trim()
      ? searchResults.households
      : snapshot.households;
  const currentEntities =
    mode === "portal" && searchQuery.trim()
      ? searchResults.entities
      : snapshot.entities;
  const currentAccounts =
    mode === "portal" && searchQuery.trim()
      ? searchResults.accounts
      : snapshot.accounts;
  const currentDocuments =
    mode === "portal" && searchQuery.trim()
      ? searchResults.documents
      : snapshot.documents;
  const currentTasks =
    mode === "portal" && searchQuery.trim()
      ? searchResults.tasks
      : snapshot.tasks;
  const currentAlerts =
    mode === "portal" && searchQuery.trim()
      ? searchResults.alerts
      : snapshot.alerts;

  return (
    <div className={mode === "portal" ? "wm-console wm-console--portal" : "wm-console"}>
      <div className="wm-console__top">
        <div>
          <p className="wm-kicker">{sectionLabel(mode)}</p>
          <h2>
            {title ??
              (mode === "portal"
                ? "One governed view for the full household."
                : "The operating system is live.")
            }
          </h2>
          <p>
            {subtitle ??
              (mode === "portal"
                ? "Search the household graph, inspect planning tasks, and move the next review forward from one place."
                : "Every workflow is wired to the same governed data layer and can be run directly from the page.")
            }
          </p>
        </div>
        <span className="wm-badge">
          {isPending || pendingWorkflow ? "Updating" : "Connected"}
        </span>
      </div>

      <dl className="wm-metric-strip" aria-label="Live platform metrics">
        {snapshot.overview.map((metric) => (
          <div className="wm-metric wm-metric--compact" key={metric.label}>
            <dt>{metric.label}</dt>
            <dd>{metric.value}</dd>
            <p>{metric.note}</p>
          </div>
        ))}
      </dl>

      <div className="wm-machine-grid" aria-label="Workflow controls">
        {snapshot.workflows.map((workflow) => (
          <article className="wm-machine" key={workflow.id}>
            <div className="wm-machine__head">
              <div>
                <p className="wm-card__eyebrow">{workflow.id.toUpperCase()}</p>
                <h3>{workflow.label}</h3>
              </div>
              <span className={workflowTone(workflow.status)}>
                {workflow.status}
              </span>
            </div>
            <p>{workflow.note}</p>
            <div className="wm-machine__stats">
              <span>
                Queue
                <strong>{workflow.backlog}</strong>
              </span>
              <span>
                Throughput
                <strong>{workflow.throughput}</strong>
              </span>
              <span>
                SLA
                <strong>{workflow.sla}</strong>
              </span>
              <span>
                Next run
                <strong>{workflow.nextRun}</strong>
              </span>
            </div>
            <div className="wm-machine__footer">
              <div className="wm-machine__rail" aria-hidden="true">
                <span
                  style={{
                    width: `${Math.min(100, Math.max(20, workflow.backlog * 5))}%`,
                    background: workflow.accent,
                  }}
                />
              </div>
              <button
                className="wm-button wm-button--ghost wm-button--compact"
                type="button"
                onClick={() => {
                  startTransition(() => {
                    void runWorkflow(workflow.id);
                  });
                }}
                disabled={Boolean(pendingWorkflow)}
              >
                {pendingWorkflow === workflow.id ? "Running..." : "Run cycle"}
              </button>
            </div>
          </article>
        ))}
      </div>

      {mode === "portal" ? (
        <section className="wm-console__search" aria-labelledby="search-heading">
          <div className="wm-console__top wm-console__top--tight">
            <div>
              <p className="wm-kicker" id="search-heading">
                Household search
              </p>
              <h3>Find a household, trust, or task in the live graph.</h3>
            </div>
            <span className="wm-badge">
              {searchState === "loading" ? "Searching" : "Ready"}
            </span>
          </div>

          <label className="wm-search">
            <span className="sr-only">Search households or records</span>
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={searchPlaceholder}
            />
          </label>

          <div className="wm-results-grid">
            <div className="wm-results-card">
              <div className="wm-results-card__head">
                <h4>Households</h4>
                <span>{currentHouseholds.length}</span>
              </div>
              <div className="wm-results-list">
                {currentHouseholds.map((household) => (
                  <article className="wm-result-item" key={household.id}>
                    <div>
                      <p>{household.id}</p>
                      <strong>{household.name}</strong>
                    </div>
                    <span>{household.tier}</span>
                    <small>{household.objective}</small>
                    <small>{household.nextReview}</small>
                  </article>
                ))}
              </div>
            </div>

            <div className="wm-results-card">
              <div className="wm-results-card__head">
                <h4>Entities</h4>
                <span>{currentEntities.length}</span>
              </div>
              <div className="wm-results-list">
                {currentEntities.map((entity) => (
                  <article className="wm-result-item" key={entity.id}>
                    <div>
                      <p>{entity.id}</p>
                      <strong>{entity.name}</strong>
                    </div>
                    <span>{entity.type}</span>
                    <small>{entity.relationship}</small>
                    <small>{entity.owner}</small>
                  </article>
                ))}
              </div>
            </div>

            <div className="wm-results-card">
              <div className="wm-results-card__head">
                <h4>Tasks</h4>
                <span>{currentTasks.length}</span>
              </div>
              <div className="wm-results-list">
                {currentTasks.map((task) => (
                  <article className="wm-result-item" key={task.id}>
                    <div>
                      <p>{task.id}</p>
                      <strong>{task.title}</strong>
                    </div>
                    <span>{task.priority}</span>
                    <small>{task.household}</small>
                    <small>{task.due}</small>
                  </article>
                ))}
              </div>
            </div>

            <div className="wm-results-card">
              <div className="wm-results-card__head">
                <h4>Alerts</h4>
                <span>{currentAlerts.length}</span>
              </div>
              <div className="wm-results-list">
                {currentAlerts.map((alert) => (
                  <article className="wm-result-item" key={alert.id}>
                    <div>
                      <p>{alert.id}</p>
                      <strong>{alert.household}</strong>
                    </div>
                    <span>{alert.severity}</span>
                    <small>{alert.message}</small>
                    <small>{alert.action}</small>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="wm-console__lenses" aria-labelledby="lenses-heading">
          <div className="wm-console__top wm-console__top--tight">
            <div>
              <p className="wm-kicker" id="lenses-heading">
                Household lens
              </p>
              <h3>What the firm sees before the meeting.</h3>
            </div>
            <span className="wm-badge wm-badge--soft">Preview</span>
          </div>

          <div className="wm-data-columns">
            <div className="wm-data-card">
              <div className="wm-data-card__head">
                <h4>Households</h4>
                <span>{currentHouseholds.length}</span>
              </div>
              <div className="wm-stack">
                {currentHouseholds.slice(0, 3).map((household) => (
                  <article className="wm-stack__item" key={household.id}>
                    <div>
                      <strong>{household.name}</strong>
                      <p>{household.objective}</p>
                    </div>
                    <span>{household.nextReview}</span>
                  </article>
                ))}
              </div>
            </div>

            <div className="wm-data-card">
              <div className="wm-data-card__head">
                <h4>Documents</h4>
                <span>{currentDocuments.length}</span>
              </div>
              <div className="wm-stack">
                {currentDocuments.slice(0, 3).map((document) => (
                  <article className="wm-stack__item" key={document.id}>
                    <div>
                      <strong>{document.name}</strong>
                      <p>{document.type}</p>
                    </div>
                    <span>{document.freshness}</span>
                  </article>
                ))}
              </div>
            </div>

            <div className="wm-data-card">
              <div className="wm-data-card__head">
                <h4>Accounts</h4>
                <span>{currentAccounts.length}</span>
              </div>
              <div className="wm-stack">
                {currentAccounts.slice(0, 3).map((account) => (
                  <article className="wm-stack__item" key={account.id}>
                    <div>
                      <strong>{account.custodian}</strong>
                      <p>{account.type}</p>
                    </div>
                    <span>{account.balance}</span>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="wm-console__feed" aria-labelledby="feed-heading">
        <div className="wm-console__top wm-console__top--tight">
          <div>
            <p className="wm-kicker" id="feed-heading">
              Operational feed
            </p>
            <h3>What the platform just changed.</h3>
          </div>
          {message ? (
            <span className="wm-badge wm-badge--soft">{message}</span>
          ) : (
            <span className="wm-badge wm-badge--soft">Live</span>
          )}
        </div>

        <div className="wm-feed-list">
          {snapshot.activity.map((item) => (
            <article
              className={`wm-feed-item wm-feed-item--${item.tone}`}
              key={item.id}
            >
              <div>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </div>
              <span>{item.time}</span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
