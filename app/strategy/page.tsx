import type { Metadata } from "next";
import Link from "next/link";

const pillars = [
  {
    title: "Unified client and household data foundation",
    why: "Fragmented holdings across custodians, trusts, entities, and alternatives destroy personalization and risk visibility.",
    engineering: [
      "API-first data fabric with real-time and batch connectors to custodians, CRM, PMS, tax systems, and external market data.",
      "Entity-resolution and householding graph that links people, trusts, LLCs, beneficiaries, and cash-flow relationships.",
      "MDM, lineage, freshness scoring, and a semantic layer for financial concepts.",
      "Zero-trust deployment with row-level or attribute-based access control and tamper-evident audit logs.",
    ],
  },
  {
    title: "Portfolio construction, optimization, and rebalancing",
    why: "HNW portfolios need multi-objective optimization across tax, liquidity, concentration, ESG, and estate goals.",
    engineering: [
      "Multi-objective solver for tax-aware, liquidity-aware, and constraint-driven portfolio construction.",
      "Monitoring agents that detect drift, tax-loss opportunities, wash-sale issues, and direct-indexing windows.",
      "Monte Carlo, scenario, and stress testing with explainable outputs.",
      "Human approval gates and versioned IPS constraints before trades are sent to OMS flows.",
    ],
  },
  {
    title: "Tax, estate, and structure intelligence",
    why: "Trust administration and entity complexity create high-friction work that should be machine-assisted.",
    engineering: [
      "Document intelligence for trusts, operating agreements, tax returns, and K-1s with confidence scoring.",
      "Scenario modeling for federal, state, and international tax rules, basis, and projected retirement distributions.",
      "Knowledge-graph visualizations of ownership and control under different planning paths.",
      "Proactive agents that flag outdated provisions and draft recommendations with citations to source docs.",
    ],
  },
  {
    title: "Agentic advisor co-pilot and workflow automation",
    why: "Advisors spend too much time on non-client work that can be orchestrated and reviewed by software.",
    engineering: [
      "Specialized agents for research synthesis, meeting prep, compliance screening, onboarding, and operations.",
      "An orchestrator with shared memory, tool calling, and goal prioritization while keeping specialist agents simple.",
      "RAG grounded in firm knowledge, client data, and approved research with source attribution.",
      "Human-in-the-loop checkpoints and configurable autonomy from draft-only to bounded autopilot.",
    ],
  },
  {
    title: "Real-time risk, compliance, and regulatory agents",
    why: "Fiduciary duty and recordkeeping require the same controls for agents that humans must follow.",
    engineering: [
      "Continuous monitoring for communications, marketing materials, trade patterns, concentration, and IPS drift.",
      "Policy-as-code guardrails with rules and classifiers that scope every action to regulation and suitability data.",
      "Decision provenance across inputs, prompts, sources, approvals, and outcomes in tamper-evident logs.",
      "Model risk governance, versioning, drift detection, and oversight aligned to high-risk AI principles.",
    ],
  },
  {
    title: "Behavioral insights and next-best-action intelligence",
    why: "Anticipatory service depends on understanding client behavior, life events, and reaction patterns.",
    engineering: [
      "Behavioral modeling that blends sentiment, reaction-to-volatility, and psychographic clustering.",
      "Next-best-action engine that prioritizes liquidity events, tax windows, estate needs, and suitability triggers.",
      "Secure client portal and conversational interface with strong governance over factual and contextual output.",
      "Meeting intelligence that extracts action items and updates CRM records with consent and review.",
    ],
  },
  {
    title: "Research synthesis and alternative asset intelligence",
    why: "Advisors need fast, grounded synthesis across public markets, private markets, and proprietary research.",
    engineering: [
      "Secure RAG across proprietary research, approved external feeds, filings, transcripts, and alternative data.",
      "Research agents that produce theses, due diligence summaries, and portfolio impact analysis.",
      "Event-driven alerts with household-level impact scoring.",
      "Citation-rich outputs so every recommendation can be traced to its evidence.",
    ],
  },
  {
    title: "Enterprise security, governance, and scalability",
    why: "Trust, auditability, and platform resilience are core product features, not back-office details.",
    engineering: [
      "Zero-trust architecture with FIPS-grade encryption, customer-managed keys, and tenant isolation options.",
      "Observability for traces, latency, cost, refusal rates, override rates, and outcome quality metrics.",
      "Model governance for versioning, approvals, testing, and continuous evaluation.",
      "Hybrid model strategy that uses deterministic rules and smaller models where appropriate.",
    ],
  },
] as const;

