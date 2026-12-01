"use client";

import siteData from "../../data/site.json";
import { getPostHogEnv, isPostHogConfigured } from "../analytics";
import { BarChart3, ExternalLink, Globe, Mail, ShieldCheck } from "../icons";

/**
 * Centralized overview of portfolio branding, contact email, social links, analytics, and admin security notes.
 */
export function AdminSettings() {
  const { brand, socials, siteUrl } = siteData;
  const posthogConfigured = isPostHogConfigured();
  const { host, uiHost } = getPostHogEnv();

  return (
    <div className="admin-section">
      <div className="admin-settings-grid">
        <div className="admin-panel-card">
          <div className="admin-panel-head">
            <div className="admin-panel-title-group">
              <Globe size={15} aria-hidden="true" />
              <h3>Centralized Brand Config</h3>
            </div>
            <code>data/site.json</code>
          </div>

          <dl className="admin-kv-list">
            <div>
              <dt>Full Name</dt>
              <dd>{brand.fullName}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{brand.role}</dd>
            </div>
            <div>
              <dt>Primary Email</dt>
              <dd>{brand.email}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{brand.location}</dd>
            </div>
            <div>
              <dt>Availability</dt>
              <dd>{brand.availability}</dd>
            </div>
            <div>
              <dt>Live URL</dt>
              <dd>
                <a href={siteUrl} target="_blank" rel="noopener noreferrer" className="admin-link">
                  <span>{siteUrl}</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="admin-panel-card">
          <div className="admin-panel-head">
            <div className="admin-panel-title-group">
              <Mail size={15} aria-hidden="true" />
              <h3>Connected Social Links</h3>
            </div>
            <span>{socials.length} active</span>
          </div>

          <div className="admin-socials-list">
            {socials.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target={item.url.startsWith("http") ? "_blank" : undefined}
                rel={item.url.startsWith("http") ? "noopener noreferrer" : undefined}
                className="admin-social-row"
              >
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.value}</span>
                </div>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="admin-panel-card">
        <div className="admin-panel-head">
          <div className="admin-panel-title-group">
            <BarChart3 size={15} aria-hidden="true" />
            <h3>PostHog Analytics &amp; Telemetry</h3>
          </div>
          <span className={`admin-status-chip ${posthogConfigured ? "live" : "demo"}`}>
            <span className="admin-status-dot" aria-hidden="true" />
            <span>{posthogConfigured ? "Active" : "Key Missing"}</span>
          </span>
        </div>
        <dl className="admin-kv-list">
          <div>
            <dt>Tracking Features</dt>
            <dd>Pageviews, Scroll Depth, Section Views, Funnel &amp; Session Replay</dd>
          </div>
          <div>
            <dt>Ingestion Host</dt>
            <dd>{host}</dd>
          </div>
          <div>
            <dt>Admin Privacy Filter</dt>
            <dd>/admin/* routes automatically excluded from visitor tracking</dd>
          </div>
          <div>
            <dt>Dashboard</dt>
            <dd>
              <a href={uiHost} target="_blank" rel="noopener noreferrer" className="admin-link">
                <span>Open PostHog Console</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <div className="admin-panel-card">
        <div className="admin-panel-head">
          <div className="admin-panel-title-group">
            <ShieldCheck size={15} aria-hidden="true" />
            <h3>Security & Passcode Management</h3>
          </div>
          <span>Environment Protected</span>
        </div>
        <p className="admin-panel-sub">
          Admin passcode is verified server-side via <code>ADMIN_SECRET</code>. Local testing ke liye{" "}
          <code>.env.local</code> update karein aur production me{" "}
          <strong>Vercel Project Settings &rarr; Environment Variables</strong> update karein.
        </p>
      </div>
    </div>
  );
}

