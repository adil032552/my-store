"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/lib/auth-context";
import { useWishlist } from "@/lib/wishlist-context";
import { useCart } from "@/lib/cart-context";
import { getProductById, type Product } from "@/data/products";
import { formatPKR, formatPKRSign } from "@/lib/format";

type AccountTab = "profile" | "orders" | "addresses" | "wishlist" | "settings";

type OrderSummary = {
  id: string;
  orderNumber: string;
  total: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
  items?: Array<{
    productName: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }>;
};

type Address = {
  id: string;
  type: string;
  fullName: string;
  phone: string;
  address1: string;
  address2: string | null;
  city: string;
  province: string;
  postalCode: string | null;
  country: string;
  isDefault: boolean;
  createdAt: string;
};

export default function AccountPage() {
  const { user, logout } = useAuth();
  const { items: wishlistIds } = useWishlist();
  const { items: cartItems } = useCart();
  const [tab, setTab] = useState<AccountTab>("profile");
  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [loadingAddresses, setLoadingAddresses] = useState(false);

  const fetchOrders = async () => {
    if (!user) return;
    setLoadingOrders(true);
    try {
      const res = await fetch("/api/orders", { method: "GET", cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setOrders((data.orders ?? []).map((o: any) => ({
          id: o.id,
          orderNumber: o.orderNumber,
          total: o.total,
          status: o.status,
          paymentStatus: o.paymentStatus,
          createdAt: o.createdAt,
          items: o.items,
        })));
      }
    } catch {
      // ignore
    } finally {
      setLoadingOrders(false);
    }
  };

  const fetchAddresses = async () => {
    if (!user) return;
    setLoadingAddresses(true);
    try {
      const res = await fetch("/api/addresses", { method: "GET", cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setAddresses(data.addresses ?? []);
      }
    } catch {
      // ignore
    } finally {
      setLoadingAddresses(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchOrders();
      fetchAddresses();
    }
  }, [user]);

  const saveProfile = async (event: React.FormEvent) => {
    event.preventDefault();
    if (name.trim().length < 3) {
      setMessage("Please enter a name with at least 3 characters.");
      setMessageType("error");
      return;
    }
    setMessage("");
    try {
      const res = await fetch("/api/auth/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), phone: phone.trim() || undefined }),
      });
      if (res.ok) {
        setMessage("Profile updated successfully.");
        setMessageType("success");
      } else {
        const data = await res.json().catch(() => ({}));
        setMessage(data.error || "Failed to update profile.");
        setMessageType("error");
      }
    } catch {
      setMessage("Network error. Please try again.");
      setMessageType("error");
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-4 py-16">
          <div className="w-full max-w-md text-center">
            <h1 className="text-2xl font-extrabold" style={{ color: "var(--brand-navy)" }}>Sign in to view your account</h1>
            <p className="mt-2 text-sm" style={{ color: "var(--brand-muted)" }}>
              Log in or create an account to see your orders, addresses and wishlist.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/auth" className="btn btn-primary">Login / Register</Link>
              <Link href="/shop" className="btn btn-outline">Browse products</Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const wishlistProducts = wishlistIds
    .map((id) => getProductById(id))
    .filter((product): product is Product => Boolean(product));

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="page-header-band">
          <div className="container-narrow">
            <h1>My Account</h1>
            <p>Welcome back, {user.name}. Manage your profile, orders, addresses and preferences.</p>
          </div>
        </section>

        <div className="container-narrow py-10">
          <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 items-start">
            <aside className="rounded-xl bg-white border p-4" style={{ borderColor: "var(--brand-line)" }}>
              <div className="flex items-center gap-3 p-2">
                <span className="avatar" style={{ width: 44, height: 44, background: "var(--brand-surface-2)" }}>
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold truncate" style={{ color: "var(--brand-navy)" }}>{user.name}</p>
                  <p className="text-xs truncate" style={{ color: "var(--brand-muted)" }}>{user.email}</p>
                </div>
              </div>

              <nav className="mt-4 flex flex-col gap-1" aria-label="Account sections">
                {([
                  ["profile", "Profile"],
                  ["orders", "Orders"],
                  ["addresses", "Addresses"],
                  ["wishlist", `Wishlist (${wishlistIds.length})`],
                  ["settings", "Settings"],
                ] as [AccountTab, string][]).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTab(key)}
                    aria-current={tab === key ? "page" : undefined}
                    className="rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors"
                    style={
                      tab === key
                        ? { background: "rgba(242,66,180,0.1)", color: "var(--brand-pink)" }
                        : { color: "var(--brand-body)" }
                    }
                  >
                    {label}
                  </button>
                ))}
              </nav>

              <button
                type="button"
                className="btn btn-outline btn-sm w-full mt-4"
                onClick={() => setShowLogoutConfirm(true)}
              >
                Log out
              </button>
            </aside>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              {message && (
                <p className="mb-4 text-sm" style={{ color: messageType === "success" ? "var(--brand-success)" : "var(--brand-danger)" }}>
                  {message}
                </p>
              )}

              {tab === "profile" && (
                <form onSubmit={saveProfile} className="space-y-4">
                  <h2 className="text-lg font-extrabold" style={{ color: "var(--brand-navy)" }}>Profile</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="label" htmlFor="profile-name">Full name</label>
                      <input
                        id="profile-name"
                        className="input"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                      />
                    </div>
                    <div>
                      <label className="label" htmlFor="profile-email">Email</label>
                      <input id="profile-email" className="input" value={email} disabled />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="label" htmlFor="profile-phone">Phone</label>
                      <input
                        id="profile-phone"
                        className="input"
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        placeholder="03001234567"
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary">Save changes</button>
                </form>
              )}

              {tab === "orders" && (
                <div>
                  <h2 className="text-lg font-extrabold" style={{ color: "var(--brand-navy)" }}>Orders</h2>
                  {loadingOrders ? (
                    <div className="mt-6 text-center py-8">Loading orders...</div>
                  ) : orders.length === 0 ? (
                    <div className="mt-6 text-center py-12">
                      <p className="text-4xl mb-3">📦</p>
                      <p style={{ color: "var(--brand-muted)" }}>You have no orders yet.</p>
                      <Link href="/shop" className="btn btn-primary mt-4">Start shopping</Link>
                    </div>
                  ) : (
                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr style={{ color: "var(--brand-muted)", textAlign: "left" }}>
                            <th className="py-2">Order</th>
                            <th className="py-2">Date</th>
                            <th className="py-2">Items</th>
                            <th className="py-2">Total</th>
                            <th className="py-2">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {orders.map((order) => (
                            <tr key={order.id} style={{ borderTop: "1px solid var(--brand-line)" }}>
                              <td className="py-3 font-semibold" style={{ color: "var(--brand-navy)" }}>{order.orderNumber}</td>
                              <td className="py-3" style={{ color: "var(--brand-body)" }}>{new Date(order.createdAt).toLocaleDateString()}</td>
                              <td className="py-3" style={{ color: "var(--brand-body)" }}>{order.items?.length ?? 0}</td>
                              <td className="py-3 font-semibold" style={{ color: "var(--brand-pink)" }}>{formatPKR(order.total)}</td>
                              <td className="py-3">
                                <span className={`badge ${order.status === "DELIVERED" ? "badge-green" : order.status === "CANCELLED" ? "badge-gray" : "badge-pink"}`}>
                                  {order.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {tab === "addresses" && (
                <div>
                  <h2 className="text-lg font-extrabold" style={{ color: "var(--brand-navy)" }}>Addresses</h2>
                  <p className="mt-2 text-sm" style={{ color: "var(--brand-muted)" }}>
                    Saved delivery addresses for faster checkout.
                  </p>
                  {loadingAddresses ? (
                    <div className="mt-6 text-center py-8">Loading addresses...</div>
                  ) : addresses.length === 0 ? (
                    <div className="mt-6 rounded-xl bg-[var(--brand-surface)] p-4 text-sm text-center" style={{ color: "var(--brand-body)" }}>
                      No saved addresses yet — they are added automatically when you enter a delivery address at checkout.
                    </div>
                  ) : (
                    <div className="mt-4 space-y-3">
                      {addresses.map((addr) => (
                        <div key={addr.id} className="rounded-xl border p-4" style={{ borderColor: "var(--brand-line)" }}>
                          <div className="flex justify-between items-start mb-2">
                            <span className="font-semibold text-sm" style={{ color: "var(--brand-navy)" }}>
                              {addr.fullName}
                            </span>
                            {addr.isDefault && (
                              <span className="badge badge-pink" style={{ fontSize: "var(--text-xs)" }}>Default</span>
                            )}
                          </div>
                          <p className="text-sm text-[var(--brand-body)] mb-1">
                            {addr.address1}{addr.address2 ? `, ${addr.address2}` : ""}<br />
                            {addr.city}, {addr.province} {addr.postalCode ?? ""}, {addr.country}
                          </p>
                          <p className="text-xs" style={{ color: "var(--brand-muted)" }}>
                            {addr.phone} · {addr.type.charAt(0).toUpperCase() + addr.type.slice(1)}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {tab === "wishlist" && (
                <div>
                  <h2 className="text-lg font-extrabold" style={{ color: "var(--brand-navy)" }}>Wishlist</h2>
                  {wishlistProducts.length === 0 ? (
                    <p className="mt-4 text-sm" style={{ color: "var(--brand-muted)" }}>Your wishlist is empty.</p>
                  ) : (
                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {wishlistProducts.map((product) => (
                        <li key={product.id} className="flex items-center gap-3 rounded-xl border p-3" style={{ borderColor: "var(--brand-line)" }}>
                          <Link href={`/shop/${product.id}`}>
                            <img src={product.image} alt={product.name} className="w-16 h-16 rounded-lg object-cover" />
                          </Link>
                          <div className="min-w-0 flex-1">
                            <Link href={`/shop/${product.id}`} className="text-sm font-semibold line-clamp-2" style={{ color: "var(--brand-navy)" }}>
                              {product.name}
                            </Link>
                            <p className="text-sm font-bold mt-1" style={{ color: "var(--brand-pink)" }}>{formatPKRSign(product.price)}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {tab === "settings" && (
                <div className="space-y-4">
                  <h2 className="text-lg font-extrabold" style={{ color: "var(--brand-navy)" }}>Settings</h2>
                  <div className="rounded-xl border p-4" style={{ borderColor: "var(--brand-line)" }}>
                    <p className="text-sm font-semibold" style={{ color: "var(--brand-navy)" }}>Account data</p>
                    <p className="text-xs mt-1" style={{ color: "var(--brand-muted)" }}>
                      Your profile, orders, and addresses are stored securely on our server.
                    </p>
                  </div>
                  <div className="rounded-xl border p-4" style={{ borderColor: "var(--brand-line)" }}>
                    <p className="text-sm font-semibold" style={{ color: "var(--brand-navy)" }}>Cart ({cartItems.length} items)</p>
                    <p className="text-xs mt-1" style={{ color: "var(--brand-muted)" }}>
                      Your cart is synced with your account across devices.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      if (confirm("This will clear your cart. Continue?")) {
                        fetch("/api/cart", { method: "DELETE" }).then(() => window.location.reload());
                      }
                    }}
                  >
                    Clear cart
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {showLogoutConfirm && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Log out">
          <div className="modal max-w-sm">
            <div className="p-6">
              <h2 className="text-lg font-extrabold" style={{ color: "var(--brand-navy)" }}>Log out?</h2>
              <p className="mt-2 text-sm" style={{ color: "var(--brand-body)" }}>
                You will need to sign in again to see your orders and wishlist.
              </p>
              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  className="btn btn-outline flex-1"
                  onClick={() => setShowLogoutConfirm(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary flex-1"
                  onClick={() => {
                    logout();
                    setShowLogoutConfirm(false);
                    window.location.href = "/";
                  }}
                >
                  Log out
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
