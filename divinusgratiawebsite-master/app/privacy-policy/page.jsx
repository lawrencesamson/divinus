"use client";

import React, { useEffect, useState } from "react";
import {
  FileText,
  HelpCircle,
  ShieldCheck,
  AlertCircle,
  Clock,
  MapPin,
  CreditCard,
  Ban,
  Scale,
} from "lucide-react";

const PrivacyPolicy = () => {
  const lastUpdated = "January 2026";

  const contents = [
    { label: "Introduction", id: "introduction" },
    { label: "Information We Collect", id: "information" },
    { label: "How We Use Your Information", id: "usage" },
    { label: "Sharing Your Information", id: "sharing" },
    { label: "Data Storage & Security", id: "security" },
    { label: "Cookies", id: "cookies" },
    { label: "Your Rights", id: "rights" },
    { label: "Data Retention", id: "retention" },
    { label: "Changes to This Policy", id: "changes" },
    { label: "Contact Us", id: "contact" },
    { label: "Booking Flow Disclaimer", id: "booking-flow" },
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
                  Privacy{" "}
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

              {/* Intro Paragraph */}
              <p className="text-lg text-teal-900/70 leading-relaxed italic font-serif mb-12 border-l-4 border-[#d4af37] pl-8">
                This Privacy Policy explains how Divinus Gratia Cleaning Services (“we”, “us”, “our”)
                collects, uses, stores, and protects your personal information when you visit our website,
                make a booking, or contact us. By using our website or services, you agree to the terms of
                this Privacy Policy.
              </p>

              {/* 1. Introduction */}
              <section id="introduction" className="space-y-4 text-teal-950">
                <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight">
                  <FileText className="w-5 h-5 text-[#d4af37]" /> 1. Introduction
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Divinus Gratia Cleaning Services is committed to protecting your personal information and
                  ensuring transparency in how your data is handled.
                </p>
              </section>

              {/* 2. Information We Collect */}
              <section id="information" className="space-y-4 text-teal-950 pt-16">
                <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight">
                  <HelpCircle className="w-5 h-5 text-teal-600" /> 2. Information We Collect
                </h2>

                <p className="text-sm text-gray-600 font-semibold">A) Information you provide directly:</p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Name</li>
                  <li>Email address</li>
                  <li>Phone number</li>
                  <li>Address for cleaning services</li>
                  <li>Booking details</li>
                  <li>Complaint or enquiry messages</li>
                </ul>

                <p className="text-sm text-gray-600 font-semibold">B) Information collected automatically:</p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>IP address</li>
                  <li>Device information</li>
                  <li>Browser type</li>
                  <li>Pages visited</li>
                  <li>Cookies and tracking data</li>
                </ul>
              </section>

              {/* 3. How We Use Your Information */}
              <section id="usage" className="space-y-4 text-teal-950 pt-16">
                <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight">
                  <ShieldCheck className="w-5 h-5 text-[#d4af37]" /> 3. How We Use Your Information
                </h2>
                <ul className="list-disc pl-6 text-sm text-gray-600 leading-relaxed">
                  <li>Process bookings</li>
                  <li>Provide cleaning services</li>
                  <li>Respond to enquiries and complaints</li>
                  <li>Send booking confirmations and updates</li>
                  <li>Improve our website and customer experience</li>
                  <li>Maintain internal records</li>
                  <li>Comply with legal obligations</li>
                </ul>
                <p className="text-sm text-gray-600">We do not sell your data to third parties.</p>
              </section>

              {/* 4. Sharing Your Information */}
              <section id="sharing" className="space-y-4 text-teal-950 pt-16">
                <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight">
                  <AlertCircle className="w-5 h-5 text-teal-700" /> 4. Sharing Your Information
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">We may share your information with:</p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Trusted service providers (e.g., payment processors, booking platforms)</li>
                  <li>Staff members assigned to your cleaning service</li>
                  <li>Legal authorities if required by law</li>
                </ul>
                <p className="text-sm text-gray-600">
                  We never share your information for marketing by third parties.
                </p>
              </section>

              {/* 5. Data Storage & Security */}
              <section id="security" className="space-y-4 text-teal-950 pt-16">
                <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight">
                  <ShieldCheck className="w-5 h-5 text-[#d4af37]" /> 5. Data Storage & Security
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  We take reasonable technical and organisational measures to protect your data from:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Loss</li>
                  <li>Misuse</li>
                  <li>Unauthorised access</li>
                  <li>Disclosure</li>
                </ul>
                <p className="text-sm text-gray-600">
                  Your information is stored securely and only accessed by authorised personnel.
                </p>
              </section>

              {/* PART 1 ENDS HERE */}
              {/* 6. Cookies */}
              <section id="cookies" className="space-y-4 text-teal-950 pt-16">
                <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight">
                  <Clock className="w-5 h-5 text-teal-700" /> 6. Cookies
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Our website uses cookies to:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Improve functionality</li>
                  <li>Analyse website traffic</li>
                  <li>Enhance user experience</li>
                </ul>
                <p className="text-sm text-gray-600">
                  You can disable cookies in your browser settings.
                </p>
              </section>

              {/* 7. Your Rights */}
              <section id="rights" className="space-y-4 text-teal-950 pt-16">
                <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight">
                  <Scale className="w-5 h-5 text-[#d4af37]" /> 7. Your Rights
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  You have the right to:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Access your personal data</li>
                  <li>Request corrections</li>
                  <li>Request deletion (where legally permitted)</li>
                  <li>Withdraw consent</li>
                  <li>Object to certain processing</li>
                </ul>
                <p className="text-sm text-gray-600">
                  To exercise your rights, contact us at info@divinusgratia.co.uk.
                </p>
              </section>

              {/* 8. Data Retention */}
              <section id="retention" className="space-y-4 text-teal-950 pt-16">
                <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight">
                  <Clock className="w-5 h-5 text-teal-600" /> 8. Data Retention
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  We retain your information only for as long as necessary to:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Provide our services</li>
                  <li>Meet legal requirements</li>
                  <li>Resolve disputes</li>
                </ul>
              </section>

              {/* 9. Changes to This Policy */}
              <section id="changes" className="space-y-4 text-teal-950 pt-16">
                <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight">
                  <AlertCircle className="w-5 h-5 text-teal-700" /> 9. Changes to This Policy
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  We may update this Privacy Policy from time to time. Updates will be posted on this page
                  with a revised “Last Updated” date.
                </p>
              </section>

              {/* 10. Contact Us */}
              <section id="contact" className="space-y-4 text-teal-950 pt-16">
                <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight">
                  <MapPin className="w-5 h-5 text-[#d4af37]" /> 10. Contact Us
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  If you have questions about this Privacy Policy, contact us at:
                </p>
                <p className="text-sm text-gray-600 font-semibold">
                  info@divinusgratia.co.uk
                </p>
              </section>

              {/* 11. Booking Flow Disclaimer */}
              <section id="booking-flow" className="space-y-4 text-teal-950 pt-20 border-t border-gray-200">
                <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight">
                  <CreditCard className="w-5 h-5 text-teal-700" /> Booking Flow Disclaimer
                </h2>

                <p className="text-sm text-gray-600 leading-relaxed">
                  By proceeding with your booking, you acknowledge and agree to the following:
                </p>

                <h3 className="font-semibold text-teal-900">1. Accuracy of Information</h3>
                <p className="text-sm text-gray-600">
                  You confirm that all information provided (address, access details, service selection,
                  contact details) is accurate and complete.
                </p>

                <h3 className="font-semibold text-teal-900">2. Service Agreement</h3>
                <p className="text-sm text-gray-600">
                  By booking, you agree to the terms outlined in our Service Agreement, including service
                  scope, limitations, customer responsibilities, and staff safety requirements.
                </p>

                <h3 className="font-semibold text-teal-900">3. Pricing & Estimates</h3>
                <p className="text-sm text-gray-600">
                  All prices shown are based on the information you provide. Additional charges may apply if:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>The property requires extra time</li>
                  <li>The condition is significantly different from the description</li>
                  <li>Add-ons or extra services are requested</li>
                </ul>

                <h3 className="font-semibold text-teal-900">4. Access Requirements</h3>
                <p className="text-sm text-gray-600">
                  You must ensure safe and timely access to the property. Failure to provide access may
                  result in a cancellation fee.
                </p>

                <h3 className="font-semibold text-teal-900">5. Cancellation & Refund Policy</h3>
                <p className="text-sm text-gray-600">
                  By booking, you agree to our cancellation and refund terms as displayed during checkout.
                </p>

                <h3 className="font-semibold text-teal-900">6. Communication</h3>
                <p className="text-sm text-gray-600">
                  You agree to receive booking confirmations, reminders, and service-related communication
                  via email or SMS.
                </p>

                <h3 className="font-semibold text-teal-900">7. Acceptance of Terms</h3>
                <p className="text-sm text-gray-600">
                  By completing your booking, you confirm that you have read and agree to:
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600">
                  <li>Our Terms & Conditions</li>
                  <li>Our Service Agreement</li>
                  <li>Our Privacy Policy</li>
                </ul>
              </section>

            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
