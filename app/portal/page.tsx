import type { Metadata } from "next";
import Link from "next/link";
import { InsuranceConsole } from "../../components/insurance-console";
import { chatGPTSignOutPath, requireChatGPTUser } from "../chatgpt-auth";
import { getDashboardSnapshot } from "../../lib/insurance-engine";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Client portal | Ventoro Tech",
  description:
    "Protected insurance client portal with live policy search, claims routing, and renewal controls powered by backend machines.",
};

const portalHighlights = [
  {
    label: "Active policies",
    value: "42",
    note: "Across personal and commercial lines",
  },
  {
    label: "Open claims",
    value: "14",
    note: "Three ready for next-step review",
  },
  {
    label: "Documents pending",
    value: "06",
    note: "Uploads, signatures, and endorsements",
  },
] as const;

const portalMaterials = [
  "Coverage summary PDF",
  "Loss notice form",
  "Certificate request queue",
  "Renewal checklist",
] as const;

export default async function PortalPage() {
  const user = await requireChatGPTUser("/portal");
  const snapshot = getDashboardSnapshot();
  const signOutHref = chatGPTSignOutPath("/");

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
          <Link href="/request-access">Request access</Link>
          <a href="#coverage">Coverage</a>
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
            You&apos;re looking at the live insurance backend from the policyholder
            side. Search records, advance claims, and keep the renewal work in
            one place.
          </p>

          <div className="wm-hero__actions">
            <a className="wm-button wm-button--solid" href="#coverage">
              Review coverage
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

        <aside className="wm-workspace wm-portal-sidebar" aria-label="Account summary">
          <InsuranceConsole
            mode="portal"
            initialSnapshot={snapshot}
            title="Policyholder tools are connected."
            subtitle="Search the account, inspect the claims queue, and run a backend cycle without leaving the portal."
            searchPlaceholder="Search policy ID, claimant, or product"
          />
        </aside>
      </section>

      <section
        className="wm-section wm-section--portal"
        id="coverage"
        aria-labelledby="coverage-heading"
      >
        <div className="wm-section__heading">
          <p className="wm-kicker">Coverage</p>
          <h2 id="coverage-heading">The account view now feels like a real product.</h2>
          <p>
            Policy records, claims, and document requests are laid out in a way
            that is easy to scan and easy to act on.
          </p>
        </div>

        <div className="wm-card-grid">
          {snapshot.policies.slice(0, 3).map((policy, index) => (
            <article className="wm-card" key={policy.id}>
              <span className="wm-card__step">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="wm-card__eyebrow">{policy.status}</p>
              <h3>{policy.holder}</h3>
              <p>{policy.product}</p>
              <p>{policy.nextStep}</p>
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
          <h2 id="documents-heading">Client-ready materials that stay easy to find.</h2>
          <p>
            The portal keeps the current packet in view so the next claim,
            renewal, or certificate request starts from the latest approved file.
          </p>
        </div>

        <div className="wm-rhythm wm-portal-materials" aria-label="Approved materials">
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
            If you need a team rollout or a broker access review, head back to
            the request page after you sign out.
          </p>
        </div>

        <div className="wm-cta__actions">
          <a className="wm-button wm-button--solid" href="#top">
            Back to top
          </a>
          <Link className="wm-button wm-button--ghost" href="/request-access">
            Request access
          </Link>
        </div>
      </section>
    </main>
  );
}
