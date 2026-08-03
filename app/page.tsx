const metrics = [
  {
    label: "Households in review",
    value: "32",
    note: "Across planning, investments, and service",
  },
  {
    label: "Open signals",
    value: "04",
    note: "Prioritized by impact, urgency, and confidence",
  },
  {
    label: "Docs verified",
    value: "18 / 24",
    note: "Source-linked evidence already attached",
  },
] as const;

const reviewSignals = [
  {
    title: "Concentration review",
    severity: "High",
    text:
      "Three positions account for 41% of liquid assets and sit outside the household target range.",
  },
  {
    title: "Beneficiary update",
    severity: "Needs attention",
    text:
      "The trust schedule references a prior designation that has not been confirmed in the latest planning packet.",
  },
  {
    title: "Cash drag",
    severity: "Medium",
    text:
      "Available cash has stayed above policy for two review cycles. The next recommendation is ready for approval.",
  },
] as const;

const operatingLoop = [
  {
    step: "Connect",
    title: "A household, not a pile of documents",
    text:
      "Bring accounts, entities, planning notes, allocations, and service tasks into one navigable view.",
  },
  {
    step: "Understand",
    title: "Every finding has a source",
    text:
      "See what is verified, what is missing, and the page or note behind each recommendation.",
  },
  {
    step: "Guide",
    title: "The advisor stays in control",
    text:
      "Review, edit, approve, defer, or request more information before anything becomes client-facing.",
  },
] as const;

const reviewRhythm = [
  "Organize the household once and keep the context connected.",
  "Make unknowns visible without burying the verified facts.",
  "Leave with a client-ready next step that the advisor owns.",
] as const;

const controlPillars = [
  "Tenant-scoped workspaces",
  "Evidence-linked recommendations",
  "Advisor-approved outputs",
] as const;

export default function Home() {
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
          <a href="#firm">For firms</a>
          <a href="#security">Security</a>
          <a href="#approach">Approach</a>
        </nav>

        <div className="wm-actions">
          <a className="wm-link" href="#contact">
            Sign in
          </a>
          <a className="wm-button wm-button--solid" href="/request-access">
            Request access
          </a>
        </div>
      </header>

      <section className="wm-hero" id="top">
        <div className="wm-hero__copy">
          <p className="wm-kicker">Private-client intelligence</p>
          <h1>See the household before the meeting.</h1>
          <p className="wm-lede">
            Ventoro turns accounts, entities, allocations, notes, and risk
            signals into one clear, evidence-backed view so advisors spend less
            time assembling the story and more time guiding the client.
          </p>

          <div className="wm-hero__actions">
            <a className="wm-button wm-button--solid" href="#approach">
              Explore the sample review
            </a>
            <a className="wm-button wm-button--ghost" href="/request-access">
              Request firm access
            </a>
          </div>

          <dl className="wm-metrics" aria-label="Workspace highlights">
            {metrics.map((metric) => (
              <div className="wm-metric" key={metric.label}>
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
                <p>{metric.note}</p>
              </div>
            ))}
          </dl>
        </div>

        <aside className="wm-workspace" aria-label="Sample review workspace">
          <div className="wm-panel">
            <div className="wm-panel__header">
              <div>
                <p className="wm-panel__eyebrow">Ventoro workspace</p>
                <h2>Live review</h2>
              </div>
              <span className="wm-badge">Advisor-controlled</span>
            </div>

            <div className="wm-review-card">
              <div className="wm-review-card__head">
                <div>
                  <p className="wm-review-card__label">Portfolio overview</p>
                  <h3>Whitaker Family</h3>
                </div>
                <div className="wm-review-card__meta">
                  <span>Last reviewed today</span>
                  <strong>18 of 24 items verified</strong>
                </div>
              </div>

              <div className="wm-stat-grid">
                {metrics.map((metric) => (
                  <div className="wm-stat" key={metric.label}>
                    <span>{metric.label}</span>
                    <strong>{metric.value}</strong>
                  </div>
                ))}
              </div>

              <div className="wm-signal">
                <div className="wm-signal__top">
                  <span>Next signal</span>
                  <strong>High</strong>
                </div>
                <h4>Concentration review</h4>
                <p>
                  Three positions account for 41% of liquid assets and sit
                  outside the household target range.
                </p>
              </div>
            </div>

            <div className="wm-signal-list" aria-label="Open review signals">
              {reviewSignals.map((signal) => (
                <article className="wm-signal-list__item" key={signal.title}>
                  <div className="wm-signal-list__head">
                    <h4>{signal.title}</h4>
                    <span>{signal.severity}</span>
                  </div>
                  <p>{signal.text}</p>
                </article>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <section
        className="wm-section"
        id="platform"
        aria-labelledby="platform-heading"
      >
        <div className="wm-section__heading">
          <p className="wm-kicker">The work behind the work</p>
          <h2 id="platform-heading">More clarity. Less assembly.</h2>
          <p>
            Wealth relationships are complex by nature. Ventoro gives that
            complexity a structure your team can actually work with.
          </p>
        </div>

        <div className="wm-card-grid">
          {operatingLoop.map((item, index) => (
            <article className="wm-card" key={item.step}>
              <span className="wm-card__step">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="wm-card__eyebrow">{item.step}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="wm-section wm-section--split"
        id="firm"
        aria-labelledby="firm-heading"
      >
        <div className="wm-section__heading">
          <p className="wm-kicker">A better review rhythm</p>
          <h2 id="firm-heading">
            Insight should feel calm, even when the household does not.
          </h2>
          <p>
            Ventoro helps your team move from scattered information to a
            confident conversation without hiding the nuance that makes private
            wealth work different.
          </p>
        </div>

        <div className="wm-rhythm">
          {reviewRhythm.map((item, index) => (
            <div className="wm-rhythm__step" key={item}>
              <span>0{index + 1}</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        className="wm-principle"
        id="approach"
        aria-labelledby="approach-heading"
      >
        <div className="wm-principle__quote">
          <p aria-hidden="true">“</p>
          <blockquote>
            Better technology should make the client feel more understood, not
            more processed.
          </blockquote>
          <p className="wm-principle__byline">The Ventoro principle</p>
        </div>

        <div className="wm-principle__panel" id="security">
          <p className="wm-kicker">Governance</p>
          <h2 id="approach-heading">Human judgment, made easier to apply.</h2>
          <p>
            Your data stays within your firm&apos;s authorized environment.
            Ventoro is designed around tenant-scoped workspaces, source-linked
            recommendations, and advisor control.
          </p>
          <ul className="wm-pill-list" aria-label="Control pillars">
            {controlPillars.map((pillar) => (
              <li key={pillar}>{pillar}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wm-cta" id="contact" aria-labelledby="contact-heading">
        <div>
          <p className="wm-kicker">Ready when you are</p>
          <h2 id="contact-heading">
            A clearer picture is a better client conversation.
          </h2>
          <p>
            Explore the fictional sample review, or speak with us about a
            private firm pilot.
          </p>
        </div>

        <div className="wm-cta__actions">
          <a className="wm-button wm-button--solid" href="#platform">
            Explore the sample review
          </a>
          <a className="wm-button wm-button--ghost" href="/request-access">
            Request access
          </a>
        </div>
      </section>

      <footer className="wm-footer">
        <div>
          <strong>Ventoro Tech</strong>
          <p>Risk intelligence for the people trusted to protect what matters.</p>
        </div>
        <p>Built for private wealth teams.</p>
      </footer>
    </main>
  );
}
