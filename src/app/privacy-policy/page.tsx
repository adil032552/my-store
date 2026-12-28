"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPolicyPage() {
  const year = new Date().getFullYear();
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="page-header-band">
          <div className="container-narrow">
            <h1>Privacy Policy</h1>
            <p className="mt-1 text-sm" style={{ color: "var(--brand-body)" }}>
              How we collect, use and protect your personal information.
            </p>
          </div>
        </section>

        <div className="container-narrow py-10 max-w-3xl">
          <div className="space-y-6">
            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Information We Collect
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                We collect information you provide directly to us, such as your name, email address,
                phone number, and delivery address when you create an account or place an order. We
                also collect payment information when you complete a transaction.
              </p>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                How We Use Your Information
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                We use your information to process orders, deliver products, communicate about your
                orders, provide customer support, and improve our services. We do not sell your
                personal information to third parties.
              </p>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Account Security
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                Your account is protected by a password. We use industry-standard encryption to
                protect data transmitted between your browser and our servers. Please keep your
                password confidential.
              </p>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Cookies
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                We use cookies to remember your preferences, keep you signed in, and analyze site
                traffic. You can control cookie settings through your browser.
              </p>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--brand-navy)" }}>
                Contact Us
              </h2>
              <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                If you have questions about this Privacy Policy, contact us at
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
