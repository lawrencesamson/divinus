"use client";

import Link from "next/link";
import { Shield, Globe, AlertTriangle, Lock, FileText } from "lucide-react";

const sections = [
  { id: "introduction", label: "1. Acceptance of Terms" },
  { id: "permitted", label: "2. Permitted Use" },
  { id: "prohibited", label: "3. Prohibited Use" },
  { id: "accuracy", label: "4. Accuracy of Information" },
  { id: "thirdparty", label: "5. Third‑Party Links" },
  { id: "intellectual", label: "6. Intellectual Property" },
  { id: "booking", label: "7. Booking System Use" },
  { id: "liability", label: "8. Liability Disclaimer" },
  { id: "changes", label: "9. Changes to This Policy" },
  { id: "contact", label: "10. Contact Information" },
];

export default function WebsiteUsePolicyPage() {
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
          <span className="text-white/60">Website Use Policy</span>
        </div>

        {/* Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#d4af37] mb-3">
            Website Use Policy
          </p>
          <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-white mb-4">
            Terms for using the Divinus Gratia website.
          </h1>
          <p className="text-sm md:text-base text-white/70 leading-relaxed">
            By accessing or using our website, you agree to comply with this Website Use Policy. 
            Please read it carefully to understand your responsibilities and the conditions under 
            which you may use our site.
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
                  <Shield className="w-5 h-5 text-[#d4af37]" />
                  <p className="text-[11px] font-black uppercase tracking-[0.25em] text-white/70">
                    Your responsibilities
                  </p>
                </div>
                <p className="text-xs text-white/70 leading-relaxed">
                  Using our website means agreeing to behave responsibly, legally, and respectfully 
                  while accessing our services and information.
                </p>
              </div>
            </div>
          </aside>

          {/* Content */}
          <section className="lg:col-span-8 xl:col-span-9 space-y-10 text-sm md:text-[15px] leading-relaxed text-white/80">

            {/* 1. Acceptance */}
            <div id="introduction" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2">
                <Globe className="w-5 h-5 text-[#d4af37]" />
                1. Acceptance of Terms
              </h2>
              <p>
                By using this website, you confirm that you are at least 18 years old and that you 
                agree to be bound by this Website Use Policy, our{" "}
                <Link href="/terms-and-conditions" className="text-[#d4af37] hover:opacity-80">
                  Terms & Conditions
                </Link>
                ,{" "}
                <Link href="/privacy-policy" className="text-[#d4af37] hover:opacity-80">
                  Privacy Policy
                </Link>
                , and{" "}
                <Link href="/service-agreement" className="text-[#d4af37] hover:opacity-80">
                  Service Agreement
                </Link>.
              </p>
            </div>

            {/* 2. Permitted Use */}
            <div id="permitted" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">2. Permitted Use</h2>
              <p>You may use this website for:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Browsing our services</li>
                <li>Making bookings</li>
                <li>Submitting enquiries or complaints</li>
                <li>Accessing information about our company</li>
              </ul>
              <p>You agree not to use this website for any unlawful or prohibited purpose.</p>
            </div>

            {/* 3. Prohibited Use */}
            <div id="prohibited" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-[#d4af37]" />
                3. Prohibited Use
              </h2>
              <p>You must NOT:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Attempt to gain unauthorised access to our systems</li>
                <li>Use the website to transmit harmful or malicious code</li>
                <li>Copy, reproduce, or distribute any content without permission</li>
                <li>Misuse our booking system or submit false information</li>
                <li>Interfere with the website’s functionality or security</li>
              </ul>
              <p>Any misuse may result in restricted access or legal action.</p>
            </div>

            {/* 4. Accuracy */}
            <div id="accuracy" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">4. Accuracy of Information</h2>
              <p>We aim to keep all information accurate and up to date, but we do not guarantee:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>That all content is error‑free</li>
                <li>That the website will always be available</li>
                <li>That all service descriptions will remain unchanged</li>
              </ul>
              <p>We reserve the right to update or modify content at any time.</p>
            </div>

            {/* 5. Third‑party */}
            <div id="thirdparty" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">5. Links to Third‑Party Websites</h2>
              <p>
                Our website may contain links to external websites. We are not responsible for their 
                content, privacy practices, or security. You access third‑party sites at your own risk.
              </p>
            </div>

            {/* 6. Intellectual Property */}
            <div id="intellectual" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#d4af37]" />
                6. Intellectual Property
              </h2>
              <p>
                All content on this website — including text, images, logos, branding, and design — is 
                the property of Divinus Gratia Cleaning Services and protected by copyright laws.
              </p>
              <p>You may not:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Copy</li>
                <li>Reproduce</li>
                <li>Modify</li>
                <li>Distribute</li>
              </ul>
              <p>…any content without written permission.</p>
            </div>

            {/* 7. Booking System */}
            <div id="booking" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">7. Booking System Use</h2>
              <p>When using our booking system, you agree to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Provide accurate information</li>
                <li>Use your real name and contact details</li>
                <li>Not make fraudulent or speculative bookings</li>
              </ul>
              <p>Misuse may result in cancellation or refusal of service.</p>
            </div>

            {/* 8. Liability */}
            <div id="liability" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2">
                <Lock className="w-5 h-5 text-[#d4af37]" />
                8. Liability Disclaimer
              </h2>
              <p>We are not liable for:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Website downtime</li>
                <li>Technical errors</li>
                <li>Loss of data</li>
                <li>Any damages resulting from your use of the website</li>
              </ul>
              <p>Your use of the site is at your own risk.</p>
            </div>

            {/* 9. Changes */}
            <div id="changes" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">9. Changes to This Policy</h2>
              <p>
                We may update this Website Use Policy at any time. Continued use of the website means 
                you accept the updated terms.
              </p>
            </div>

            {/* 10. Contact */}
            <div id="contact" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">10. Contact Information</h2>
              <p>
                If you have questions about this policy, contact us at:{" "}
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
