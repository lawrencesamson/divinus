"use client";

import React, { useEffect, useState } from "react";
import {
  ShieldCheck,
  FileText,
  Scale,
  AlertCircle,
  Clock,
  Ban,
  CreditCard,
  MapPin,
  HelpCircle,
} from "lucide-react";

const TermsAndConditions = () => {
  const lastUpdated = "January 2026";

  const contents = [
    { label: "Services Provided", id: "services" },
    { label: "Service Scope & Inclusions", id: "scope" },
    { label: "Bookings & Appointments", id: "bookings" },
    { label: "Property Access", id: "access" },
    { label: "Pricing & Payments", id: "pricing" },
    { label: "Parking Requirements", id: "parking" },
    { label: "Customer Responsibilities", id: "customer" },
    { label: "Misrepresentation & Incorrect Information", id: "misrepresentation" },
    { label: "Behaviour & Safety Policy", id: "behaviour" },
    { label: "Cancellation Policy", id: "cancellation" },
    { label: "Call-Out Fee", id: "callout" },
    { label: "Payments & Refunds", id: "payments" },
    { label: "Insurance Limitations & Exclusions", id: "insurance" },
    { label: "Company-Initiated Cancellations", id: "company-cancel" },
    { label: "Cleaning Supplies & Equipment", id: "supplies" },
    { label: "Quality Guarantee & Complaints", id: "quality" },
    { label: "Liability", id: "liability" },
    { label: "Health & Safety", id: "health" },
    { label: "Governing Law", id: "law" },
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

        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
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
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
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
                  Terms &{" "}
                  <span className="not-italic font-sans font-black uppercase tracking-tighter">
                    Conditions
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
                      type="button"
                      onClick={() => handleScrollTo(item.id)}
                      className={[
                        "text-left text-[11px] font-bold uppercase tracking-wider flex items-center gap-2 group transition-all cursor-pointer",
                        isActive
                          ? "text-[#d4af37] scale-[1.03]"
                          : "text-teal-950/60 hover:text-[#d4af37]",
                      ].join(" ")}
                    >
                      <span
                        className={[
                          "text-[8px] transition-colors",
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
            <div className="lg:col-span-9 prose prose-teal max-w-none">
              <p className="text-lg text-teal-900/70 leading-relaxed italic font-serif mb-12 border-l-4 border-[#d4af37] pl-8">
                These Terms & Conditions (“Terms”) govern all cleaning services provided by DivinusGratia
                Cleaning Services (“we”, “us”, “our”). By booking a service, the customer (“you”, “your”)
                agrees to these Terms in full.
              </p>

              <section className="space-y-16 text-teal-950">
                {/* 1. Services Provided */}
                <section id="services">
                  <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight text-teal-950">
                    <FileText className="w-5 h-5 text-[#d4af37]" /> 1. Services Provided
                  </h2>
                  <div className="mt-6 space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>We offer domestic and commercial cleaning services including:</p>
                    <ul className="list-disc pl-6">
                      <li>Regular Cleaning</li>
                      <li>One-Off Cleaning</li>
                      <li>Deep Cleaning</li>
                      <li>End of Tenancy Cleaning</li>
                      <li>After-Builders Cleaning</li>
                      <li>Airbnb Turnover Cleaning</li>
                      <li>Add-On Services</li>
                      <li>Commercial Cleaning (coming soon)</li>
                    </ul>
                  </div>
                </section>

                {/* 1A. Service Scope & Inclusions */}
                <section id="scope">
                  <h2 className="text-xl font-black uppercase tracking-tight text-teal-950">
                    1A. Service Scope & Inclusions
                  </h2>
                  <div className="mt-4 space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>
                      1A.1 The specific tasks included in each cleaning service are listed on the “Service
                      Descriptions” page of our website.
                    </p>
                    <p>1A.2 These descriptions form part of your agreement with us.</p>
                    <p>
                      1A.3 Any tasks not listed as included are considered add-ons and may incur additional
                      charges.
                    </p>
                    <p>1A.4 You are responsible for reviewing the service descriptions before booking.</p>
                    <p>
                      1A.5 Any special requests must be communicated in advance and confirmed by
                      DivinusGratia.
                    </p>
                  </div>
                </section>

                {/* 2. Bookings & Appointments */}
                <section id="bookings">
                  <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight text-teal-950">
                    <HelpCircle className="w-5 h-5 text-teal-600" /> 2. Bookings & Appointments
                  </h2>
                  <div className="mt-4 space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>
                      2.1 All bookings must be made through our approved channels (website, WhatsApp, email,
                      or phone).
                    </p>
                    <p>2.2 Bookings are only confirmed once acknowledged by us.</p>
                    <p>
                      2.3 You must provide accurate information regarding property size, condition, access,
                      and parking.
                    </p>
                    <p>2.4 Changes to bookings are subject to availability.</p>
                  </div>
                </section>

                {/* 3. Property Access */}
                <section id="access" className="bg-teal-50 p-8 rounded-4xl border border-teal-100">
                  <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight text-teal-950">
                    <MapPin className="w-5 h-5 text-teal-600" /> 3. Property Access
                  </h2>
                  <div className="mt-4 space-y-3 text-sm text-teal-900/80 leading-relaxed">
                    <p>3.1 You must ensure the cleaner can access the property at the scheduled time.</p>
                    <p>
                      3.2 If access is delayed or denied due to incorrect codes, keys, instructions, or
                      absence, this may result in:
                    </p>
                    <ul className="list-disc pl-6">
                      <li>A late-cancellation fee (up to 50%); or</li>
                      <li>A £30 call-out fee.</li>
                    </ul>
                    <p>
                      3.3 If access cannot be gained after reasonable attempts, the appointment will be
                      treated as a late cancellation.
                    </p>
                  </div>
                </section>

                {/* 4. Pricing & Payments */}
                <section id="pricing">
                  <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight text-teal-950">
                    <CreditCard className="w-5 h-5 text-[#d4af37]" /> 4. Pricing & Payments
                  </h2>
                  <div className="mt-4 space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>4.1 All prices are listed on our website and are subject to change.</p>
                    <p>4.2 Payment is required at the time of booking unless otherwise agreed.</p>
                    <p>
                      4.3 Prices may vary based on property size, condition, and any additional services
                      requested.
                    </p>
                  </div>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-white border border-gray-100 rounded-2xl">
                      <p className="text-[10px] font-black text-[#d4af37] uppercase mb-2">
                        4A. Hourly Pricing
                      </p>
                      <p className="text-xs text-gray-600 font-medium">
                        4A.1 Hourly pricing only applies to Regular Cleaning and One-Off Cleaning.
                      </p>
                    </div>
                    <div className="p-6 bg-white border border-gray-100 rounded-2xl">
                      <p className="text-[10px] font-black text-[#d4af37] uppercase mb-2">
                        4A. Fixed Pricing
                      </p>
                      <p className="text-xs text-gray-600 font-medium">
                        4A.2 All other services are fixed-price based on property size, starting with a
                        studio rate and an additional £14 per extra bedroom. Final pricing may be adjusted
                        based on property condition, access, level of dirt, or additional tasks required.
                      </p>
                      <p className="text-xs text-gray-600 font-medium mt-2">
                        4A.3 Fixed-price services follow a full checklist and are not limited by time.
                      </p>
                      <p className="text-xs text-gray-600 font-medium mt-2">
                        4A.4 Add-on services are priced individually and may be added to any booking.
                      </p>
                    </div>
                  </div>
                </section>

                {/* 5. Parking Requirements */}
                <section id="parking" className="bg-white p-8 rounded-4xl border-2 border-dashed border-teal-200">
                  <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight text-teal-950">
                    <Clock className="w-5 h-5 text-teal-600" /> 5. Parking Requirements
                  </h2>
                  <div className="mt-4 space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>5.1 You must indicate whether free parking is available during booking.</p>
                    <p>5.2 If free parking is not available, you must either:</p>
                    <ul className="list-disc pl-6">
                      <li>Provide a visitor permit;</li>
                      <li>Cover paid parking;</li>
                      <li>Allow us to handle parking and receive an invoice; or</li>
                      <li>Request clarification before the appointment.</li>
                    </ul>
                    <p>
                      5.3 If no parking arrangement is completed <strong>72 hours before the appointment</strong>,
                      the booking may be cancelled (refund minus processing fees).
                    </p>
                    <p>5.4 If a parking invoice is not paid within 12 hours, the booking remains pending.</p>
                    <p>5.5 If the cleaner arrives and no parking is available, this is treated as a late cancellation.</p>
                  </div>
                </section>

                {/* 6. Customer Responsibilities */}
                <section id="customer">
                  <h2 className="text-xl font-black uppercase tracking-tight text-teal-950">
                    6. Customer Responsibilities
                  </h2>
                  <div className="mt-4 space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>6.1 You must ensure the property is safe, accessible, and suitable for cleaning.</p>
                    <p>6.2 You must disclose hazards, special requirements, or sensitive areas.</p>
                    <p>6.3 Pets must be secured.</p>
                    <p>6.4 You must treat our staff with respect at all times.</p>
                  </div>
                </section>

                {/* 6A. Misrepresentation */}
                <section id="misrepresentation">
                  <h2 className="text-xl font-black uppercase tracking-tight text-teal-950">
                    6A. Misrepresentation & Incorrect Information
                  </h2>
                  <div className="mt-4 space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>6A.1 You must provide accurate information regarding the property and booking.</p>
                    <p>6A.2 If false or incomplete information affects the service, we may:</p>
                    <ul className="list-disc pl-6">
                      <li>Adjust the price;</li>
                      <li>Decline the service;</li>
                      <li>Treat the appointment as a late cancellation; or</li>
                      <li>Apply a £30 call-out fee.</li>
                    </ul>
                    <p>6A.3 No refunds will be issued where misrepresentation results in unsafe or unsuitable conditions.</p>
                  </div>
                </section>

                {/* 7. Behaviour & Safety */}
                <section id="behaviour" className="bg-red-50/50 p-8 rounded-4xl border border-red-100">
                  <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight text-red-950">
                    <Ban className="w-5 h-5 text-red-600" /> 7. Behaviour & Safety Policy
                  </h2>
                  <div className="mt-4 space-y-3 text-sm text-red-900/70 leading-relaxed font-medium">
                    <p>
                      7.1 We operate a strict zero-tolerance policy for abuse, aggression, harassment,
                      threats, racism, discrimination, or unsafe environments.
                    </p>
                    <p>7.2 Cleaners may leave immediately if they feel unsafe.</p>
                    <p>7.3 No refunds will be issued if the service is terminated due to inappropriate behaviour.</p>
                  </div>
                </section>

                {/* 8. Cancellation Policy */}
                <section id="cancellation">
                  <h2 className="text-xl font-black uppercase tracking-tight text-teal-950 mb-6">
                    8. Cancellation Policy
                  </h2>
                  <div className="space-y-4 text-sm text-gray-600 leading-relaxed mb-4">
                    <p>
                      8.1 Standard Cancellations: You may cancel or reschedule up to 24 hours before the
                      appointment without penalty (excluding processing fees). Cancellations within 24 hours
                      may incur up to 50% of the service cost.
                    </p>
                    <p>8.2 Late Cancellations & No-Shows: A late-cancellation fee (up to 50%) applies if:</p>
                    <ul className="list-disc pl-6">
                      <li>The cleaner cannot gain access;</li>
                      <li>No parking is arranged;</li>
                      <li>You are unreachable;</li>
                      <li>The environment is unsafe;</li>
                      <li>You cancel on the day.</li>
                    </ul>
                    <p>
                      8.3 Parking-Related Cancellations: No parking arrangement 72 hours before, or no
                      parking on arrival, may result in cancellation or late-cancellation fees.
                    </p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-teal-900/10">
                          <th className="py-4 font-black uppercase tracking-widest text-teal-900/40">
                            Notice Period
                          </th>
                          <th className="py-4 font-black uppercase tracking-widest text-teal-900/40">
                            Fee Applied
                          </th>
                        </tr>
                      </thead>
                      <tbody className="text-gray-600">
                        <tr className="border-b border-gray-50">
                          <td className="py-4 font-bold text-teal-900">Over 24 Hours</td>
                          <td className="py-4">No penalty (excluding processing fees)</td>
                        </tr>
                        <tr className="border-b border-gray-50">
                          <td className="py-4 font-bold text-teal-900">Within 24 Hours</td>
                          <td className="py-4">Up to 50% of service cost</td>
                        </tr>
                        <tr>
                          <td className="py-4 font-bold text-teal-900">On the Day / No Access</td>
                          <td className="py-4">Late cancellation fee (50%) + £30 call-out</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 9. Call-Out Fee */}
                <section id="callout">
                  <h2 className="text-xl font-black uppercase tracking-tight text-teal-950">
                    9. Call-Out Fee
                  </h2>
                  <div className="mt-4 space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>
                      9.1 A £30 call-out fee applies when the cleaner attends but cannot begin due to
                      customer-related issues.
                    </p>
                    <p>9.2 This fee is non-refundable.</p>
                  </div>
                </section>

                {/* 10 & 11. Payments & Refunds */}
                <section id="payments">
                  <h2 className="text-xl font-black uppercase tracking-tight text-teal-950">
                    10 & 11. Payments & Refunds
                  </h2>
                  <div className="mt-4 space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>10.1 Payments must be made through approved platforms.</p>
                    <p>10.2 Bookings are confirmed only once payment is received.</p>
                    <p>10.3 Payment processing fees are non-refundable.</p>
                    <p>10.4 Refunds exclude processing fees.</p>
                    <p>11.1 Refunds exclude payment processing fees.</p>
                    <p>11.2 Refunds are assessed on an individual basis.</p>
                    <p>11.3 No refunds are issued in cases of abusive or discriminatory behaviour.</p>
                    <p>11.4 Refunds are issued only to the original payment method.</p>
                  </div>
                </section>

                {/* 12. Insurance Limitations & Exclusions */}
                <section id="insurance" className="pt-12 border-t border-gray-100">
                  <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight text-teal-950">
                    <ShieldCheck className="w-5 h-5 text-[#d4af37]" /> 12. Insurance Limitations & Exclusions
                  </h2>
                  <div className="mt-4 space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>12.1 We hold public liability insurance for accidental damage caused by our cleaners.</p>
                    <p>12.2 All claims are subject to the terms and conditions of our insurer.</p>
                    <p>12.3 We are not liable for claims outside the scope of our insurance cover.</p>
                    <p>12.4 Items valued over £500 must be declared in writing prior to service.</p>
                    <p>12.5 Insurance does not cover:</p>
                    <ul className="list-disc pl-6">
                      <li>Wear and tear;</li>
                      <li>Pre-existing damage;</li>
                      <li>Unsecured items;</li>
                      <li>Fragile items not stored safely;</li>
                      <li>Damage caused by misrepresentation.</li>
                    </ul>
                  </div>
                </section>

                {/* 13. Company-Initiated Cancellations */}
                <section id="company-cancel">
                  <h2 className="text-xl font-black uppercase tracking-tight text-teal-950">
                    13. Company-Initiated Cancellations
                  </h2>
                  <div className="mt-4 space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>We may cancel or reschedule a booking if:</p>
                    <ul className="list-disc pl-6">
                      <li>Conditions are unsafe;</li>
                      <li>The environment is unsuitable for cleaning;</li>
                      <li>Severe weather or emergencies occur; or</li>
                      <li>Staff safety is at risk.</li>
                    </ul>
                    <p>Where appropriate, a refund (minus processing fees) or rescheduling will be offered.</p>
                  </div>
                </section>

                {/* 14. Cleaning Supplies & Equipment */}
                <section id="supplies">
                  <h2 className="text-xl font-black uppercase tracking-tight text-teal-950">
                    14. Cleaning Supplies & Equipment
                  </h2>
                  <div className="mt-4 space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>14.1 We provide standard cleaning products and equipment.</p>
                    <p>14.2 If you prefer your own products, please inform us in advance.</p>
                    <p>14.3 We do not use bleach unless specifically requested.</p>
                  </div>
                </section>

                {/* 15 & 16. Quality Guarantee & Complaints */}
                <section id="quality" className="pt-12 border-t border-gray-100">
                  <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight text-teal-950">
                    <AlertCircle className="w-5 h-5 text-teal-700" /> 15 & 16. Quality Guarantee & Complaints
                  </h2>
                  <div className="mt-4 space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>15.1 We aim to deliver high-quality cleaning on every visit.</p>
                    <p>
                      15.2 If you have any concerns about the service, please let us know within 24 hours so
                      we can review and address them promptly. Where appropriate, we may offer a
                      complimentary re-clean to help resolve the issue.
                    </p>
                    <p>15.3 Refunds are not guaranteed.</p>
                    <p>16.1 Complaints should be submitted within 24 hours of the service.</p>
                    <p>16.2 Accepted channels include our website, WhatsApp, email, or phone.</p>
                    <p>16.3 We aim to respond to complaints promptly.</p>
                    <p>16.4 Possible outcomes may include:</p>
                    <ul className="list-disc pl-6">
                      <li>A complimentary re-clean;</li>
                      <li>A partial refund;</li>
                      <li>A goodwill gesture; or</li>
                      <li>No remedy where the issue falls outside our policy.</li>
                    </ul>
                    <p>
                      16.5 Reports made after 24 hours may be more difficult for us to assess, but we will
                      always do our best to help where possible.
                    </p>
                  </div>
                </section>

                {/* 17. Liability */}
                <section id="liability">
                  <h2 className="text-xl font-black uppercase tracking-tight text-teal-950">
                    17. Liability
                  </h2>
                  <div className="mt-4 space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>17.1 We are insured for accidental damage caused by our cleaners.</p>
                    <p>17.2 We are not liable for:</p>
                    <ul className="list-disc pl-6">
                      <li>Unsecured items;</li>
                      <li>Pre-existing damage;</li>
                      <li>Wear and tear;</li>
                      <li>Undeclared high-value items.</li>
                    </ul>
                    <p>17.3 You are responsible for securing valuables and fragile items before the service.</p>
                  </div>
                </section>

                {/* 18. Health & Safety */}
                <section id="health">
                  <h2 className="text-xl font-black uppercase tracking-tight text-teal-950">
                    18. Health & Safety
                  </h2>
                  <div className="mt-4 space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>18.1 We may refuse or discontinue service if:</p>
                    <ul className="list-disc pl-6">
                      <li>The environment is unsafe;</li>
                      <li>There is excessive clutter;</li>
                      <li>Hazardous materials are present; or</li>
                      <li>There is aggressive or threatening behaviour.</li>
                    </ul>
                    <p>18.2 Cleaners must not lift heavy furniture or perform unsafe tasks.</p>
                  </div>
                </section>

                {/* 19. Governing Law */}
                <section id="law" className="pt-12 border-t border-gray-100">
                  <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight text-teal-950">
                    <Scale className="w-5 h-5 text-teal-950" /> 19. Governing Law
                  </h2>
                  <p className="mt-6 text-sm text-gray-600">
                    These Terms are governed by the laws of England and Wales. Any disputes arising from or
                    in connection with these Terms shall be subject to the exclusive jurisdiction of the
                    courts of England and Wales.
                  </p>
                </section>
              </section>

              {/* Quality Guarantee Footer Highlight */}
              <div className="mt-20 p-10 bg-teal-950 rounded-[3rem] text-white relative overflow-hidden">
                <div className="absolute -right-8 -bottom-8 text-white/5 rotate-12">
                  <ShieldCheck size={200} />
                </div>
                <h3 className="text-2xl font-serif italic mb-4">Quality Assurance</h3>
                <p className="text-teal-100/60 text-sm mb-8 max-w-xl">
                  If you have any concerns about the service, please let us know within 24 hours 
                  so we can review and address them promptly. Where appropriate
                </p>
                <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-[#d4af37]">
                  <AlertCircle className="w-4 h-4" />
                  we may offer a complimentary re‑clean to help resolve the issue.     Concerns reported beyond 24 hours may fall outside our standard
                   review window, though we will still consider them where feasible.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default TermsAndConditions;
