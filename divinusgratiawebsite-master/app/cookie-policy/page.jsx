"use client";

import Link from "next/link";
import { Cookie, Shield, Globe, Settings, Clock } from "lucide-react";

const sections = [
  { id: "introduction", label: "1. Introduction" },
  { id: "what-are-cookies", label: "2. What cookies are" },
  { id: "types", label: "3. Types of cookies we use" },
  { id: "why-we-use", label: "4. Why we use cookies" },
  { id: "third-party", label: "5. Third‑party cookies" },
  { id: "managing", label: "6. How to manage or disable cookies" },
  { id: "consent", label: "7. Your consent & withdrawal" },
  { id: "changes", label: "8. Changes to this policy" },
];

export default function CookiePolicyPage() {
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
          <span className="text-white/60">Cookie Policy</span>
        </div>

        {/* Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#d4af37] mb-3">
            Cookie Policy
          </p>
          <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-white mb-4">
            How and why we use cookies on our website.
          </h1>
          <p className="text-sm md:text-base text-white/70 leading-relaxed">
            This Cookie Policy explains how Divinus Gratia Mega Biz Ltd uses cookies and similar
            technologies to provide, protect, and improve your experience on our website. It also
            explains your rights and how you can manage your cookie preferences at any time.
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
                  <Cookie className="w-5 h-5 text-[#d4af37]" />
                  <p className="text-[11px] font-black uppercase tracking-[0.25em] text-white/70">
                    Your control
                  </p>
                </div>
                <p className="text-xs text-white/70 leading-relaxed">
                  You can accept, reject, or customise cookies at any time using your browser settings
                  or by clearing your stored preferences.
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
                This Cookie Policy explains how Divinus Gratia Mega Biz Ltd (“we”, “us”, “our”) uses
                cookies and similar technologies on our website. It should be read alongside our{" "}
                <Link href="/privacy-policy" className="text-[#d4af37] hover:opacity-80">
                  Privacy Policy
                </Link>.
              </p>
            </div>

            {/* 2. What are cookies */}
            <div id="what-are-cookies" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">2. What cookies are</h2>
              <p>
                Cookies are small text files stored on your device when you visit a website. They help
                websites function properly, remember your preferences, and understand how visitors use
                the site.
              </p>
            </div>

            {/* 3. Types of cookies */}
            <div id="types" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">3. Types of cookies we use</h2>

              <p>We use the following categories of cookies:</p>

              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <span className="font-semibold">Essential cookies:</span> Required for the website to
                  function (e.g., security, navigation, cookie consent).
                </li>
                <li>
                  <span className="font-semibold">Performance cookies:</span> Help us understand how
                  visitors use the site (e.g., analytics).
                </li>
                <li>
                  <span className="font-semibold">Functional cookies:</span> Remember your preferences
                  and improve your experience.
                </li>
                <li>
                  <span className="font-semibold">Marketing cookies:</span> Used by third‑party tools to
                  deliver relevant ads or measure campaign performance.
                </li>
              </ul>
            </div>

            {/* 4. Why we use cookies */}
            <div id="why-we-use" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">4. Why we use cookies</h2>
              <p>We use cookies to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Ensure the website works correctly and securely.</li>
                <li>Improve loading speed and performance.</li>
                <li>Understand how visitors interact with our pages.</li>
                <li>Remember your preferences and settings.</li>
                <li>Support marketing, analytics, and service improvements.</li>
              </ul>
            </div>

            {/* 5. Third‑party cookies */}
            <div id="third-party" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">5. Third‑party cookies</h2>
              <p>
                Some cookies are placed by trusted third‑party providers such as analytics tools,
                advertising platforms, or embedded services. These providers may collect information
                about your browsing behaviour across websites.
              </p>
              <p>
                We only work with reputable providers and ensure that any data shared is handled in
                accordance with UK GDPR and PECR.
              </p>
            </div>

            {/* 6. Managing cookies */}
            <div id="managing" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2">
                <Settings className="w-5 h-5 text-[#d4af37]" />
                6. How to manage or disable cookies
              </h2>
              <p>You can manage or disable cookies in several ways:</p>

              <ul className="list-disc pl-5 space-y-1">
                <li>Adjust your browser settings to block or delete cookies.</li>
                <li>Use “private” or “incognito” browsing modes.</li>
                <li>Clear your cookie consent preferences from your browser.</li>
                <li>Reject non‑essential cookies when prompted by our Cookie Banner.</li>
              </ul>

              <p>
                Please note: disabling certain cookies may affect website functionality or your ability
                to use some features.
              </p>
            </div>

            {/* 7. Consent */}
            <div id="consent" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2">
                <Globe className="w-5 h-5 text-[#d4af37]" />
                7. Your consent & withdrawal
              </h2>
              <p>
                When you first visit our website, you are asked to accept or reject non‑essential
                cookies. You can withdraw your consent at any time by clearing your browser cookies or
                adjusting your settings.
              </p>
              <p>
                Essential cookies cannot be disabled because they are required for the website to
                function.
              </p>
            </div>

            {/* 8. Changes */}
            <div id="changes" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#d4af37]" />
                8. Changes to this Cookie Policy
              </h2>
              <p>
                We may update this Cookie Policy from time to time to reflect changes in technology,
                legal requirements, or our internal practices. The most recent version will always be
                available on this page.
              </p>
              <p className="text-xs text-white/50 mt-2">
                Last updated: {new Date().getFullYear()}
              </p>
            </div>

          </section>
        </div>
      </div>
    </main>
  );
}
