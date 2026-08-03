import type { Metadata } from "next";

const firmBenefits = [
  {
    title: "A cleaner client story",
    text:
      "See holdings, planning context, service tasks, and advisor notes in one place so the next conversation starts with a full picture.",
  },
  {
    title: "A workflow the team can follow",
    text:
      "Move from intake to review to approval without losing source links, context, or the person responsible for the final call.",
  },
  {
    title: "A product your firm can govern",
    text:
      "Separate what is verified from what still needs attention, and keep every recommendation inside the advisor-controlled process.",
  },
] as const;

const accessSteps = [
  {
    step: "1",
    title: "Share the firm profile",
    text:
      "Tell us about your model, your team size, and the types of client relationships you support.",
  },
  {
    step: "2",
    title: "Map the operating model",
    text:
      "We review who needs access, what sources matter, and how the workflow should fit planning, investments, and service.",
  },
  {
    step: "3",
    title: "Review the sandbox",
    text:
      "Your team gets a firm-branded sample workspace that shows the review rhythm before any broader rollout.",
  },
  {
    step: "4",
    title: "Move into a controlled pilot",
    text:
      "Start small, confirm governance, and expand only once the experience fits the way your advisors actually work.",
  },
] as const;

const governancePillars = [
  "Tenant-scoped firm workspace",
  "Role-based advisor access",
  "Source-linked recommendations",
  "Approval before anything is client-facing",
] as const;

const requestNotes = [
  "Firm name and primary office location",
  "Team size and service model",
  "What you want to improve first",
] as const;

export const metadata: Metadata = {
  title: "Request access | Ventoro Tech",
  description:
    "A sales-style access page for wealth management firms exploring Ventoro Tech, with a clear fit story, access flow, and governance overview.",
};

