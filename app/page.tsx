import Link from "next/link";
import { WealthConsole } from "../components/wealth-console";
import { getDashboardSnapshot } from "../lib/wealth-engine";

export const dynamic = "force-dynamic";

const capabilityCards = [
  {
    title: "Unified household data",
    text:
      "Bring custodial, CRM, document, and relationship data into one governed client picture.",
  },
  {
    title: "Portfolio intelligence",
    text:
      "Keep tax, liquidity, concentration, and estate constraints visible before a recommendation is made.",
  },
  {
    title: "Advisor copilot",
    text:
      "Draft meeting prep, task follow-ups, and policy-aware actions without losing human review.",
  },
  {
    title: "Governed operations",
    text:
      "Monitor access, provenance, and audit trails so the team can move fast without sacrificing control.",
  },
] as const;

const workflowSteps = [
  {
    step: "01",
    title: "Connect the data fabric",
    text:
      "Ingest custodians, CRM, tax systems, and alternative platforms into a single private-client layer.",
  },
  {
    step: "02",
    title: "Resolve the household graph",
    text:
      "Link individuals, trusts, LLCs, and beneficiaries so advisors can see the full structure at once.",
  },
  {
    step: "03",
    title: "Turn context into action",
    text:
      "Surface tax, compliance, and planning work in the same workspace the team uses to make decisions.",
  },
] as const;

const pillarHighlights = [
  "Tax-aware optimization",
  "Entity resolution",
  "Planning task queues",
  "Advisor approval gates",
  "Document intelligence",
  "Compliance monitoring",
  "Behavioral signals",
  "Research synthesis",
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
            <small>Wealth management intelligence workspace</small>
          </span>
        </div>

        <nav className="wm-nav" aria-label="Primary">
          <a href="#platform">Platform</a>
          <a href="#workflow">Workflow</a>
          <a href="#governance">Governance</a>
          <a href="#portal">Portal</a>
        </nav>

        <div className="wm-actions">
          <Link className="wm-link" href="/strategy">
            Strategy brief
          </Link>
          <Link className="wm-button wm-button--solid" href="/portal">
            Open portal
          </Link>
        </div>
      </header>

      <section className="wm-hero" id="top">
        <div className="wm-hero__copy">
          <p className="wm-kicker">Private-client intelligence</p>
          <h1>See the household before the meeting.</h1>
          <p className="wm-lede">
            Ventoro turns fragmented holdings, entity structures, tax context,
            and advisor workflows into one governed command center for family
            offices and private wealth teams.
          </p>

          <div className="wm-hero__actions">
            <a className="wm-button wm-button--solid" href="#platform">
              Explore the platform
            </a>
            <Link className="wm-button wm-button--ghost" href="/strategy">
              Read the strategy brief
            </Link>
          </div>

          <dl className="wm-metrics" aria-label="Platform highlights">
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
          <WealthConsole
            mode="home"
            initialSnapshot={snapshot}
            title="The platform is already reading the household graph."
            subtitle="Run a refresh, link entities, review portfolio drift, or sweep for governance exceptions from the same workspace."
          />
        </aside>
      </section>

      <section
        className="wm-section"
        id="platform"
        aria-labelledby="platform-heading"
      >
        <div className="wm-section__heading">
          <p className="wm-kicker">What it does</p>
          <h2 id="platform-heading">
            Eight disciplines, one private-client operating layer.
          </h2>
          <p>
            The experience is built around the hard parts of HNW advice:
            unifying data, understanding structure, shaping portfolios, and
            keeping the work auditable.
          </p>
        </div>

        <div className="wm-card-grid">
          {capabilityCards.map((card, index) => (
            <article className="wm-card" key={card.title}>
              <span className="wm-card__step">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="wm-card__eyebrow">Live capability</p>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="wm-section wm-section--split"
        id="workflow"
        aria-labelledby="workflow-heading"
      >
        <div className="wm-section__heading">
          <p className="wm-kicker">Workflow</p>
          <h2 id="workflow-heading">Built like an operating room, not a brochure.</h2>
          <p>
            The firm sees the next meeting, the next task, and the next risk in
            the same place. That keeps judgment in the loop while the machine
            handles the assembly work.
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

      <section className="wm-principle" id="governance" aria-labelledby="governance-heading">
        <div className="wm-principle__quote">
          <p aria-hidden="true">“</p>
          <blockquote>
            A clearer picture is a better client conversation.
          </blockquote>
          <p className="wm-principle__byline">Advisor-controlled and auditable</p>
        </div>

        <div className="wm-principle__panel">
          <p className="wm-kicker">Governance</p>
          <h2 id="governance-heading">The platform keeps supervision visible.</h2>
          <p>
            Permissions, review gates, and evidence trails stay in front of the
            user so regulated work can move without turning into a black box.
          </p>
          <ul className="wm-pill-list" aria-label="Platform pillars">
            {pillarHighlights.map((pillar) => (
              <li key={pillar}>{pillar}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wm-cta" id="portal" aria-labelledby="portal-heading">
        <div>
          <p className="wm-kicker">Portal</p>
          <h2 id="portal-heading">The household workspace is part of the product.</h2>
          <p>
            Open the protected portal to search the live household graph, review
            documents, and move planning work forward from one governed view.
          </p>
        </div>

        <div className="wm-cta__actions">
          <Link className="wm-button wm-button--solid" href="/portal">
            Open portal
          </Link>
          <Link className="wm-button wm-button--ghost" href="/strategy">
            See the strategy
          </Link>
        </div>
      </section>

      <footer className="wm-footer">
        <div>
          <strong>Ventoro Tech</strong>
          <p>Private-client intelligence for firms that want clarity, not assembly.</p>
        </div>
        <p>Built around governed data, advisor workflows, and a premium visual system.</p>
      </footer>
    </main>
  );
}
