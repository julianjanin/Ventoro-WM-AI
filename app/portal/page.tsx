import type { Metadata } from "next";
import Link from "next/link";
import { WealthConsole } from "../../components/wealth-console";
import { chatGPTSignOutPath, requireChatGPTUser } from "../chatgpt-auth";
import { getDashboardSnapshot } from "../../lib/wealth-engine";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Client portal | Ventoro Tech",
  description:
    "Protected private-client portal with household search, entity linkage, planning queues, and governed advisor controls.",
};

const portalMaterials = [
  "Household relationship map",
  "Tax and estate action list",
  "Document freshness queue",
  "Portfolio drift review",
] as const;

export default async function PortalPage() {
  const user = await requireChatGPTUser("/portal");
  const snapshot = getDashboardSnapshot(user.userId);
  const signOutHref = chatGPTSignOutPath("/");

  // Derived from the same snapshot the console renders, so the header numbers
  // never drift from the live workspace after an advisor runs an action.
  const openTasks = snapshot.tasks.filter(
    (task) => task.status !== "Completed",
  ).length;
  const openAlerts = snapshot.alerts.filter(
    (alert) => alert.action !== "Acknowledged by advisor",
  ).length;

  // Labelled as "loaded" / "open" so these never read as a contradiction of the
  // book-level overview strip in the console, which counts the whole practice.
  const portalHighlights = [
    {
      label: "Households loaded",
      value: String(snapshot.households.length).padStart(2, "0"),
      note: "Records available in your workspace right now",
    },
    {
      label: "Open planning items",
      value: String(openTasks).padStart(2, "0"),
      note: "Tax, estate, and portfolio follow-ups still in queue",
    },
    {
      label: "Unresolved risk flags",
      value: String(openAlerts).padStart(2, "0"),
      note: "Waiting on advisor acknowledgement",
    },
  ];

  return (
    <main className="wm-shell wm-shell--portal">
      <div className="wm-shell__glow wm-shell__glow--one" aria-hidden="true" />
      <div className="wm-shell__glow wm-shell__glow--two" aria-hidden="true" />

      <header className="wm-topbar wm-topbar--portal">
        <div className="wm-brand" aria-label="Ventoro Tech client portal">
          <span className="wm-brand__mark" aria-hidden="true">
            V
          </span>
          <span>
            <strong>Ventoro Tech</strong>
            <small>Protected client portal</small>
          </span>
        </div>

        <nav className="wm-nav" aria-label="Portal navigation">
          <Link href="/">Home</Link>
          <Link href="/strategy">Strategy brief</Link>
          <a href="#households">Households</a>
          <a href="#documents">Documents</a>
        </nav>

        <div className="wm-actions">
          <a className="wm-link" href={signOutHref}>
            Sign out
          </a>
          <span className="wm-badge wm-badge--portal">Signed in</span>
        </div>
      </header>

      <section className="wm-hero wm-hero--portal" id="top">
        <div className="wm-hero__copy">
          <p className="wm-kicker">Client portal</p>
          <h1>Welcome back, {user.displayName}.</h1>
          <p className="wm-lede">
            You&apos;re looking at the live private-client workspace from the
            advisor side. Search households, inspect planning queues, and keep
            the next action in one governed place.
          </p>

          <div className="wm-hero__actions">
            <a className="wm-button wm-button--solid" href="#households">
              Review households
            </a>
            <a className="wm-button wm-button--ghost" href={signOutHref}>
              Sign out of portal
            </a>
          </div>

          <dl className="wm-metrics wm-portal-metrics" aria-label="Portal highlights">
            {portalHighlights.map((metric) => (
              <div className="wm-metric" key={metric.label}>
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
                <p>{metric.note}</p>
              </div>
            ))}
          </dl>
        </div>

        <aside className="wm-workspace wm-portal-sidebar" aria-label="Advisor summary">
          <WealthConsole
            mode="portal"
            initialSnapshot={snapshot}
            title="The household graph is connected."
            subtitle="Search the full client record, surface the next planning task, and run a governed refresh without leaving the portal."
            searchPlaceholder="Search household, trust, entity, account, or task"
          />
        </aside>
      </section>

      <section
        className="wm-section wm-section--portal"
        id="households"
        aria-labelledby="households-heading"
      >
        <div className="wm-section__heading">
          <p className="wm-kicker">Households</p>
          <h2 id="households-heading">A single screen for the family structure.</h2>
          <p>
            The portal keeps the household, its entities, and the current
            planning queue in view so the advisor can move quickly with context.
          </p>
        </div>

        <div className="wm-card-grid">
          {snapshot.households.slice(0, 3).map((household, index) => (
            <article className="wm-card" key={household.id}>
              <span className="wm-card__step">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="wm-card__eyebrow">{household.tier}</p>
              <h3>{household.name}</h3>
              <p>{household.objective}</p>
              <p>{household.members}</p>
              <p>{household.nextReview}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="wm-section wm-section--split"
        id="documents"
        aria-labelledby="documents-heading"
      >
        <div className="wm-section__heading">
          <p className="wm-kicker">Documents</p>
          <h2 id="documents-heading">Freshness, confidence, and review status stay visible.</h2>
          <p>
            The portal keeps the current packet close to the household so the
            next planning conversation starts from approved material.
          </p>
        </div>

        <div className="wm-data-columns wm-portal-columns" aria-label="Approved materials">
          <div className="wm-data-card">
            <div className="wm-data-card__head">
              <h4>Entities</h4>
              <span>{snapshot.entities.length}</span>
            </div>
            <div className="wm-stack">
              {snapshot.entities.slice(0, 3).map((entity) => (
                <article className="wm-stack__item" key={entity.id}>
                  <div>
                    <strong>{entity.name}</strong>
                    <p>{entity.relationship}</p>
                  </div>
                  <span>{entity.status}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="wm-data-card">
            <div className="wm-data-card__head">
              <h4>Documents</h4>
              <span>{snapshot.documents.length}</span>
            </div>
            <div className="wm-stack">
              {snapshot.documents.slice(0, 3).map((document) => (
                <article className="wm-stack__item" key={document.id}>
                  <div>
                    <strong>{document.name}</strong>
                    <p>{document.type}</p>
                  </div>
                  <span>{document.confidence}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="wm-data-card">
            <div className="wm-data-card__head">
              <h4>Planning tasks</h4>
              <span>{snapshot.tasks.length}</span>
            </div>
            <div className="wm-stack">
              {snapshot.tasks.slice(0, 3).map((task) => (
                <article className="wm-stack__item" key={task.id}>
                  <div>
                    <strong>{task.title}</strong>
                    <p>{task.household}</p>
                  </div>
                  <span>{task.status}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="wm-section" aria-labelledby="materials-heading">
        <div className="wm-section__heading">
          <p className="wm-kicker">Ready for action</p>
          <h2 id="materials-heading">The next conversation starts from the latest view.</h2>
          <p>
            Advisor notes, tax items, and portfolio follow-ups are organized so
            the team can decide what to do next without reassembling the file.
          </p>
        </div>

        <div className="wm-rhythm wm-portal-materials" aria-label="Prepared materials">
          {portalMaterials.map((item, index) => (
            <div className="wm-rhythm__step" key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <p className="wm-card__eyebrow">Ready to share</p>
                <p>{item}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="wm-cta wm-cta--portal" aria-labelledby="portal-next-heading">
        <div>
          <p className="wm-kicker">Next step</p>
          <h2 id="portal-next-heading">Keep the account moving without leaving the portal.</h2>
          <p>
            If you need a team rollout or strategy review, open the brief and
            keep the workflow aligned before you sign out.
          </p>
        </div>

        <div className="wm-cta__actions">
          <a className="wm-button wm-button--solid" href="#top">
            Back to top
          </a>
          <Link className="wm-button wm-button--ghost" href="/strategy">
            Strategy brief
          </Link>
        </div>
      </section>
    </main>
  );
}
