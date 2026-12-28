"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ReturnsRefundPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="page-header-band">
          <div className="container-narrow">
            <h1>Returns &amp; Refund Policy</h1>
            <p className="mt-1 text-sm" style={{ color: "var(--brand-body)" }}>
              Our policy for eligible returns and refunds.
            </p>
          </div>
        </section>

        <div className="container-narrow py-10 max-w-3xl">
          <div className="space-y-6">
            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Return Window
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                You may request a return within 30 days of delivery for eligible items. Items must be
                unused, in original packaging, and with all tags attached.
              </p>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Eligible Items
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                Most unused items in original condition are eligible for return. The following items
                are not eligible for return unless damaged or defective:
                <ul className="mt-3 list-disc list-inside space-y-1" style={{ color: "var(--brand-body)" }}>
                  <li>Undergarments and intimate apparel</li>
                  <li>Personal care and beauty products (seal broken)</li>
                  <li>Custom-made or personalized items</li>
                  <li>Perishable goods</li>
                </ul>
              </p>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                How to Request a Return
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                Contact us at hello@marwatshop.pk with your order number and the item you wish to
                return. We will review your request and provide return instructions if approved.
              </p>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Refunds
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                Approved refunds are processed within 7–10 business days after we receive and inspect
                the returned item. Refunds for Cash on Delivery orders are issued via bank transfer.
                Refunds for Bank Transfer orders are issued to the original account.
              </p>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Damaged or Defective Items
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                If you receive a damaged or defective item, contact us within 3 days of delivery with
                photos of the issue. We will arrange a replacement or refund at no cost to you.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
