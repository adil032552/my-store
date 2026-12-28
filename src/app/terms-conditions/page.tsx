"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsConditionsPage() {
  const year = new Date().getFullYear();
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="page-header-band">
          <div className="container-narrow">
            <h1>Terms &amp; Conditions</h1>
            <p className="mt-1 text-sm" style={{ color: "var(--brand-body)" }}>
              Terms governing your use of Marwat Shop.
            </p>
          </div>
        </section>

        <div className="container-narrow py-10 max-w-3xl">
          <div className="space-y-6">
            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Acceptance of Terms
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                By accessing or using Marwat Shop, you agree to these Terms &amp; Conditions. If you
                do not agree, please do not use our website.
              </p>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Orders and Pricing
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                All prices are displayed in Pakistani Rupees (Rs.). Prices are subject to change
                without notice. An order confirmation does not constitute acceptance of your order;
                we reserve the right to accept or decline any order.
              </p>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Payment
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                We accept Cash on Delivery and Direct Bank Transfer. Payment is due at the time of
                delivery for COD orders or before order processing for Bank Transfer orders.
              </p>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Delivery
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                We deliver across Pakistan. Delivery times are estimates and may vary due to
                courier availability, weather, or other factors beyond our control.
              </p>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Limitation of Liability
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                Marwat Shop is not liable for indirect, incidental, or consequential damages arising
                from your use of our website or services. Our liability is limited to the value of
                the order in question.
              </p>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Governing Law
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                These terms are governed by the laws of Pakistan. Any disputes will be resolved in
                the courts of Pakistan.
              </p>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Contact Us
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                For questions about these Terms &amp; Conditions, contact us at
                hello@marwatshop.pk.
              </p>
              <p className="mt-3 text-xs" style={{ color: "var(--brand-muted)" }}>
                © {year} Marwat Shop. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
