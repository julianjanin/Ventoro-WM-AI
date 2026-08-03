import type { Metadata } from "next";
import Link from "next/link";

const firmBenefits = [
  {
    title: "A cleaner service story",
    text:
      "Bring policy records, claims, and renewal work into one screen so the team can explain the next move without digging through email.",
  },
  {
    title: "A workflow your team can run",
    text:
      "Let intake, claims, and renewal work pass through machines that are visible, measurable, and easy to monitor.",
  },
  {
    title: "A product your agency can govern",
    text:
      "Keep each action behind a clear approval path with enough context to make review fast and safe.",
  },
] as const;

const accessSteps = [
  {
    step: "1",
    title: "Share the agency profile",
    text:
      "Tell us about the lines you write, team size, and whether you need personal, commercial, or both.",
  },
  {
    step: "2",
    title: "Map the operating model",
    text:
      "We review who needs access, what backend tasks matter, and how the workflow fits the agency.",
  },
  {
    step: "3",
    title: "Review the sandbox",
    text:
      "Your team gets a branded workspace that shows the live machine flow before a larger rollout.",
  },
  {
    step: "4",
    title: "Start a controlled pilot",
    text:
      "Begin with one line of business, confirm the governance pattern, and expand only after the fit is clear.",
  },
] as const;

const governancePillars = [
  "Tenant-scoped workspace",
  "Role-based agent access",
  "Machine-driven workflows",
  "Approval before anything is client-facing",
] as const;

export const metadata: Metadata = {
  title: "Request access | Ventoro Tech",
  description:
    "Agency onboarding page for Ventoro Tech, with a product story, access flow, and governance overview for insurance operations.",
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
            <small>Insurance operations command center</small>
          </span>
        </div>

        <nav className="wm-nav" aria-label="Request access page sections">
          <a href="#benefits">What firms get</a>
          <a href="#access">How access works</a>
          <a href="#security">Security</a>
          <a href="#request">Request access</a>
        </nav>

        <div className="wm-actions">
          <Link className="wm-link" href="/portal">
            Client portal
          </Link>
          <Link className="wm-button wm-button--ghost" href="/">
            Home
          </Link>
          <a className="wm-button wm-button--solid" href="#request">
            Request access
          </a>
        </div>
      </header>

      <section className="wm-hero" id="top">
        <div className="wm-hero__copy">
          <p className="wm-kicker">Agency access</p>
          <h1>Give your team a sharper way to move policy work forward.</h1>
          <p className="wm-lede">
            Ventoro helps agencies and broker teams turn policy context into a
            clear operating surface. The result is faster turnaround, less
            chasing, and a better handoff to the client.
          </p>

          <div className="wm-hero__actions">
            <a className="wm-button wm-button--solid" href="#request">
              Start the access request
            </a>
            <a className="wm-button wm-button--ghost" href="/portal">
              Open client portal
            </a>
          </div>

          <dl className="wm-metrics" aria-label="Agency access highlights">
            <div className="wm-metric">
              <dt>Lines supported</dt>
              <dd>Personal + commercial</dd>
              <p>Built for agencies that need one operating view.</p>
            </div>
            <div className="wm-metric">
              <dt>Access model</dt>
              <dd>Controlled pilot</dd>
              <p>Start small, validate fit, and expand with confidence.</p>
            </div>
            <div className="wm-metric">
              <dt>Workflow posture</dt>
              <dd>Agent-led</dd>
              <p>Every machine keeps the human reviewer in the loop.</p>
            </div>
          </dl>
        </div>

        <aside className="wm-workspace" aria-label="Access overview">
          <div className="wm-console wm-console--preview">
            <div className="wm-console__top">
              <div>
                <p className="wm-kicker">Access overview</p>
                <h2>What the first conversation covers</h2>
                <p>
                  We look at the agency structure, the lines you write, and the
                  workflow you want the backend to support.
                </p>
              </div>
              <span className="wm-badge">Pilot-ready</span>
            </div>

            <div className="wm-machine-grid">
              <article className="wm-machine">
                <div className="wm-machine__head">
                  <div>
                    <p className="wm-card__eyebrow">Onboarding</p>
                    <h3>Fit review</h3>
                  </div>
                  <span className="wm-chip wm-chip--good">ready</span>
                </div>
                <p>We map the agency flow before any broader access is granted.</p>
              </article>

              <article className="wm-machine">
                <div className="wm-machine__head">
                  <div>
                    <p className="wm-card__eyebrow">Governance</p>
                    <h3>Review path</h3>
                  </div>
                  <span className="wm-chip wm-chip--warn">watch</span>
                </div>
                <p>Approval keeps client-facing actions inside your controls.</p>
              </article>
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
            teams that need context, evidence, and next steps to stay aligned.
          </p>
        </div>

        <div className="wm-card-grid">
          {firmBenefits.map((item, index) => (
            <article className="wm-card" key={item.title}>
              <span className="wm-card__step">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="wm-card__eyebrow">Agency value</p>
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
            The process is simple: understand the agency, validate the fit, and
            only then move into a broader pilot.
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
            Access should be earned, scoped, and easy to govern. It should not
            feel like a shortcut around the agency&apos;s process.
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
          <h2 id="request-heading">Send us the agency profile and we&apos;ll shape the next step.</h2>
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
          <p>Insurance software for firms that want more clarity, less assembly.</p>
        </div>
        <p>Agency-facing page with the same visual language as the homepage.</p>
      </footer>
    </main>
  );
}
