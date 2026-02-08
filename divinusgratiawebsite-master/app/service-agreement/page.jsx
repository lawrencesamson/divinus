"use client";

import React, { useEffect, useState } from "react";

const ServiceAgreement = () => {
  const lastUpdated = "January 2026";

  const contents = [
    { label: "Overview", id: "overview" },
    { label: "Services Provided", id: "services" },
    { label: "Bookings & Appointments", id: "bookings" },
    { label: "Access to the Property", id: "access" },
    { label: "Pricing & Payments", id: "pricing" },
    { label: "Parking Requirements", id: "parking" },
    { label: "Customer Responsibilities", id: "responsibilities" },
    { label: "Behaviour & Safety Policy", id: "behaviour" },
    { label: "Cancellation Policy", id: "cancellations" },
    { label: "Call-Out Fee", id: "callout" },
    { label: "Payments", id: "payments" },
    { label: "Refunds", id: "refunds" },
    { label: "Insurance Limitations", id: "insurance" },
    { label: "Company-Initiated Cancellations", id: "company-cancellations" },
    { label: "Cleaning Supplies & Equipment", id: "supplies" },
    { label: "Quality Guarantee", id: "quality" },
    { label: "Feedback & Complaints", id: "complaints" },
    { label: "Liability", id: "liability" },
    { label: "Health & Safety", id: "health-safety" },
    { label: "Required Forms", id: "forms" },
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
                  Service{" "}
                  <span className="not-italic font-sans font-black uppercase tracking-tighter">
                    Agreement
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
            <div className="lg:col-span-9 prose prose-teal max-w-none text-teal-950">
              {/* Intro paragraph */}
              <p className="text-lg text-teal-900/70 leading-relaxed italic font-serif mb-12 border-l-4 border-[#d4af37] pl-8">
                This Master Service Agreement governs all cleaning services provided by DivinusGratia
                Cleaning Services. By booking a service, you agree to this Agreement in full, alongside our
                Terms & Conditions and related policies.
              </p>

              {/* Overview */}
              <section id="overview" className="space-y-4">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  Overview
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  This Service Agreement (“Agreement”) governs all cleaning services provided by
                  DivinusGratia Cleaning Services (“we”, “us”, “our”). By booking a service, the customer
                  (“you”, “your”) agrees to this Agreement in full.
                </p>
              </section>

              {/* 1. Services Provided */}
              <section id="services" className="space-y-4 pt-16">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  1. Services Provided
                </h2>
                <p className="text-sm text-gray-600">
                  1.1 We offer domestic and commercial cleaning services including:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Regular Cleaning</li>
                  <li>One-Off Cleaning</li>
                  <li>Deep Cleaning</li>
                  <li>End of Tenancy Cleaning</li>
                  <li>After-Builders Cleaning</li>
                  <li>Airbnb Turnover Cleaning</li>
                  <li>Add-On Services</li>
                  <li>Commercial Cleaning (coming soon)</li>
                </ul>
                <p className="text-sm text-gray-600">
                  1.2 The specific tasks included in each service are listed on our website under Service
                  Descriptions.
                  <br />
                  1.3 These descriptions form part of this Agreement.
                  <br />
                  1.4 Tasks not listed as included are considered add-ons and may incur additional charges.
                  <br />
                  1.5 Special requests must be communicated in advance and confirmed by us.
                </p>
              </section>

              {/* 2. Bookings & Appointments */}
              <section id="bookings" className="space-y-4 pt-16">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  2. Bookings & Appointments
                </h2>
                <p className="text-sm text-gray-600">
                  2.1 Bookings must be made through our approved channels (website, WhatsApp, email, phone).
                  <br />
                  2.2 A booking is only confirmed once acknowledged by us.
                  <br />
                  2.3 You must provide accurate information regarding property size, condition, access, and
                  parking.
                  <br />
                  2.4 Changes to bookings are subject to availability.
                </p>
              </section>

              {/* 3. Access to the Property */}
              <section id="access" className="space-y-4 pt-16">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  3. Access to the Property
                </h2>
                <p className="text-sm text-gray-600">
                  3.1 You must ensure the cleaner can access the property at the scheduled time.
                  <br />
                  3.2 Access issues caused by incorrect codes, keys, instructions, or absence may result in:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>A late-cancellation fee (up to 50%), or</li>
                  <li>A £30 call-out fee</li>
                </ul>
                <p className="text-sm text-gray-600">
                  3.3 If access cannot be gained after reasonable attempts, the appointment will be treated
                  as a late cancellation.
                </p>
              </section>

              {/* 4. Pricing & Payments */}
              <section id="pricing" className="space-y-4 pt-16">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  4. Pricing & Payments
                </h2>
                <p className="text-sm text-gray-600">
                  4.1 Prices are listed on our website and may change.
                  <br />
                  4.2 Payment is required at the time of booking unless otherwise agreed.
                  <br />
                  4.3 Prices may vary based on property size, condition, access, and additional tasks.
                </p>
                <p className="text-sm text-gray-600 font-semibold">
                  4A. Pricing Structure
                </p>
                <p className="text-sm text-gray-600">
                  4A.1 Hourly pricing applies only to Regular Cleaning and One-Off Cleaning.
                  <br />
                  4A.2 All other services are fixed-price based on property size, starting with a studio rate
                  plus £14 per additional bedroom.
                  <br />
                  4A.3 Fixed-price services follow a full checklist and are not limited by time.
                  <br />
                  4A.4 Add-on services are priced individually.
                </p>
              </section>

              {/* 5. Parking Requirements */}
              <section id="parking" className="space-y-4 pt-16">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  5. Parking Requirements
                </h2>
                <p className="text-sm text-gray-600">
                  5.1 You must indicate whether free parking is available.
                  <br />
                  5.2 If not, you must either:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Provide a visitor permit</li>
                  <li>Cover paid parking</li>
                  <li>Allow us to handle parking and receive an invoice</li>
                  <li>Request clarification before the appointment</li>
                </ul>
                <p className="text-sm text-gray-600">
                  5.3 <span className="font-semibold">72-Hour Rule:</span> If no parking arrangement is
                  completed 72 hours before the appointment, the booking may be cancelled (refund minus
                  processing fees).
                  <br />
                  5.4 Parking invoices must be paid within 12 hours.
                  <br />
                  5.5 If the cleaner arrives and no parking is available, this is treated as a late
                  cancellation.
                </p>
              </section>

              {/* 6. Customer Responsibilities */}
              <section id="responsibilities" className="space-y-4 pt-16">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  6. Customer Responsibilities
                </h2>
                <p className="text-sm text-gray-600">
                  6.1 You must ensure the property is safe, accessible, and suitable for cleaning.
                  <br />
                  6.2 You must disclose hazards, special requirements, or sensitive areas.
                  <br />
                  6.3 Pets must be secured.
                  <br />
                  6.4 You must treat our staff with respect at all times.
                </p>
                <p className="text-sm text-gray-600 font-semibold">
                  6A. Misrepresentation & Incorrect Information
                </p>
                <p className="text-sm text-gray-600">
                  6A.1 You must provide accurate information.
                  <br />
                  6A.2 If false or incomplete information affects the service, we may:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Adjust the price</li>
                  <li>Decline the service</li>
                  <li>Treat the appointment as a late cancellation</li>
                  <li>Apply a £30 call-out fee</li>
                </ul>
                <p className="text-sm text-gray-600">
                  6A.3 No refunds will be issued where misrepresentation results in unsafe or unsuitable
                  conditions.
                </p>
              </section>

              {/* 7. Behaviour & Safety Policy */}
              <section id="behaviour" className="space-y-4 pt-16">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  7. Behaviour & Safety Policy
                </h2>
                <p className="text-sm text-gray-600">
                  7.1 We operate a strict zero-tolerance policy for:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Abuse</li>
                  <li>Aggression</li>
                  <li>Harassment</li>
                  <li>Threats</li>
                  <li>Racism or discrimination</li>
                  <li>Unsafe environments</li>
                </ul>
                <p className="text-sm text-gray-600">
                  7.2 Cleaners may leave immediately if they feel unsafe.
                  <br />
                  7.3 No refunds will be issued if the service is terminated due to inappropriate behaviour.
                </p>
              </section>

              {/* 8. Cancellation Policy */}
              <section id="cancellations" className="space-y-4 pt-16">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  8. Cancellation Policy
                </h2>
                <p className="text-sm text-gray-600 font-semibold">
                  8.1 Standard Cancellations
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Cancel or reschedule up to 24 hours before the appointment without penalty.</li>
                  <li>Cancellations within 24 hours may incur up to 50% of the service cost.</li>
                </ul>
                <p className="text-sm text-gray-600 font-semibold">
                  8.2 Late Cancellations & No-Shows
                </p>
                <p className="text-sm text-gray-600">
                  A late-cancellation fee (up to 50%) applies if:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Cleaner cannot gain access</li>
                  <li>No parking is arranged</li>
                  <li>You are unreachable</li>
                  <li>The environment is unsafe</li>
                  <li>You cancel on the day</li>
                </ul>
                <p className="text-sm text-gray-600 font-semibold">
                  8.3 Parking-Related Cancellations
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Parking invoices must be paid within 12 hours.</li>
                  <li>No parking arrangement 72 hours before = cancellation (refund minus fees).</li>
                  <li>No parking on arrival = late cancellation.</li>
                </ul>
              </section>

              {/* 9. Call-Out Fee */}
              <section id="callout" className="space-y-4 pt-16">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  9. Call-Out Fee
                </h2>
                <p className="text-sm text-gray-600">
                  9.1 A £30 call-out fee applies when the cleaner attends but cannot begin due to
                  customer-related issues.
                  <br />
                  9.2 This fee is non-refundable.
                </p>
              </section>

              {/* 10. Payments */}
              <section id="payments" className="space-y-4 pt-16">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  10. Payments
                </h2>
                <p className="text-sm text-gray-600">
                  10.1 Payments must be made through approved platforms.
                  <br />
                  10.2 Bookings are confirmed only once payment is received.
                  <br />
                  10.3 Payment processing fees are non-refundable.
                  <br />
                  10.4 Refunds exclude processing fees.
                </p>
              </section>

              {/* 11. Refunds */}
              <section id="refunds" className="space-y-4 pt-16">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  11. Refunds
                </h2>
                <p className="text-sm text-gray-600">
                  11.1 Refunds exclude payment processing fees.
                  <br />
                  11.2 Refunds are assessed case-by-case.
                  <br />
                  11.3 No refunds for abusive or discriminatory behaviour.
                  <br />
                  11.4 Refunds are issued only to the original payment method.
                </p>
              </section>

              {/* 12. Insurance Limitations & Exclusions */}
              <section id="insurance" className="space-y-4 pt-16">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  12. Insurance Limitations & Exclusions
                </h2>
                <p className="text-sm text-gray-600">
                  12.1 We hold public liability insurance for accidental damage caused by our cleaners.
                  <br />
                  12.2 All claims are subject to insurer terms.
                  <br />
                  12.3 We are not liable for claims outside our insurance scope.
                  <br />
                  12.4 Items over £500 must be declared in writing.
                </p>
                <p className="text-sm text-gray-600">
                  12.5 Insurance does not cover:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Wear and tear</li>
                  <li>Pre-existing damage</li>
                  <li>Unsecured items</li>
                  <li>Fragile items not stored safely</li>
                  <li>Damage caused by misrepresentation</li>
                </ul>
              </section>

              {/* 13. Company-Initiated Cancellations */}
              <section id="company-cancellations" className="space-y-4 pt-16">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  13. Company-Initiated Cancellations
                </h2>
                <p className="text-sm text-gray-600">
                  We may cancel or reschedule if:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Conditions are unsafe</li>
                  <li>The environment is unsuitable</li>
                  <li>Severe weather or emergencies occur</li>
                  <li>Staff safety is at risk</li>
                </ul>
                <p className="text-sm text-gray-600">
                  Refunds (minus processing fees) or rescheduling will be offered.
                </p>
              </section>

              {/* 14. Cleaning Supplies & Equipment */}
              <section id="supplies" className="space-y-4 pt-16">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  14. Cleaning Supplies & Equipment
                </h2>
                <p className="text-sm text-gray-600">
                  14.1 We provide standard cleaning products and equipment.
                  <br />
                  14.2 If you prefer your own products, inform us in advance.
                  <br />
                  14.3 We do not use bleach unless requested.
                </p>
              </section>

              {/* 15. Quality Guarantee */}
              <section id="quality" className="space-y-4 pt-16">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  15. Quality Guarantee
                </h2>
                <p className="text-sm text-gray-600">
                  15.1 We aim to deliver high-quality cleaning.
                  <br />
                  15.2 Issues must be reported within 24 hours.
                  <br />
                  15.3 A free re-clean may be offered at our discretion.
                  <br />
                  15.4 Refunds are not guaranteed.
                </p>
              </section>

              {/* 16. Feedback & Complaints */}
              <section id="complaints" className="space-y-4 pt-16">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  16. Feedback & Complaints
                </h2>
                <p className="text-sm text-gray-600">
                  16.1 Complaints must be submitted within 24 hours.
                  <br />
                  16.2 Accepted channels: website, WhatsApp, email, phone.
                  <br />
                  16.3 We aim to respond promptly.
                </p>
                <p className="text-sm text-gray-600">
                  16.4 Possible outcomes:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Free re-clean</li>
                  <li>Partial refund</li>
                  <li>Goodwill gesture</li>
                  <li>No remedy (if outside policy)</li>
                </ul>
                <p className="text-sm text-gray-600">
                  16.5 Complaints after 24 hours may not be reviewed.
                </p>
              </section>

              {/* 17. Liability */}
              <section id="liability" className="space-y-4 pt-16">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  17. Liability
                </h2>
                <p className="text-sm text-gray-600">
                  17.1 We are insured for accidental damage caused by cleaners.
                  <br />
                  17.2 We are not liable for:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Unsecured items</li>
                  <li>Pre-existing damage</li>
                  <li>Wear and tear</li>
                  <li>Undeclared high-value items</li>
                </ul>
                <p className="text-sm text-gray-600">
                  17.3 You must secure valuables and fragile items.
                </p>
              </section>

              {/* 18. Health & Safety */}
              <section id="health-safety" className="space-y-4 pt-16">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  18. Health & Safety
                </h2>
                <p className="text-sm text-gray-600">
                  18.1 We may refuse service if:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>The environment is unsafe</li>
                  <li>There is excessive clutter</li>
                  <li>Hazardous materials are present</li>
                  <li>There is aggressive behaviour</li>
                </ul>
                <p className="text-sm text-gray-600">
                  18.2 Cleaners must not lift heavy furniture or perform unsafe tasks.
                </p>
              </section>

              {/* 19. Required Forms */}
<section id="forms" className="space-y-4 pt-16">
  <h2 className="text-xl font-black uppercase tracking-tight">
    19. Required Forms
  </h2>

  <p className="text-sm text-gray-600">
    19.1 You must complete the following forms within 24 hours of booking:
  </p>

  <div className="space-y-3 pl-2">
    <a
      href="/forms/access-property-information.pdf"
      download
      className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-teal-900 hover:text-[#d4af37] transition"
    >
      <span className="w-2 h-2 bg-[#d4af37] rounded-full"></span>
      Access & Parking Form (PDF)
    </a>

    <a
      href="/forms/property-details-form.pdf"
      download
      className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-teal-900 hover:text-[#d4af37] transition"
    >
      <span className="w-2 h-2 bg-[#d4af37] rounded-full"></span>
      Property Details Form (PDF)
    </a>

    <a
      href="/forms/safety-special-instructions.pdf"
      download
      className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-teal-900 hover:text-[#d4af37] transition"
    >
      <span className="w-2 h-2 bg-[#d4af37] rounded-full"></span>
      Safety & Special Instructions Form (PDF)
    </a>
  </div>

  <p className="text-sm text-gray-600">
    19.2 Failure to complete required forms may result in cancellation.
  </p>
</section>


              {/* 20. Governing Law */}
              <section id="law" className="space-y-4 pt-16">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  20. Governing Law
                </h2>
                <p className="text-sm text-gray-600">
                  This Agreement is governed by the laws of England and Wales.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ServiceAgreement;