export default function RequestAccessPage() {
  return (
    <main className="wm-shell">
      <div className="wm-shell__glow wm-shell__glow--one" aria-hidden="true" />
      <div className="wm-shell__glow wm-shell__glow--two" aria-hidden="true" />

      <header className="wm-topbar">
        <div className="wm-brand" aria-label="Ventoro Tech">
          <span className="wm-brand__mark" aria-hidden="true">
            V
          </span>
          <span>
            <strong>Ventoro Tech</strong>
            <small>Wealth management intelligence workspace</small>
          </span>
        </div>

        <nav className="wm-nav" aria-label="Request access page sections">
          <a href="#benefits">What firms get</a>
          <a href="#access">How access works</a>
          <a href="#security">Security</a>
          <a href="#request">Request access</a>
        </nav>

        <div className="wm-actions">
          <a className="wm-link" href="/portal">
            Client portal
          </a>
          <a className="wm-button wm-button--ghost" href="/">
            Home
          </a>
          <a className="wm-button wm-button--solid" href="#request">
            Request access
          </a>
        </div>
      </header>

      <section className="wm-hero" id="top">
        <div className="wm-hero__copy">
          <p className="wm-kicker">Firm access</p>
          <h1>Give your advisors a sharper way to show the client story.</h1>
          <p className="wm-lede">
            Ventoro helps wealth management firms turn household context into a
            clear, evidence-backed workspace. The result is a calmer review
            process, faster preparation, and a better handoff to the client or
            household meeting.
          </p>

          <div className="wm-hero__actions">
            <a className="wm-button wm-button--solid" href="#request">
              Start the access request
            </a>
            <a className="wm-button wm-button--ghost" href="/portal">
              Sign in to client portal
            </a>
          </div>

          <dl className="wm-metrics" aria-label="Firm access highlights">
            <div className="wm-metric">
              <dt>Firms supported</dt>
              <dd>RIA + private wealth</dd>
              <p>Built for teams that need a firm-wide operating view.</p>
            </div>
            <div className="wm-metric">
              <dt>Access model</dt>
              <dd>Controlled pilot</dd>
              <p>Start small, validate fit, and expand with confidence.</p>
            </div>
            <div className="wm-metric">
              <dt>Review posture</dt>
              <dd>Advisor-led</dd>
              <p>Every recommendation stays inside the human approval loop.</p>
            </div>
          </dl>
        </div>

        <aside className="wm-workspace" aria-label="Access overview">
          <div className="wm-panel">
            <div className="wm-panel__header">
              <div>
                <p className="wm-panel__eyebrow">Access overview</p>
                <h2>What the first conversation covers</h2>
              </div>
              <span className="wm-badge">Sales-ready</span>
            </div>

            <div className="wm-review-card">
              <div className="wm-review-card__head">
                <div>
                  <p className="wm-review-card__label">Firm profile</p>
                  <h3>Explore a private pilot</h3>
                </div>
                <div className="wm-review-card__meta">
                  <span>Designed for</span>
                  <strong>Wealth management teams</strong>
                </div>
              </div>

              <div className="wm-stat-grid">
                <div className="wm-stat">
                  <span>What you get</span>
                  <strong>Firm-specific workflow</strong>
                </div>
                <div className="wm-stat">
                  <span>What we review</span>
                  <strong>Operating model + governance</strong>
                </div>
                <div className="wm-stat">
                  <span>What comes next</span>
                  <strong>Sandbox and pilot</strong>
                </div>
              </div>

              <div className="wm-signal">
                <div className="wm-signal__top">
                  <span>Access request focus</span>
                  <strong>High fit</strong>
                </div>
                <h4>What we want to understand</h4>
                <p>
                  Your team structure, service model, and the review rhythm you
                  want to improve first.
                </p>
              </div>
            </div>

            <div className="wm-signal-list" aria-label="Request checklist">
              {requestNotes.map((note) => (
                <article className="wm-signal-list__item" key={note}>
                  <div className="wm-signal-list__head">
                    <h4>{note}</h4>
                    <span>Helpful</span>
                  </div>
                  <p>
                    Clear, lightweight context helps us shape a more relevant
                    pilot.
                  </p>
                </article>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <section
        className="wm-section"
        id="benefits"
        aria-labelledby="benefits-heading"
      >
        <div className="wm-section__heading">
          <p className="wm-kicker">What firms get</p>
          <h2 id="benefits-heading">Substance beyond the landing page.</h2>
          <p>
            Ventoro is not just a prettier dashboard. It is a working layer for
            advisors who need context, evidence, and next steps to stay aligned
            across the firm.
          </p>
        </div>

        <div className="wm-card-grid">
          {firmBenefits.map((item, index) => (
            <article className="wm-card" key={item.title}>
              <span className="wm-card__step">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="wm-card__eyebrow">Firm value</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="wm-section wm-section--split"
        id="access"
        aria-labelledby="access-heading"
      >
        <div className="wm-section__heading">
          <p className="wm-kicker">How access works</p>
          <h2 id="access-heading">A controlled path from interest to rollout.</h2>
          <p>
            We keep the process simple: understand the firm, validate the fit,
            and only then move into a broader pilot.
          </p>
        </div>

        <div className="wm-rhythm" aria-label="Access steps">
          {accessSteps.map((item) => (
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
        id="security"
        aria-labelledby="security-heading"
      >
        <div className="wm-principle__quote">
          <p aria-hidden="true">“</p>
          <blockquote>
            Access should be earned, scoped, and easy to govern. It should never
            feel like a shortcut around the firm&apos;s process.
          </blockquote>
          <p className="wm-principle__byline">Security and governance first</p>
        </div>

        <div className="wm-principle__panel">
          <p className="wm-kicker">Security</p>
          <h2 id="security-heading">Designed around firm control.</h2>
          <p>
            The access experience is built to support review, supervision, and
            separation of responsibilities. Your team stays in charge of what
            is visible, what is approved, and what moves forward.
          </p>
          <ul className="wm-pill-list" aria-label="Governance pillars">
            {governancePillars.map((pillar) => (
              <li key={pillar}>{pillar}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wm-cta" id="request" aria-labelledby="request-heading">
        <div>
          <p className="wm-kicker">Request access</p>
          <h2 id="request-heading">Send us the firm profile and we&apos;ll shape the next step.</h2>
          <p>
            Start here if you want a private walkthrough, a sandbox review, or
            a pilot discussion for your team.
          </p>
        </div>

        <div className="wm-cta__actions">
          <a className="wm-button wm-button--solid" href="#top">
            Request access
          </a>
          <a className="wm-button wm-button--ghost" href="/portal">
            Open client portal
          </a>
        </div>
      </section>

      <footer className="wm-footer">
        <div>
          <strong>Ventoro Tech</strong>
          <p>Private wealth software for firms that want more clarity, less assembly.</p>
        </div>
        <p>Firm-facing page with the same WM design language as the homepage.</p>
      </footer>
    </main>
  );
}
