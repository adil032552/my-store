"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="page-header-band">
          <div className="container-narrow">
            <h1>Contact Us</h1>
            <p className="mt-1 text-sm" style={{ color: "var(--brand-body)" }}>
              Have a question? We&apos;d love to hear from you.
            </p>
          </div>
        </section>

        <div className="container-narrow py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
                <h2 className="text-lg font-extrabold mb-4" style={{ color: "var(--brand-navy)" }}>
                  Get in Touch
                </h2>
                <p style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
                  Marwat Shop is a single-vendor online store serving customers across Pakistan.
                  Whether you need help with an order, have a product question, or want to share
                  feedback, we&apos;re here to help.
                </p>
                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--brand-surface)] flex items-center justify-center" style={{ color: "var(--brand-pink)" }}>
                      <svg aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-sm" style={{ color: "var(--brand-navy)" }}>Email</p>
                      <p className="text-xs" style={{ color: "var(--brand-muted)" }}>hello@marwatshop.pk</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--brand-surface)] flex items-center justify-center" style={{ color: "var(--brand-pink)" }}>
                      <svg aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5.5 12.5h13M19 8.5l-7 7L6 14.5M5.5 12.5v10M18.5 22.5v-10" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-sm" style={{ color: "var(--brand-navy)" }}>WhatsApp</p>
                      <p className="text-xs" style={{ color: "var(--brand-muted)" }}>Configure your WhatsApp number in settings</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--brand-surface)] flex items-center justify-center" style={{ color: "var(--brand-pink)" }}>
                      <svg aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-sm" style={{ color: "var(--brand-navy)" }}>Hours</p>
                      <p className="text-xs" style={{ color: "var(--brand-muted)" }}>Mon – Sat, 10:00 AM – 9:00 PM (PKT)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-extrabold mb-4" style={{ color: "var(--brand-navy)" }}>Send us a message</h2>
              <form className="space-y-4" noValidate>
                <div>
                  <label className="label" htmlFor="contact-name">Full name</label>
                  <input id="contact-name" type="text" className="input w-full" placeholder="Your name" />
                </div>
                <div>
                  <label className="label" htmlFor="contact-email">Email address</label>
                  <input id="contact-email" type="email" className="input w-full" placeholder="you@example.com" />
                </div>
                <div>
                  <label className="label" htmlFor="contact-subject">Subject</label>
                  <input id="contact-subject" type="text" className="input w-full" placeholder="Order inquiry, product question, etc." />
                </div>
                <div>
                  <label className="label" htmlFor="contact-message">Message</label>
                  <textarea id="contact-message" rows={5} className="input w-full" placeholder="How can we help you?" />
                </div>
                <button type="submit" className="btn btn-primary w-full">Send message</button>
              </form>
              <p className="mt-3 text-xs" style={{ color: "var(--brand-muted)" }}>
                This contact form sends your message to our support inbox. We typically respond within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
