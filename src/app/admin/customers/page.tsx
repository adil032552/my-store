"use client";

import React, { useEffect, useState } from "react";

type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: string;
  isActive: boolean;
  createdAt: string;
  _count: { orders: number; addresses: number };
};

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");

  async function load() {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: "50" });
      if (q) params.set("q", q);
      const res = await fetch(`/api/admin/customers?${params}`, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setCustomers(data.items);
    } catch {}
    finally { setLoading(false); }
  }

  useEffect(() => { load(); }, []);

  async function toggleActive(id: string, isActive: boolean) {
    try {
      await fetch(`/api/admin/customers/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !isActive }),
      });
      load();
    } catch {}
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold" style={{ color: "var(--brand-navy)" }}>Customers</h2>

      <div className="flex gap-3">
        <input type="text" placeholder="Search by name or email…" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && load()} className="input flex-1" />
        <button onClick={load} className="btn btn-outline btn-sm">Search</button>
      </div>

      <div className="rounded-xl border bg-white overflow-hidden" style={{ borderColor: "var(--brand-line)" }}>
        {loading ? (
          <p className="p-6 text-center" style={{ color: "var(--brand-muted)" }}>Loading customers…</p>
        ) : customers.length === 0 ? (
          <p className="p-6 text-center" style={{ color: "var(--brand-muted)" }}>No customers found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--brand-surface)", color: "var(--brand-muted)", textAlign: "left" }}>
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Phone</th>
                  <th className="py-3 px-4">Orders</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Joined</th>
                  <th className="py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr key={c.id} style={{ borderTop: "1px solid var(--brand-line)" }}>
                    <td className="py-3 px-4 font-medium" style={{ color: "var(--brand-navy)" }}>{c.name}</td>
                    <td className="py-3 px-4" style={{ color: "var(--brand-body)" }}>{c.email}</td>
                    <td className="py-3 px-4" style={{ color: "var(--brand-muted)" }}>{c.phone ?? "—"}</td>
                    <td className="py-3 px-4" style={{ color: "var(--brand-body)" }}>{c._count.orders}</td>
                    <td className="py-3 px-4">
                      <span className={`badge ${c.role === "ADMIN" ? "badge-pink" : "badge-gray"}`}>{c.role}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`badge ${c.isActive ? "badge-green" : "badge-gray"}`}>{c.isActive ? "Active" : "Inactive"}</span>
                    </td>
                    <td className="py-3 px-4 text-xs" style={{ color: "var(--brand-muted)" }}>{new Date(c.createdAt).toLocaleDateString()}</td>
                    <td className="py-3 px-4">
                      {c.role !== "ADMIN" && (
                        <button
                          onClick={() => toggleActive(c.id, c.isActive)}
                          className="btn btn-sm"
                          style={{ color: c.isActive ? "var(--brand-danger)" : "var(--brand-success)", borderColor: c.isActive ? "var(--brand-danger)" : "var(--brand-success)" }}
                        >
                          {c.isActive ? "Deactivate" : "Activate"}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
