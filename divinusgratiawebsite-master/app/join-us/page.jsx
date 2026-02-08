"use client";

import { Briefcase, Star, ShieldCheck, HeartHandshake } from "lucide-react";

export default function JoinUsPage() {
  return (
    <main className="min-h-screen bg-[#00151a] text-white pt-32 pb-24">
      <div className="container mx-auto px-4 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#d4af37] mb-3">
            Careers at Divinus Gratia
          </p>
          <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-white mb-4">
            Join a team that values dignity, excellence & trust.
          </h1>
          <p className="text-sm md:text-base text-white/70 leading-relaxed">
            We’re always looking for reliable, hardworking, and passionate individuals to join our 
            growing cleaning team. If you take pride in your work and want to be part of a company 
            that treats you with respect, we’d love to hear from you.
          </p>
        </div>

        {/* Why Work With Us */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="p-6 rounded-3xl border border-white/10 bg-white/5">
            <Star className="w-8 h-8 text-[#d4af37] mb-4" />
            <h3 className="text-lg font-semibold mb-2">Fair Pay</h3>
            <p className="text-white/60 text-sm">
              Competitive rates, reliable hours, and transparent payment structure.
            </p>
          </div>

          <div className="p-6 rounded-3xl border border-white/10 bg-white/5">
            <ShieldCheck className="w-8 h-8 text-[#d4af37] mb-4" />
            <h3 className="text-lg font-semibold mb-2">Supportive Team</h3>
            <p className="text-white/60 text-sm">
              We provide training, guidance, and a respectful working environment.
            </p>
          </div>

          <div className="p-6 rounded-3xl border border-white/10 bg-white/5">
            <HeartHandshake className="w-8 h-8 text-[#d4af37] mb-4" />
            <h3 className="text-lg font-semibold mb-2">Flexible Hours</h3>
            <p className="text-white/60 text-sm">
              Choose shifts that work for your lifestyle and commitments.
            </p>
          </div>
        </div>

        {/* Job Openings */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-2xl font-serif font-bold mb-6">Current Opportunities</h2>

          <div className="space-y-6">
            <div className="p-6 rounded-3xl border border-white/10 bg-white/5">
              <h3 className="text-lg font-semibold mb-2">Domestic Cleaner</h3>
              <p className="text-white/60 text-sm mb-4">
                Flexible hours · Training provided · Immediate start available
              </p>
              <a
                href="mailto:info@divinusgratia.co.uk"
                className="text-[#d4af37] text-sm font-semibold hover:opacity-80"
              >
                Apply Now →
              </a>
            </div>

            <div className="p-6 rounded-3xl border border-white/10 bg-white/5">
              <h3 className="text-lg font-semibold mb-2">Deep Cleaning Specialist</h3>
              <p className="text-white/60 text-sm mb-4">
                Experience preferred · Premium clients · Competitive pay
              </p>
              <a
                href="mailto:info@divinusgratia.co.uk"
                className="text-[#d4af37] text-sm font-semibold hover:opacity-80"
              >
                Apply Now →
              </a>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <Briefcase className="w-10 h-10 text-[#d4af37] mx-auto mb-4" />
          <h2 className="text-2xl font-serif font-bold mb-3">Ready to join us?</h2>
          <p className="text-white/60 text-sm mb-6">
            Send your CV or a short introduction to:
          </p>
          <a
            href="mailto:info@divinusgratia.co.uk"
            className="text-[#d4af37] font-semibold hover:opacity-80"
          >
            info@divinusgratia.co.uk
          </a>
        </div>
      </div>
    </main>
  );
}