const priorities = [
  "Start with the highest-ROI internal workflows: meeting prep, research synthesis, document processing, onboarding, and compliance monitoring.",
  "Build the governed data foundation first, because every downstream agent depends on clean connectors and entity resolution.",
  "Design for progressive autonomy with clear human approval boundaries and reproducibility from the beginning.",
  "Measure advisor capacity, advice quality, compliance strength, and client outcomes instead of raw adoption alone.",
  "Prefer composable APIs and explicit workflows so the firm can swap components without rebuilding the operating model.",
] as const;

export const metadata: Metadata = {
  title: "Strategy brief | Ventoro Tech",
  description:
    "A structured platform brief for the wealth management intelligence stack: data foundation, portfolio optimization, tax intelligence, agentic workflows, compliance, and security.",
};

export default function StrategyPage() {
  return (
    <main className="wm-shell">
      <div className="wm-shell__glow wm-shell__glow--one" aria-hidden="true" />
      <div className="wm-shell__glow wm-shell__glow--two" aria-hidden="true" />

      <header className="wm-topbar">
        <div className="wm-brand" aria-label="Ventoro Tech strategy brief">
          <span className="wm-brand__mark" aria-hidden="true">
            V
          </span>
          <span>
            <strong>Ventoro Tech</strong>
            <small>Strategy brief</small>
          </span>
        </div>

        <nav className="wm-nav" aria-label="Strategy navigation">
          <a href="#summary">Summary</a>
          <a href="#pillars">Pillars</a>
          <a href="#priorities">Priorities</a>
          <a href="#next">Next</a>
        </nav>

        <div className="wm-actions">
          <Link className="wm-link" href="/">
            Home
          </Link>
          <Link className="wm-button wm-button--solid" href="/portal">
            Open portal
          </Link>
        </div>
      </header>

      <section className="wm-hero wm-hero--portal" id="summary">
        <div className="wm-hero__copy">
          <p className="wm-kicker">Platform brief</p>
          <h1>Wealth management needs a governed intelligence stack.</h1>
          <p className="wm-lede">
            The opportunity is not a single model or a single dashboard. It is a
            composable operating system that unifies client data, improves
            advice quality, and keeps regulated work auditable from end to end.
          </p>

          <div className="wm-hero__actions">
            <a className="wm-button wm-button--solid" href="#pillars">
              Review the pillars
            </a>
            <a className="wm-button wm-button--ghost" href="#priorities">
              See the priorities
            </a>
          </div>

          <dl className="wm-metrics" aria-label="Strategy highlights">
            <div className="wm-metric">
              <dt>Core thesis</dt>
              <dd>Governed intelligence</dd>
              <p>Useful AI should amplify advisor judgment, not replace it.</p>
            </div>
            <div className="wm-metric">
              <dt>Delivery pattern</dt>
              <dd>API-first</dd>
              <p>Composable systems make the platform safer to evolve.</p>
            </div>
            <div className="wm-metric">
              <dt>Rollout posture</dt>
              <dd>Progressive</dd>
              <p>Start with internal workflows before client-facing automation.</p>
            </div>
            <div className="wm-metric">
              <dt>Control plane</dt>
              <dd>Human-approved</dd>
              <p>Material recommendations should always pass review gates.</p>
            </div>
          </dl>
        </div>

        <aside className="wm-workspace" aria-label="Strategy summary panel">
          <div className="wm-console">
            <div className="wm-console__top">
              <div>
                <p className="wm-kicker">Executive takeaway</p>
                <h2>Build the foundation before the agents.</h2>
                <p>
                  If the data layer, entity graph, and audit controls are right,
                  the advisor copilot becomes much easier to trust and scale.
                </p>
              </div>
              <span className="wm-badge">Brief</span>
            </div>

            <div className="wm-entity-map" aria-label="Platform layers">
              <div className="wm-entity-node wm-entity-node--strong">Data fabric</div>
              <div className="wm-entity-node">Householding graph</div>
              <div className="wm-entity-node">Decision intelligence</div>
              <div className="wm-entity-node">Compliance guardrails</div>
              <div className="wm-entity-node wm-entity-node--muted">Observability</div>
            </div>
          </div>
        </aside>
      </section>

      <section className="wm-section" id="pillars" aria-labelledby="pillars-heading">
        <div className="wm-section__heading">
          <p className="wm-kicker">Eight pillars</p>
          <h2 id="pillars-heading">The platform is a stack, not a feature list.</h2>
          <p>
            Each pillar below translates the pasted requirements into a concrete
            product lane with a clear why and a pragmatic engineering shape.
          </p>
        </div>

        <div className="wm-strategy-grid">
          {pillars.map((pillar, index) => (
            <article className="wm-strategy-card" key={pillar.title}>
              <div className="wm-strategy-card__head">
                <span className="wm-card__step">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="wm-card__eyebrow">Pillar</p>
              </div>
              <h3>{pillar.title}</h3>
              <p className="wm-strategy-card__why">{pillar.why}</p>
              <ul className="wm-strategy-card__list">
                {pillar.engineering.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="wm-section wm-section--split" id="priorities" aria-labelledby="priorities-heading">
        <div className="wm-section__heading">
          <p className="wm-kicker">Implementation priorities</p>
          <h2 id="priorities-heading">Sequence the work to reduce risk and increase trust.</h2>
          <p>
            The first release should win internal adoption, establish the data
            model, and prove governance before anything client-facing becomes
            more autonomous.
          </p>
        </div>

        <div className="wm-rhythm">
          {priorities.map((priority, index) => (
            <div className="wm-rhythm__step" key={priority}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <p className="wm-card__eyebrow">Priority</p>
                <p>{priority}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="wm-section" aria-labelledby="next-heading" id="next">
        <div className="wm-section__heading">
          <p className="wm-kicker">Operating principles</p>
          <h2 id="next-heading">What should guide the build.</h2>
        </div>

        <div className="wm-card-grid">
          <article className="wm-card">
            <span className="wm-card__step">01</span>
            <p className="wm-card__eyebrow">Governed by default</p>
            <h3>Every action should be explainable and reviewable.</h3>
            <p>Use provenance, permissioning, and logs as product features.</p>
          </article>
          <article className="wm-card">
            <span className="wm-card__step">02</span>
            <p className="wm-card__eyebrow">Composable architecture</p>
            <h3>Prefer explicit services over opaque monoliths.</h3>
            <p>That keeps the stack adaptable as models and providers change.</p>
          </article>
          <article className="wm-card">
            <span className="wm-card__step">03</span>
            <p className="wm-card__eyebrow">Advisor-first UX</p>
            <h3>The interface should shorten the path to judgment.</h3>
            <p>Surface the next decision, not just the next piece of data.</p>
          </article>
        </div>
      </section>

      <section className="wm-cta" aria-labelledby="brief-cta-heading">
        <div>
          <p className="wm-kicker">Next step</p>
          <h2 id="brief-cta-heading">Use the brief to shape the first real build.</h2>
          <p>
            The site and portal now tell the same story: governed intelligence
            for private wealth teams, with the data foundation, workflows, and
            controls needed to scale safely.
          </p>
        </div>

        <div className="wm-cta__actions">
          <Link className="wm-button wm-button--solid" href="/portal">
            Open portal
          </Link>
          <Link className="wm-button wm-button--ghost" href="/">
            Back home
          </Link>
        </div>
      </section>
    </main>
  );
}
