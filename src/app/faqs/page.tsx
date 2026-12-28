"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const faqs = [
  {
    q: "How do I place an order?",
    a: "Browse products, add items to your cart, and proceed to checkout. Enter your shipping details and choose Cash on Delivery or Bank Transfer.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept Cash on Delivery (COD) on all orders and Direct Bank Transfer. JazzCash and Easypaisa integration is coming soon.",
  },
  {
    q: "How long does delivery take?",
    a: "Orders are typically delivered within 2–4 business days to major cities in Pakistan.",
  },
  {
    q: "Do you offer free shipping?",
    a: "Yes, free delivery on orders over Rs. 5,000. Orders below Rs. 5,000 have a flat delivery fee of Rs. 250.",
  },
  {
    q: "Can I track my order?",
    a: "Yes, use your order number on our Track Order page to see real-time status updates.",
  },
  {
    q: "What is your return policy?",
    a: "You can return eligible items within 30 days of delivery. Items must be unused and in original packaging.",
  },
  {
    q: "Do you have a physical store?",
    a: "Marwat Shop is an online-only store. We deliver across Pakistan but do not have a walk-in retail location.",
  },
  {
    q: "How can I contact customer support?",
    a: "Email us at hello@marwatshop.pk or use the Contact Us page. We typically respond within 24 hours.",
  },
];

export default function FAQsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="page-header-band">
          <div className="container-narrow">
            <h1>Frequently Asked Questions</h1>
            <p className="mt-1 text-sm" style={{ color: "var(--brand-body)" }}>
              Quick answers to common questions about shopping with us.
            </p>
          </div>
        </section>

        <div className="container-narrow py-10 max-w-3xl">
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-[var(--brand-line)] pb-4 last:border-0">
                <button
                  className="flex w-full items-center justify-between py-3 text-left"
                  style={{ color: "var(--brand-navy)" }}
                >
                  <h3 className="text-base font-semibold">{faq.q}</h3>
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="18 15 12 9 6 15" />
                  </svg>
                </button>
                <p className="pt-3 text-sm" style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
