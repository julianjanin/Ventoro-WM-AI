import type { Metadata } from "next";
import { chatGPTSignOutPath, requireChatGPTUser } from "../chatgpt-auth";

export const dynamic = "force-dynamic";

const portalHighlights = [
  {
    label: "Today",
    value: "2 reviews",
    note: "Prepared for the morning meeting",
  },
  {
    label: "Approvals",
    value: "3 pending",
    note: "Waiting on advisor review",
  },
  {
    label: "Client-ready",
    value: "8 assets",
    note: "Approved and ready to share",
  },
] as const;

const portalQueue = [
  {
    title: "Cash rebalancing note",
    status: "Ready",
    text:
      "The client summary is complete, with source links attached to the latest allocation review and next-step suggestion.",
  },
  {
    title: "Beneficiary update",
    status: "Needs signoff",
    text:
      "The trust language has been checked against the planning packet. One final approval is still needed before release.",
  },
  {
    title: "Meeting prep packet",
    status: "Draft",
    text:
      "The agenda, talking points, and key household changes are staged for the advisor's final pass.",
  },
] as const;

const portalMaterials = [
  "Client summary PDF",
  "Planning notes digest",
  "Approved talking points",
  "Open item checklist",
] as const;

export const metadata: Metadata = {
  title: "Client portal | Ventoro Tech",
  description:
    "Protected client portal for signed-in ChatGPT users who need a calm, evidence-backed workspace for client-ready materials and meeting prep.",
};

export default async function PortalPage() {
  const user = await requireChatGPTUser("/portal");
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
          <a href="/">Home</a>
          <a href="/request-access">Request access</a>
          <a href="#today">Today&apos;s brief</a>
        </nav>

        <div className="wm-actions">
          <a className="wm-link" href={signOutHref}>
            Sign out
          </a>
          <span className="wm-badge wm-badge--portal">Signed in</span>
        </div>
      </header>

      <section className="wm-portal-hero" id="top">
        <div className="wm-portal-hero__copy">
          <p className="wm-kicker">Client portal</p>
          <h1>Welcome back, {user.displayName}.</h1>
          <p className="wm-lede">
            This private workspace keeps approved materials, review notes, and
            client-ready actions in one place so the next meeting starts with
            the right context already in view.
          </p>

          <div className="wm-hero__actions">
            <a className="wm-button wm-button--solid" href="#today">
              Open today&apos;s brief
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
          <div className="wm-panel">
            <div className="wm-panel__header">
              <div>
                <p className="wm-panel__eyebrow">Account</p>
                <h2>{user.fullName ?? user.email}</h2>
              </div>
              <span className="wm-badge">ChatGPT sign-in</span>
            </div>

            <div className="wm-review-card">
              <div className="wm-review-card__head">
                <div>
                  <p className="wm-review-card__label">Signed in as</p>
                  <h3>{user.displayName}</h3>
                </div>
                <div className="wm-review-card__meta">
                  <span>Portal access</span>
                  <strong>Authenticated</strong>
                </div>
              </div>

              <div className="wm-stat-grid">
                <div className="wm-stat">
                  <span>Email</span>
                  <strong>{user.email}</strong>
                </div>
                <div className="wm-stat">
                  <span>Scope</span>
                  <strong>Client portal</strong>
                </div>
                <div className="wm-stat">
                  <span>Return path</span>
                  <strong>/portal</strong>
                </div>
              </div>

              <div className="wm-signal">
                <div className="wm-signal__top">
                  <span>Security posture</span>
                  <strong>Protected</strong>
                </div>
                <h4>Access is gated through ChatGPT sign-in.</h4>
                <p>
                  Anonymous visitors are redirected before they can reach this
                  workspace, and they return here after sign-in.
                </p>
              </div>
            </div>
          </div>
        </aside>
      </section>

      <section
        className="wm-section wm-section--portal"
        id="today"
        aria-labelledby="today-heading"
      >
        <div className="wm-section__heading">
          <p className="wm-kicker">Today&apos;s brief</p>
          <h2 id="today-heading">Everything ready for the next conversation.</h2>
          <p>
            The portal surfaces a concise set of reviewed items so the advisor
            can move directly from context to action.
          </p>
        </div>

        <div className="wm-card-grid">
          {portalQueue.map((item, index) => (
            <article className="wm-card" key={item.title}>
              <span className="wm-card__step">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="wm-card__eyebrow">{item.status}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="wm-section wm-section--split"
        aria-labelledby="materials-heading"
      >
        <div className="wm-section__heading">
          <p className="wm-kicker">Approved materials</p>
          <h2 id="materials-heading">Client-ready assets that stay easy to find.</h2>
          <p>
            Use this area to keep the current packet aligned with the latest
            review and avoid digging through email threads before a meeting.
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
          <h2 id="portal-next-heading">Keep the review moving without leaving the portal.</h2>
          <p>
            If you need to adjust access or review the firm onboarding flow,
            head back to the request page after you sign out.
          </p>
        </div>

        <div className="wm-cta__actions">
          <a className="wm-button wm-button--solid" href="#top">
            Back to top
          </a>
          <a className="wm-button wm-button--ghost" href="/request-access">
            Request access
          </a>
        </div>
      </section>
    </main>
  );
}
