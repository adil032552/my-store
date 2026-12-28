"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="page-header-band">
          <div className="container-narrow">
            <h1>Shipping Policy</h1>
            <p className="mt-1 text-sm" style={{ color: "var(--brand-body)" }}>
              How we deliver your orders across Pakistan.
            </p>
          </div>
        </section>

        <div className="container-narrow py-10 max-w-3xl">
          <div className="space-y-6">
            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                                Delivery Areas
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                Marwat Shop ships to cities across Pakistan. Delivery is available in major cities
                including Lahore, Karachi, Islamabad, Peshawar, Faisalabad, Rawalpindi, Multan, and
                surrounding areas.
              </p>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Delivery Time
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                Orders are processed within 1 business day. Delivery typically takes 2–4 business
                days to major cities, depending on your location and courier availability.
              </p>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Shipping Charges
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                Orders over Rs. 5,000 qualify for free delivery. Orders below Rs. 5,000 have a flat
                delivery fee of Rs. 250. Shipping charges are calculated at checkout before you place
                your order.
              </p>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Cash on Delivery
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                Cash on Delivery is available on all orders. You pay in cash when your parcel arrives
                at your delivery address. No card or advance payment is required for COD orders.
              </p>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Order Tracking
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                You can track your order using your order number on our{" "}
                <Link href="/track-order" className="font-semibold" style={{ color: "var(--brand-pink)" }}>
                  Track Order page
                </Link>{" "}
                . You&apos;ll also receive status updates as your order moves from confirmed to
                shipped and delivered.
              </p>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Delivery Issues
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                If your delivery is delayed or you have an issue with your parcel, please contact us
                at hello@marwatshop.pk with your order number. We will investigate with our courier
                partner and provide a resolution.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
