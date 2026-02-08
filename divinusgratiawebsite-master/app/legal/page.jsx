"use client";

import Link from "next/link";
import { Shield, FileText, Scroll, BookOpen, Scale, Lock, Globe, RotateCcw } from "lucide-react";

const policies = [
  {
    name: "Privacy Policy",
    href: "/privacy-policy",
    icon: Lock,
    description: "How we collect, use, and protect your personal data.",
  },
  {
    name: "Terms & Conditions",
    href: "/terms-and-conditions",
    icon: Scale,
    description: "The rules and conditions for using our services.",
  },
  {
    name: "Service Agreement",
    href: "/service-agreement",
    icon: Scroll,
    description: "The agreement that governs all cleaning services we provide.",
  },
  {
    name: "Cancellation Policy",
    href: "/cancellation-policy",
    icon: RotateCcw,
    description: "How cancellations work and what notice periods apply.",
  },
  {
    name: "Complaints Policy",
    href: "/complaints-policy",
    icon: Shield,
    description: "How we handle concerns, feedback, and formal complaints.",
  },
  {
    name: "Cookie Policy",
    href: "/cookie-policy",
    icon: Globe,
    description: "How cookies and tracking technologies are used on our website.",
  },
  {
    name: "Website Use Policy",
    href: "/website-use-policy",
    icon: BookOpen,
    description: "The rules for accessing and using our website.",
  },
  {
    name: "Refund Policy",
    href: "/refund-policy",
    icon: FileText,
    description: "When refunds may be issued and how they are processed.",
  },
];

export default function LegalHubPage() {
  return (
    <main className="min-h-screen bg-[#00151a] text-white pt-32 pb-24">
      <div className="container mx-auto px-4 lg:px-8">

        {/* Breadcrumb */}
        <div className="mb-6 text-xs uppercase tracking-[0.25em] text-white/40 font-bold flex items-center gap-2">
          <Link href="/" className="hover:text-[#d4af37] transition-colors">
            Home
          </Link>
          <span className="text-white/30">/</span>
          <span className="text-white/60">Legal</span>
        </div>

        {/* Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#d4af37] mb-3">
            Legal Hub
          </p>
          <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-white mb-4">
            All legal documents in one place.
          </h1>
          <p className="text-sm md:text-base text-white/70 leading-relaxed">
            This Legal Hub provides quick access to all policies, agreements, and compliance documents 
            that govern the use of our website and services. Each document is written clearly, 
            transparently, and with your rights and protection in mind.
          </p>
        </div>

        {/* Policies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {policies.map((policy) => (
            <Link
              key={policy.name}
              href={policy.href}
              className="group block p-6 rounded-3xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-teal-900/20 border border-teal-900/40 flex items-center justify-center group-hover:bg-teal-900/30 transition-all">
                  <policy.icon className="w-6 h-6 text-[#d4af37]" />
                </div>
                <h3 className="text-lg font-semibold text-white group-hover:text-[#d4af37] transition-colors">
                  {policy.name}
                </h3>
              </div>
              <p className="text-sm text-white/60 leading-relaxed">
                {policy.description}
              </p>
            </Link>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-16 text-center text-white/40 text-xs tracking-[0.25em] uppercase font-bold">
          Divinus Gratia Mega Biz Ltd — Built on Precision, Trust, and Professionalism
        </div>
      </div>
    </main>
  );
}
