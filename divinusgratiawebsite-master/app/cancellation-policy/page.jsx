"use client";

import React, { useEffect, useState } from "react";
import {
  FileText,
  AlertCircle,
  Clock,
  Ban,
  MapPin,
  Phone,
} from "lucide-react";

const CancellationPage = () => {
  const lastUpdated = "January 2026";

  const contents = [
    { label: "Introduction", id: "introduction" },
    { label: "Standard Cancellations", id: "standard" },
    { label: "Late Cancellations & No‑Shows", id: "late" },
    { label: "Parking‑Related Cancellations", id: "parking" },
    { label: "Refunds", id: "refunds" },
    { label: "Company‑Initiated Cancellations", id: "company" },
    { label: "How to Cancel", id: "how" },
  ];

  const [activeId, setActiveId] = useState(null);
  const sectionIds = contents.map((c) => c.id);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.target.offsetTop - b.target.offsetTop);

        if (visible[0]) setActiveId(visible[0].target.id);
      },
      {
        root: null,
        rootMargin: "0px 0px -60% 0px",
        threshold: 0.2,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [sectionIds]);

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="min-h-screen bg-[#fcfcf9] pt-32 pb-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">

          {/* Header */}
          <div className="mb-16 border-b border-teal-900/10 pb-12 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h4 className="text-[#d4af37] text-xs font-black uppercase tracking-[0.4em] mb-4">
                  Legal Framework
                </h4>
                <h1 className="text-4xl md:text-6xl font-serif italic text-teal-950">
                  Cancellation{" "}
                  <span className="not-italic font-sans font-black uppercase tracking-tighter">
                    Policy
                  </span>
                </h1>
              </div>
              <div className="text-teal-950/40 text-[10px] font-bold uppercase tracking-widest">
                Last Updated: {lastUpdated}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

            {/* Sidebar */}
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-32 space-y-4 border-l border-teal-900/5 pl-6">
                <p className="text-[10px] font-black uppercase tracking-widest text-teal-900/30 mb-6">
                  Sections
                </p>

                {contents.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleScrollTo(item.id)}
                      className={[
                        "text-left text-[11px] font-bold uppercase tracking-wider flex items-center gap-2 group transition-all",
                        isActive
                          ? "text-[#d4af37] scale-[1.03]"
                          : "text-teal-950/60 hover:text-[#d4af37]",
                      ].join(" ")}
                    >
                      <span
                        className={[
                          "text-[8px]",
                          isActive
                            ? "text-[#d4af37]"
                            : "text-teal-900/20 group-hover:text-[#d4af37]",
                        ].join(" ")}
                      >
                        {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                      </span>
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Content */}
            <div className="lg:col-span-9 prose prose-teal max-w-none text-teal-950">

              {/* Intro Paragraph */}
              <p className="text-lg text-teal-900/70 leading-relaxed italic font-serif mb-12 border-l-4 border-[#d4af37] pl-8">
                This Cancellation Policy explains how cancellations, rescheduling, no‑shows, and
                parking‑related issues are handled by DivinusGratia Cleaning Services. By booking a
                service, you agree to the terms outlined in this policy.
              </p>

              {/* 1. Introduction */}
              <section id="introduction" className="space-y-4">
                <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight">
                  <FileText className="w-5 h-5 text-[#d4af37]" /> 1. Introduction
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Our cancellation rules ensure fairness, protect staff time, and maintain smooth
                  scheduling for all customers.
                </p>
              </section>

              {/* 2. Standard Cancellations */}
              <section id="standard" className="space-y-4 pt-16">
                <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight">
                  <Clock className="w-5 h-5 text-teal-700" /> 2. Standard Cancellations
                </h2>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>You may cancel or reschedule up to 24 hours before the appointment without penalty.</li>
                  <li>Cancellations made within 24 hours may incur a fee of up to 50% of the service cost.</li>
                </ul>
              </section>

              {/* 3. Late Cancellations & No‑Shows */}
              <section id="late" className="space-y-4 pt-16">
                <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight">
                  <AlertCircle className="w-5 h-5 text-red-600" /> 3. Late Cancellations & No‑Shows
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  A late cancellation fee (up to 50%) applies if:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Our cleaner arrives and cannot gain access</li>
                  <li>No parking has been arranged or paid for</li>
                  <li>The customer is unreachable</li>
                  <li>The environment is unsafe or unsuitable</li>
                  <li>The customer cancels on the day of service</li>
                  <li>The cleaner leaves due to abusive, aggressive, or discriminatory behaviour</li>
                </ul>
                <p className="text-sm text-gray-600">
                  The late‑cancellation fee will be deducted from the amount paid, and the remaining
                  balance will be refunded.
                </p>
              </section>

              {/* 4. Parking‑Related Cancellations */}
              <section id="parking" className="space-y-4 pt-16">
                <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight">
                  <MapPin className="w-5 h-5 text-teal-700" /> 4. Parking‑Related Cancellations
                </h2>
                <p className="text-sm text-gray-600">
                  3.1 If DivinusGratia handles parking, the parking invoice must be paid within 12 hours.
                  <br />
                  3.2 If no parking arrangement is completed 72 hours before the appointment, the booking
                  may be cancelled.
                  <br />
                  3.3 If the cleaner arrives and no parking is available, this is treated as a late
                  cancellation.
                </p>
              </section>

              {/* 5. Refunds */}
              <section id="refunds" className="space-y-4 pt-16">
                <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight">
                  <Ban className="w-5 h-5 text-red-600" /> 5. Refunds
                </h2>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Refunds will exclude non‑refundable payment processing fees.</li>
                  <li>No refunds will be issued if the service is terminated due to abusive or discriminatory behaviour.</li>
                  <li>Refunds are assessed case‑by‑case on the circumstances.</li>
                </ul>
              </section>

              {/* 6. Company‑Initiated Cancellations */}
              <section id="company" className="space-y-4 pt-16">
                <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight">
                  <AlertCircle className="w-5 h-5 text-teal-700" /> 6. Company‑Initiated Cancellations
                </h2>
                <p className="text-sm text-gray-600">
                  We may cancel or reschedule a booking if:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Conditions are unsafe</li>
                  <li>The environment is unsuitable</li>
                  <li>Severe weather or emergencies occur</li>
                  <li>Staff safety is at risk</li>
                </ul>
                <p className="text-sm text-gray-600">
                  In such cases, we will offer rescheduling or a refund (minus processing fees).
                </p>
              </section>

              {/* 7. How to Cancel */}
              <section id="how" className="space-y-4 pt-16">
                <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight">
                  <Phone className="w-5 h-5 text-teal-700" /> 7. How to Cancel
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  You may cancel by:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>WhatsApp</li>
                  <li>Email</li>
                  <li>Phone</li>
                  <li>Website (if applicable)</li>
                </ul>
                <p className="text-sm text-gray-600">
                  Cancellations are only valid once acknowledged by DivinusGratia.
                </p>
              </section>

            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CancellationPage;
