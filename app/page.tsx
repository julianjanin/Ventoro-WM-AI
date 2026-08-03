import Link from "next/link";
import { InsuranceConsole } from "../components/insurance-console";
import { getDashboardSnapshot } from "../lib/insurance-engine";

export const dynamic = "force-dynamic";

const platformCards = [
  {
    title: "Smart intake",
    text:
      "Capture applications, sort attachments, and route incomplete files before they slow the queue.",
  },
  {
    title: "Claims triage",
    text:
      "Rank urgency, schedule adjusters, and keep reserves visible while the case is moving.",
  },
  {
    title: "Renewal automation",
    text:
      "Bundle expiring policies, payment reminders, and broker tasks into one working batch.",
  },
  {
    title: "Document vault",
    text:
      "Keep certificates, endorsements, and policy docs searchable from a single policy record.",
  },
] as const;

const workflowSteps = [
  {
    step: "01",
    title: "Connect the carriers",
    text:
      "Bring policy files, claim records, and renewal dates into one live operations layer.",
  },
  {
    step: "02",
    title: "Let the machines work",
    text:
      "Run intake, claims, and renewal cycles from the dashboard so work moves without manual chasing.",
  },
  {
    step: "03",
    title: "Keep humans in control",
    text:
      "Every cycle lands in a visible feed with an audit trail, so the team can approve the next step.",
  },
] as const;

export default function Home() {
  const snapshot = getDashboardSnapshot();

  return (
    <main className="wm-shell">
      <div className="wm-shell__glow wm-shell__glow--one" aria-hidden="true" />
      <div className="wm-shell__glow wm-shell__glow--two" aria-hidden="true" />

      <header className="wm-topbar">
        <div className="wm-brand" aria-label="Ventoro Tech home">
          <span className="wm-brand__mark" aria-hidden="true">
            V
          </span>
          <span>
            <strong>Ventoro Tech</strong>
            <small>Insurance operations command center</small>
          </span>
        </div>

        <nav className="wm-nav" aria-label="Primary">
          <a href="#machines">Machines</a>
          <a href="#platform">Platform</a>
          <a href="#workflow">Workflow</a>
          <a href="#portal">Portal</a>
        </nav>

        <div className="wm-actions">
          <Link className="wm-link" href="/portal">
            Client portal
          </Link>
          <Link className="wm-button wm-button--solid" href="/request-access">
            Request access
          </Link>
        </div>
      </header>

      <section className="wm-hero" id="top">
        <div className="wm-hero__copy">
          <p className="wm-kicker">Insurance operations</p>
          <h1>Run the policy book like a command center.</h1>
          <p className="wm-lede">
            Ventoro turns intake, claims, renewals, and document routing into a
            clear operating system so your team can move faster without losing
            control, context, or the audit trail.
          </p>

          <div className="wm-hero__actions">
            <a className="wm-button wm-button--solid" href="#machines">
              Explore the live machines
            </a>
            <Link className="wm-button wm-button--ghost" href="/portal">
              Open client portal
            </Link>
          </div>

          <dl className="wm-metrics" aria-label="Operations highlights">
            {snapshot.overview.map((metric) => (
              <div className="wm-metric" key={metric.label}>
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
                <p>{metric.note}</p>
              </div>
            ))}
          </dl>
        </div>

        <aside className="wm-workspace" aria-label="Live operations board">
          <InsuranceConsole
            mode="home"
            initialSnapshot={snapshot}
            title="The backend machines are live."
            subtitle="Run an intake, claims, or renewal cycle directly from the page and watch the queue change."
          />
        </aside>
      </section>

      <section
        className="wm-section"
        id="machines"
        aria-labelledby="machines-heading"
      >
        <div className="wm-section__heading">
          <p className="wm-kicker">What it does</p>
          <h2 id="machines-heading">Three machines. One control plane.</h2>
          <p>
            The site is now built around actual operational moves rather than
            static marketing copy. Each lane has a purpose, a queue, and a
            visible result.
          </p>
        </div>

        <div className="wm-card-grid">
          {platformCards.map((card, index) => (
            <article className="wm-card" key={card.title}>
              <span className="wm-card__step">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="wm-card__eyebrow">Live feature</p>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="wm-section wm-section--split"
        id="platform"
        aria-labelledby="platform-heading"
      >
        <div className="wm-section__heading">
          <p className="wm-kicker">Platform</p>
          <h2 id="platform-heading">Designed to feel like operations, not a demo.</h2>
          <p>
            The layout borrows from a control room: strong hierarchy, readable
            cards, live status, and visible machine behavior instead of generic
            product fluff.
          </p>
        </div>

        <div className="wm-rhythm">
          {workflowSteps.map((item) => (
            <div className="wm-rhythm__step" key={item.step}>
              <span>{item.step}</span>
              <div>
                <p className="wm-card__eyebrow">{item.title}</p>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        className="wm-principle"
        id="workflow"
        aria-labelledby="workflow-heading"
      >
        <div className="wm-principle__quote">
          <p aria-hidden="true">“</p>
          <blockquote>
            Real insurance software should reduce the amount of looking around
            and increase the amount of getting things done.
          </blockquote>
          <p className="wm-principle__byline">Live product, not a mockup</p>
        </div>

        <div className="wm-principle__panel">
          <p className="wm-kicker">What ships with the site</p>
          <h2 id="workflow-heading">Machine-driven workflows with an audit trail.</h2>
          <p>
            Intake, claims, and renewals all run through backend endpoints.
            Every action updates the feed so the team can see exactly what the
            system changed.
          </p>
          <ul className="wm-pill-list" aria-label="Product pillars">
            <li>Live machine runs</li>
            <li>Policy and claim search</li>
            <li>Portal-specific account view</li>
            <li>Clear audit feed</li>
          </ul>
        </div>
      </section>

      <section className="wm-cta" id="portal" aria-labelledby="portal-heading">
        <div>
          <p className="wm-kicker">Portal</p>
          <h2 id="portal-heading">The client portal is part of the product now.</h2>
          <p>
            Open the protected portal for a policyholder view, search the live
            backend, and push claim or renewal updates from the same engine.
          </p>
        </div>

        <div className="wm-cta__actions">
          <Link className="wm-button wm-button--solid" href="/portal">
            Open portal
          </Link>
          <Link className="wm-button wm-button--ghost" href="/request-access">
            Request access
          </Link>
        </div>
      </section>

      <footer className="wm-footer">
        <div>
          <strong>Ventoro Tech</strong>
          <p>Insurance operations for teams that want real status, not slideware.</p>
        </div>
        <p>Built around live backend machines and a cleaner visual system.</p>
      </footer>
    </main>
  );
}
