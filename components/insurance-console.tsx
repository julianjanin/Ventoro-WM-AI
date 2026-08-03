"use client";

import { useEffect, useState, useTransition } from "react";
import type {
  ClaimRecord,
  DashboardSnapshot,
  MachineId,
  PolicyRecord,
} from "../lib/insurance-engine";

type InsuranceConsoleProps = {
  mode: "home" | "portal";
  initialSnapshot: DashboardSnapshot;
  searchPlaceholder?: string;
  title?: string;
  subtitle?: string;
};

type SearchResults = {
  policies: PolicyRecord[];
  claims: ClaimRecord[];
};

function machineTone(status: string) {
  if (status === "watch") return "wm-chip wm-chip--warn";
  if (status === "busy") return "wm-chip wm-chip--busy";
  return "wm-chip wm-chip--good";
}

export function InsuranceConsole({
  mode,
  initialSnapshot,
  searchPlaceholder = "Search policy numbers, claim IDs, or account names",
  title,
  subtitle,
}: InsuranceConsoleProps) {
  const [snapshot, setSnapshot] = useState(initialSnapshot);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResults>({
    policies: initialSnapshot.policies,
    claims: initialSnapshot.claims,
  });
  const [searchState, setSearchState] = useState<"idle" | "loading">("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [pendingMachine, setPendingMachine] = useState<MachineId | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (mode !== "portal") return;

    const query = searchQuery.trim();
    if (!query) return;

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
  }, [mode, searchQuery]);

  async function runMachine(machineId: MachineId) {
    setMessage(null);
    setPendingMachine(machineId);

    try {
      const response = await fetch(`/api/machines/${machineId}`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Machine request failed");
      }

      const payload = (await response.json()) as DashboardSnapshot;
      startTransition(() => {
        setSnapshot(payload);
      });

      setMessage(
        machineId === "claims"
          ? "Claims machine advanced the active file."
          : machineId === "renewals"
            ? "Renewals machine dispatched the next batch."
            : "Intake machine processed the next submission.",
      );
    } catch {
      setMessage("That cycle could not be completed right now.");
    } finally {
      setPendingMachine(null);
    }
  }

  const currentPolicies =
    mode === "portal" && searchQuery.trim()
      ? searchResults.policies
      : snapshot.policies;
  const currentClaims =
    mode === "portal" && searchQuery.trim()
      ? searchResults.claims
      : snapshot.claims;

  return (
    <div className={mode === "portal" ? "wm-console wm-console--portal" : "wm-console"}>
      <div className="wm-console__top">
        <div>
          <p className="wm-kicker">{mode === "portal" ? "Policyholder view" : "Live engine"}</p>
          <h2>{title ?? (mode === "portal" ? "Everything the client needs in one place." : "The backend machines are live.")}</h2>
          <p>{subtitle ?? (mode === "portal" ? "Search policies, move claims forward, and route the next task without leaving the portal." : "Each machine is wired to the backend and can be run from the page.")}</p>
        </div>
        <span className="wm-badge">{isPending || pendingMachine ? "Updating" : "Connected"}</span>
      </div>

      <dl className="wm-metric-strip" aria-label="Live operational metrics">
        {snapshot.overview.map((metric) => (
          <div className="wm-metric wm-metric--compact" key={metric.label}>
            <dt>{metric.label}</dt>
            <dd>{metric.value}</dd>
            <p>{metric.note}</p>
          </div>
        ))}
      </dl>

      <div className="wm-machine-grid" aria-label="Backend machine controls">
        {snapshot.machines.map((machine) => (
          <article className="wm-machine" key={machine.id}>
            <div className="wm-machine__head">
              <div>
                <p className="wm-card__eyebrow">{machine.id.toUpperCase()}</p>
                <h3>{machine.label}</h3>
              </div>
              <span className={machineTone(machine.status)}>{machine.status}</span>
            </div>
            <p>{machine.note}</p>
            <div className="wm-machine__stats">
              <span>
                Queue
                <strong>{machine.backlog}</strong>
              </span>
              <span>
                Throughput
                <strong>{machine.throughput}</strong>
              </span>
              <span>
                SLA
                <strong>{machine.sla}</strong>
              </span>
              <span>
                Next run
                <strong>{machine.nextRun}</strong>
              </span>
            </div>
            <div className="wm-machine__footer">
              <div className="wm-machine__rail" aria-hidden="true">
                <span style={{ width: `${Math.min(100, Math.max(20, machine.backlog * 3))}%`, background: machine.accent }} />
              </div>
              <button
                className="wm-button wm-button--ghost wm-button--compact"
                type="button"
                onClick={() => {
                  startTransition(() => {
                    void runMachine(machine.id);
                  });
                }}
                disabled={Boolean(pendingMachine)}
              >
                {pendingMachine === machine.id ? "Running..." : "Run cycle"}
              </button>
            </div>
          </article>
        ))}
      </div>

      {mode === "portal" ? (
        <section className="wm-console__search" aria-labelledby="search-heading">
          <div className="wm-console__top wm-console__top--tight">
            <div>
              <p className="wm-kicker" id="search-heading">Policy search</p>
              <h3>Find a policy or claim in the live backend.</h3>
            </div>
            <span className="wm-badge">{searchState === "loading" ? "Searching" : "Ready"}</span>
          </div>

          <label className="wm-search">
            <span className="sr-only">Search policies or claims</span>
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={searchPlaceholder}
            />
          </label>

          <div className="wm-results-grid">
            <div className="wm-results-card">
              <div className="wm-results-card__head">
                <h4>Policies</h4>
                <span>{currentPolicies.length}</span>
              </div>
              <div className="wm-results-list">
                {currentPolicies.map((policy) => (
                  <article className="wm-result-item" key={policy.id}>
                    <div>
                      <p>{policy.id}</p>
                      <strong>{policy.holder}</strong>
                    </div>
                    <span>{policy.status}</span>
                    <small>{policy.product}</small>
                    <small>{policy.nextStep}</small>
                  </article>
                ))}
              </div>
            </div>

            <div className="wm-results-card">
              <div className="wm-results-card__head">
                <h4>Claims</h4>
                <span>{currentClaims.length}</span>
              </div>
              <div className="wm-results-list">
                {currentClaims.map((claim) => (
                  <article className="wm-result-item" key={claim.id}>
                    <div>
                      <p>{claim.id}</p>
                      <strong>{claim.claimant}</strong>
                    </div>
                    <span>{claim.status}</span>
                    <small>{claim.policy}</small>
                    <small>{claim.nextStep}</small>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="wm-console__feed" aria-labelledby="feed-heading">
        <div className="wm-console__top wm-console__top--tight">
          <div>
            <p className="wm-kicker" id="feed-heading">Operational feed</p>
            <h3>What the backend just did.</h3>
          </div>
          {message ? <span className="wm-badge wm-badge--soft">{message}</span> : <span className="wm-badge wm-badge--soft">Live</span>}
        </div>

        <div className="wm-feed-list">
          {snapshot.activity.map((item) => (
            <article className={`wm-feed-item wm-feed-item--${item.tone}`} key={item.id}>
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
