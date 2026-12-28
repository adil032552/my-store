"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function HelpCenterPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="page-header-band">
          <div className="container-narrow">
            <h1>Help Center</h1>
            <p className="mt-1 text-sm" style={{ color: "var(--brand-body)" }}>
              Answers to common questions about shopping at Marwat Shop.
            </p>
          </div>
        </section>

        <div className="container-narrow py-10">
          <div className="max-w-3xl">
            <div className="space-y-4">
              <div className="rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
                <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                  How do I place an order?
                </h2>
                <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                  Browse our products, add items to your cart, and proceed to checkout. Enter your
                  shipping details and choose Cash on Delivery or Bank Transfer. Once you place the
                  order, you&apos;ll receive an order confirmation with your order number.
                </p>
              </div>

              <div className="rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
                <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                  What payment methods do you accept?
                </h2>
                <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                  We currently accept Cash on Delivery (COD) on all orders, and Direct Bank Transfer.
                  JazzCash and Easypaisa integration is being prepared and will be available soon.
                </p>
              </div>

              <div className="rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
                <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                  How long does delivery take?
                </h2>
                <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                  Orders are typically delivered within 2–4 business days to major cities in Pakistan.
                  You&apos;ll receive tracking updates as your order moves through our fulfillment process.
                </p>
              </div>

              <div className="rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
                <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                  Can I cancel my order?
                </h2>
                <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                  You can cancel your order while it is still in Pending or Confirmed status. Once an
                  order is packed or shipped, cancellation may not be possible. Contact us as soon as
                  possible if you need to cancel.
                </p>
              </div>

              <div className="rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
                <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                  How do I track my order?
                </h2>
                <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                  Visit our <Link href="/track-order" className="font-semibold" style={{ color: "var(--brand-pink)" }}>
                    Track Order page
                  </Link>{" "}
                  and enter your order number, email, and phone number to see real-time status updates.
                </p>
              </div>

              <div className="rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
                <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                  Do you offer returns?
                </h2>
                <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                  Yes. Please review our Returns &amp; Refund Policy for details on eligible items,
                  the return window, and how to initiate a return.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
