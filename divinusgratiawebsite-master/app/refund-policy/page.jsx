"use client";

import Link from "next/link";
import { RotateCcw, Shield, AlertTriangle, Calendar, CheckCircle2 } from "lucide-react";

const sections = [
  { id: "introduction", label: "1. Introduction" },
  { id: "eligibility", label: "2. Eligibility for Refunds" },
  { id: "nonrefundable", label: "3. Non‑Refundable Situations" },
  { id: "latecancellations", label: "4. Late Cancellations" },
  { id: "quality", label: "5. Service Quality Concerns" },
  { id: "process", label: "6. How to Request a Refund" },
  { id: "timeframes", label: "7. Refund Processing Time" },
  { id: "method", label: "8. Refund Method" },
  { id: "changes", label: "9. Changes to This Policy" },
  { id: "contact", label: "10. Contact Information" },
];

export default function RefundPolicyPage() {
  const scrollToSection = (id) => {
    if (typeof window === "undefined") return;
    const el = document.getElementById(id);
    if (!el) return;
    const yOffset = -100;
    const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-[#00151a] text-white pt-32 pb-24">
      <div className="container mx-auto px-4 lg:px-8">

        {/* Breadcrumb */}
        <div className="mb-6 text-xs uppercase tracking-[0.25em] text-white/40 font-bold flex items-center gap-2">
          <Link href="/" className="hover:text-[#d4af37] transition-colors">
            Home
          </Link>
          <span className="text-white/30">/</span>
          <span className="text-white/60">Refund Policy</span>
        </div>

        {/* Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#d4af37] mb-3">
            Refund Policy
          </p>
          <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-white mb-4">
            Our refund terms for cleaning services.
          </h1>
          <p className="text-sm md:text-base text-white/70 leading-relaxed">
            At Divinus Gratia Mega Biz Ltd, we aim to deliver exceptional service every time. 
            This Refund Policy explains when refunds may be issued, how they are processed, 
            and what conditions apply.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* Sidebar */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="sticky top-28 space-y-4">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#d4af37] mb-3">
                  On this page
                </p>
                <nav className="space-y-2 text-sm">
                  {sections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className="block w-full text-left text-white/60 hover:text-white text-xs uppercase tracking-[0.18em] py-1.5 border-l border-white/10 pl-3 hover:border-[#d4af37] transition-all"
                    >
                      {section.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="rounded-3xl border border-teal-900/40 bg-teal-900/20 p-5 space-y-3">
                <div className="flex items-center gap-3">
                  <RotateCcw className="w-5 h-5 text-[#d4af37]" />
                  <p className="text-[11px] font-black uppercase tracking-[0.25em] text-white/70">
                    Fair & transparent
                  </p>
                </div>
                <p className="text-xs text-white/70 leading-relaxed">
                  Our refund process is designed to be fair, consistent, and aligned with our 
                  Service Agreement and Cancellation Policy.
                </p>
              </div>
            </div>
          </aside>

          {/* Content */}
          <section className="lg:col-span-8 xl:col-span-9 space-y-10 text-sm md:text-[15px] leading-relaxed text-white/80">

            {/* 1. Introduction */}
            <div id="introduction" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#d4af37]" />
                1. Introduction
              </h2>
              <p>
                This Refund Policy outlines the circumstances under which Divinus Gratia Mega Biz Ltd 
                (“we”, “us”, “our”) may issue refunds for cleaning services. It should be read alongside 
                our{" "}
                <Link href="/terms-and-conditions" className="text-[#d4af37] hover:opacity-80">
                  Terms & Conditions
                </Link>
                ,{" "}
                <Link href="/service-agreement" className="text-[#d4af37] hover:opacity-80">
                  Service Agreement
                </Link>
                , and{" "}
                <Link href="/cancellation-policy" className="text-[#d4af37] hover:opacity-80">
                  Cancellation Policy
                </Link>.
              </p>
            </div>

            {/* 2. Eligibility */}
            <div id="eligibility" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">2. Eligibility for Refunds</h2>
              <p>You may be eligible for a refund if:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>We fail to deliver the service you booked.</li>
                <li>A cleaner does not attend your appointment without notice.</li>
                <li>You cancel within the permitted timeframe under our Cancellation Policy.</li>
                <li>A genuine service failure is confirmed after investigation.</li>
              </ul>
            </div>

            {/* 3. Non‑Refundable */}
            <div id="nonrefundable" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-[#d4af37]" />
                3. Non‑Refundable Situations
              </h2>
              <p>Refunds will not be issued if:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>You provide incorrect or incomplete booking information.</li>
                <li>The cleaner is unable to access the property due to your actions.</li>
                <li>You cancel outside the permitted timeframe.</li>
                <li>You are dissatisfied with the service but decline a re‑clean.</li>
                <li>The issue arises from circumstances outside our control.</li>
              </ul>
            </div>

            {/* 4. Late Cancellations */}
            <div id="latecancellations" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#d4af37]" />
                4. Late Cancellations
              </h2>
              <p>
                Late cancellations are subject to the terms outlined in our{" "}
                <Link href="/cancellation-policy" className="text-[#d4af37] hover:opacity-80">
                  Cancellation Policy
                </Link>
                . Refunds may not be available for cancellations made after the required notice period.
              </p>
            </div>

            {/* 5. Quality Concerns */}
            <div id="quality" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#d4af37]" />
                5. Service Quality Concerns
              </h2>
              <p>
                If you are unhappy with the quality of the service, you must notify us within{" "}
                <span className="font-semibold">24 hours</span> of the appointment. We may offer:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>A complimentary re‑clean</li>
                <li>A partial refund</li>
                <li>A goodwill gesture</li>
              </ul>
              <p>
                Refunds will only be issued after we have had the opportunity to inspect and resolve 
                the issue.
              </p>
            </div>

            {/* 6. Process */}
            <div id="process" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">6. How to Request a Refund</h2>
              <p>Please contact us via email with:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Your full name</li>
                <li>Booking reference</li>
                <li>Service date</li>
                <li>Reason for refund request</li>
                <li>Any supporting evidence (photos, notes, etc.)</li>
              </ul>
              <p>
                Email:{" "}
                <a
                  href="mailto:info@divinusgratia.co.uk"
                  className="text-[#d4af37] hover:opacity-80"
                >
                  info@divinusgratia.co.uk
                </a>
              </p>
            </div>

            {/* 7. Timeframes */}
            <div id="timeframes" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">7. Refund Processing Time</h2>
              <p>
                Refunds are typically processed within{" "}
                <span className="font-semibold">5–10 working days</span> after approval. 
                Complex cases may take longer, but we will keep you updated.
              </p>
            </div>

            {/* 8. Method */}
            <div id="method" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">8. Refund Method</h2>
              <p>
                Refunds are issued using the same payment method used for the original booking unless 
                otherwise agreed.
              </p>
            </div>

            {/* 9. Changes */}
            <div id="changes" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">9. Changes to This Policy</h2>
              <p>
                We may update this Refund Policy at any time. Continued use of our services indicates 
                acceptance of the updated terms.
              </p>
            </div>

            {/* 10. Contact */}
            <div id="contact" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">10. Contact Information</h2>
              <p>
                For refund enquiries, contact us at:{" "}
                <a
                  href="mailto:info@divinusgratia.co.uk"
                  className="text-[#d4af37] hover:opacity-80"
                >
                  info@divinusgratia.co.uk
                </a>
              </p>
            </div>

          </section>
        </div>
      </div>
    </main>
  );
}
