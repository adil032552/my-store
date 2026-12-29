"use client";

import React, { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/lib/site-config";

type HealthStatus = {
  ok: boolean;
  user?: { name: string; email: string; role: string };
  database?: string;
  schemaVersion?: string;
};

export default function AdminSettingsPage() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHealth() {
      try {
        const res = await fetch("/api/health", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          setHealth(data);
        }
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    }
    loadHealth();
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-extrabold" style={{ color: "var(--brand-navy)" }}>Settings & System</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          {/* Site Configuration (Read-Only) */}
          <div className="rounded-xl border bg-white p-6 space-y-4" style={{ borderColor: "var(--brand-line)" }}>
            <h3 className="font-bold border-b pb-2" style={{ color: "var(--brand-navy)", borderColor: "var(--brand-line)" }}>Site Configuration</h3>
            <p className="text-xs" style={{ color: "var(--brand-muted)" }}>
              These settings are currently read-only and loaded from <code>src/lib/site-config.ts</code>.
            </p>
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--brand-muted)" }}>Site Name</p>
                  <p className="font-medium" style={{ color: "var(--brand-navy)" }}>{SITE_CONFIG.name}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--brand-muted)" }}>Support Email</p>
                  <p className="font-medium" style={{ color: "var(--brand-navy)" }}>{SITE_CONFIG.email || "(not configured)"}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--brand-muted)" }}>Phone</p>
                  <p className="font-medium" style={{ color: "var(--brand-navy)" }}>{SITE_CONFIG.phone || "(not configured)"}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--brand-muted)" }}>WhatsApp</p>
                  <p className="font-medium" style={{ color: "var(--brand-navy)" }}>{SITE_CONFIG.whatsapp || "(not configured)"}</p>
                </div>
              </div>
              <hr style={{ borderColor: "var(--brand-line)" }} />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--brand-muted)" }}>Flat Shipping Fee</p>
                  <p className="font-medium" style={{ color: "var(--brand-navy)" }}>{SITE_CONFIG.currencySymbol}{SITE_CONFIG.flatShippingFee}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--brand-muted)" }}>Free Shipping Threshold</p>
                  <p className="font-medium" style={{ color: "var(--brand-navy)" }}>{SITE_CONFIG.currencySymbol}{SITE_CONFIG.freeShippingThreshold}</p>
                </div>
              </div>
            </div>
          </div>

          {/* System Health */}
          <div className="rounded-xl border bg-white p-6 space-y-4" style={{ borderColor: "var(--brand-line)" }}>
            <h3 className="font-bold border-b pb-2" style={{ color: "var(--brand-navy)", borderColor: "var(--brand-line)" }}>System Health</h3>
            {loading ? (
              <p className="text-sm" style={{ color: "var(--brand-muted)" }}>Checking system health...</p>
            ) : health ? (
              <div className="space-y-4 text-sm">
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--brand-muted)" }}>Status</span>
                  <span className="badge badge-green">Healthy</span>
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--brand-muted)" }}>Database</span>
                  <span className="font-medium uppercase" style={{ color: "var(--brand-navy)" }}>{health.database}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--brand-muted)" }}>Deployment State</span>
                  <span className="font-medium" style={{ color: "var(--brand-navy)" }}>{health.schemaVersion}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--brand-muted)" }}>Session Identity</span>
                  <span className="font-medium" style={{ color: "var(--brand-navy)" }}>{health.user?.name} ({health.user?.role})</span>
                </div>
              </div>
            ) : (
              <p className="text-sm" style={{ color: "var(--brand-danger)" }}>System diagnostics unavailable.</p>
            )}
          </div>
        </div>

        <div className="space-y-6">
          {/* Image Storage Recommendation */}
          <div className="rounded-xl border bg-white p-6 space-y-4" style={{ borderColor: "var(--brand-line)" }}>
            <h3 className="font-bold border-b pb-2" style={{ color: "var(--brand-navy)", borderColor: "var(--brand-line)" }}>Image Storage</h3>
            <div className="p-4 rounded-lg bg-[var(--brand-surface)] space-y-3">
              <p className="text-sm font-bold" style={{ color: "var(--brand-navy)" }}>Recommendation: Supabase Storage</p>
              <p className="text-xs leading-relaxed" style={{ color: "var(--brand-body)" }}>
                Currently, images are managed via public URLs. For a production-ready solution, we recommend configuring <strong>Supabase Storage</strong>.
              </p>
              <ul className="text-xs space-y-1 list-disc list-inside" style={{ color: "var(--brand-body)" }}>
                <li>Direct file uploads from the dashboard</li>
                <li>Automatic CDN distribution</li>
                <li>Optimized image resizing</li>
                <li>Secure access control</li>
              </ul>
              <p className="text-xs font-medium" style={{ color: "var(--brand-pink)" }}>
                Waiting for admin approval to integrate Supabase Storage SDK.
              </p>
            </div>
          </div>

          {/* Support */}
          <div className="rounded-xl border bg-white p-6 space-y-4" style={{ borderColor: "var(--brand-line)" }}>
            <h3 className="font-bold border-b pb-2" style={{ color: "var(--brand-navy)", borderColor: "var(--brand-line)" }}>Admin Support</h3>
            <p className="text-sm" style={{ color: "var(--brand-body)" }}>
              If you encounter any technical issues or need custom feature development, please contact your technical partner.
            </p>
            <div className="pt-2">
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--brand-muted)" }}>Frameworks</p>
              <p className="text-xs font-medium" style={{ color: "var(--brand-navy)" }}>Next.js 15, TypeScript, Prisma, Supabase (PostgreSQL)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
