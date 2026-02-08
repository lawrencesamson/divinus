"use client";

import Link from "next/link";
import { AlertCircle, CheckCircle2, Shield, Clock, Mail, Phone } from "lucide-react";

const sections = [
  { id: "introduction", label: "1. Introduction" },
  { id: "scope", label: "2. Scope of this policy" },
  { id: "what-is-complaint", label: "3. What counts as a complaint" },
  { id: "how-to-complain", label: "4. How to make a complaint" },
  { id: "information-needed", label: "5. Information we need from you" },
  { id: "our-process", label: "6. How we handle complaints" },
  { id: "timeframes", label: "7. Response times & updates" },
  { id: "outcomes", label: "8. Possible outcomes" },
  { id: "unreasonable-behaviour", label: "9. Unreasonable or abusive behaviour" },
  { id: "escalation", label: "10. Escalation & external review" },
  { id: "data-protection", label: "11. Privacy & data protection" },
  { id: "changes", label: "12. Changes to this policy" },
];

export default function ComplaintsPolicyPage() {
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
          <span className="text-white/60">Complaints Policy</span>
        </div>

        {/* Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#d4af37] mb-3">
            Complaints Policy
          </p>
          <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-white mb-4">
            How we handle concerns, feedback, and complaints.
          </h1>
          <p className="text-sm md:text-base text-white/70 leading-relaxed">
            At Divinus Gratia Mega Biz Ltd, we take every concern seriously. This Complaints Policy
            explains how you can raise an issue with us, how we will respond, and what you can expect
            at each stage. Our goal is always to resolve matters fairly, promptly, and with respect
            for everyone involved.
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
                    Our commitment
                  </p>
                </div>
                <p className="text-xs text-white/70 leading-relaxed">
                  We aim to resolve most complaints at the first point of contact. Where that is not
                  possible, we follow a clear, fair, and transparent process.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 space-y-3">
                <p className="text-[11px] font-black uppercase tracking-[0.25em] text-white/60">
                  Contact for complaints
                </p>
                <div className="space-y-2 text-xs text-white/70">
                  <p>
                    <span className="font-semibold">Email:</span>{" "}
                    <a
                      href="mailto:info@divinusgratia.co.uk"
                      className="text-[#d4af37] hover:opacity-80"
                    >
                      info@divinusgratia.co.uk
                    </a>
                  </p>
                  <p>
                    <span className="font-semibold">Subject line:</span> Complaint – [Your Name] – [Service Date]
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Content */}
          <section className="lg:col-span-8 xl:col-span-9 space-y-10 text-sm md:text-[15px] leading-relaxed text-white/80">
            {/* 1. Introduction */}
            <div id="introduction" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-[#d4af37]" />
                1. Introduction
              </h2>
              <p>
                This Complaints Policy sets out how Divinus Gratia Mega Biz Ltd (“we”, “us”, “our”)
                receives, records, investigates, and responds to complaints. We welcome feedback and
                view complaints as an opportunity to review and improve our services.
              </p>
              <p>
                We will always treat you with respect, listen carefully to your concerns, and aim to
                resolve matters in a way that is fair, proportionate, and consistent with our Terms &
                Conditions, Service Agreement, and other policies.
              </p>
            </div>

            {/* 2. Scope */}
            <div id="scope" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">2. Scope of this policy</h2>
              <p>This policy applies to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>All cleaning services provided by Divinus Gratia Mega Biz Ltd.</li>
                <li>Concerns about service quality, conduct, communication, or administration.</li>
                <li>Complaints raised by clients, prospective clients, or authorised representatives.</li>
              </ul>
              <p>
                This policy does not cover emergencies, safeguarding concerns, or criminal matters, which
                should be reported to the appropriate authorities. It also does not replace your legal
                rights under consumer law.
              </p>
            </div>

            {/* 3. What is a complaint */}
            <div id="what-is-complaint" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">3. What counts as a complaint</h2>
              <p>
                A complaint is any expression of dissatisfaction about our services, staff, or processes
                where a response or resolution is explicitly or implicitly expected.
              </p>
              <p>Examples include (but are not limited to):</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Concerns about the quality or completeness of a clean.</li>
                <li>Delays, missed appointments, or poor communication.</li>
                <li>Perceived unprofessional or inappropriate behaviour.</li>
                <li>Disputes about charges, refunds, or cancellations.</li>
              </ul>
            </div>

            {/* 4. How to complain */}
            <div id="how-to-complain" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">4. How to make a complaint</h2>
              <p>You can raise a complaint using any of the following methods:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <span className="font-semibold">By email:</span>{" "}
                  <a
                    href="mailto:info@divinusgratia.co.uk"
                    className="text-[#d4af37] hover:opacity-80"
                  >
                    info@divinusgratia.co.uk
                  </a>
                </li>
                <li>
                  <span className="font-semibold">Via our website:</span> using the{" "}
                  <Link href="/contact" className="text-[#d4af37] hover:opacity-80">
                    Contact form
                  </Link>{" "}
                  and selecting a relevant subject.
                </li>
                <li>
                  <span className="font-semibold">In writing:</span> where applicable, using any
                  correspondence address we have provided to you in writing.
                </li>
              </ul>
              <p>
                For quality and record‑keeping reasons, we prefer complaints to be made in writing
                (email or contact form), so we can clearly understand the details and respond thoroughly.
              </p>
            </div>

            {/* 5. Information needed */}
            <div id="information-needed" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">5. Information we ask you to provide</h2>
              <p>To help us investigate your complaint efficiently, please include where possible:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Your full name and contact details.</li>
                <li>The property address where the service took place.</li>
                <li>The date and approximate time of the service.</li>
                <li>A clear description of what went wrong or what you are unhappy with.</li>
                <li>Any supporting photos, videos, or documents (if relevant).</li>
                <li>What outcome you would consider fair or reasonable.</li>
              </ul>
            </div>

            {/* 6. Our process */}
            <div id="our-process" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">6. How we handle complaints</h2>
              <p>Once we receive your complaint, we will generally follow these steps:</p>
              <ol className="list-decimal pl-5 space-y-1">
                <li>
                  <span className="font-semibold">Acknowledgement:</span> We acknowledge your complaint
                  and confirm we are reviewing it.
                </li>
                <li>
                  <span className="font-semibold">Review:</span> We review your account, booking details,
                  and any evidence provided.
                </li>
                <li>
                  <span className="font-semibold">Clarification:</span> If needed, we may contact you to
                  ask further questions or request additional information.
                </li>
                <li>
                  <span className="font-semibold">Assessment:</span> We assess the complaint against our
                  policies, service records, and any staff reports.
                </li>
                <li>
                  <span className="font-semibold">Outcome:</span> We propose a resolution and explain our
                  reasoning clearly.
                </li>
              </ol>
              <p>
                In some cases, we may arrange a follow‑up visit, partial re‑clean, goodwill gesture, or
                other remedy where appropriate and in line with our Terms & Conditions and Service
                Agreement.
              </p>
            </div>

            {/* 7. Timeframes */}
            <div id="timeframes" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#d4af37]" />
                7. Response times & updates
              </h2>
              <p>We aim to handle complaints within the following indicative timeframes:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <span className="font-semibold">Acknowledgement:</span> within{" "}
                  <span className="font-semibold">2 working days</span> of receiving your complaint.
                </li>
                <li>
                  <span className="font-semibold">Initial review:</span> within{" "}
                  <span className="font-semibold">5–7 working days</span>, depending on complexity.
                </li>
                <li>
                  <span className="font-semibold">Full response:</span> usually within{" "}
                  <span className="font-semibold">14 working days</span>.
                </li>
              </ul>
              <p>
                If your complaint is complex or requires further investigation, we will let you know and
                provide an updated timeframe. We may also provide interim updates where appropriate.
              </p>
            </div>

            {/* 8. Outcomes */}
            <div id="outcomes" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#d4af37]" />
                8. Possible outcomes
              </h2>
              <p>Depending on the nature of your complaint, possible outcomes may include:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>An explanation or clarification of what happened and why.</li>
                <li>A sincere apology where we have fallen short of our standards.</li>
                <li>A partial or full re‑clean, where appropriate and feasible.</li>
                <li>A partial refund, credit, or goodwill gesture, where justified.</li>
                <li>No further action, where we reasonably conclude the service was delivered as agreed.</li>
              </ul>
              <p>
                Any remedy offered will be proportionate, fair, and consistent with our Terms &
                Conditions, Service Agreement, and Cancellation Policy.
              </p>
            </div>

            {/* 9. Unreasonable behaviour */}
            <div id="unreasonable-behaviour" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">9. Unreasonable or abusive behaviour</h2>
              <p>
                We are committed to treating all clients with respect and courtesy, and we expect the
                same in return. We understand that complaints may be made in moments of frustration, but
                we will not tolerate:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Threatening, abusive, or discriminatory language or behaviour.</li>
                <li>Harassment of staff via phone, email, messaging, or in person.</li>
                <li>Repeated complaints that have already been fully addressed.</li>
              </ul>
              <p>
                Where behaviour is unreasonable or abusive, we may limit or restrict communication
                channels, refuse further service, or, in serious cases, report matters to the appropriate
                authorities.
              </p>
            </div>

            {/* 10. Escalation */}
            <div id="escalation" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">10. Escalation & external review</h2>
              <p>
                If you are unhappy with the outcome of your complaint after we have provided a final
                response, you may:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Request clarification of how we reached our decision.</li>
                <li>
                  Provide any new information or evidence you believe we have not considered, and ask us
                  to review it.
                </li>
                <li>
                  Seek independent advice regarding your consumer rights or any further steps available
                  to you.
                </li>
              </ul>
              <p>
                We will always engage with escalation requests in good faith and in line with our legal
                obligations.
              </p>
            </div>

            {/* 11. Data protection */}
            <div id="data-protection" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">11. Privacy & data protection</h2>
              <p>
                Any personal data you provide as part of a complaint will be handled in accordance with
                our{" "}
                <Link href="/privacy-policy" className="text-[#d4af37] hover:opacity-80">
                  Privacy Policy
                </Link>
                . We will only share information internally on a need‑to‑know basis and will retain
                complaint records for as long as reasonably necessary for audit, legal, and service
                improvement purposes.
              </p>
            </div>

            {/* 12. Changes */}
            <div id="changes" className="scroll-mt-32 space-y-3">
              <h2 className="text-lg md:text-xl font-semibold">12. Changes to this Complaints Policy</h2>
              <p>
                We may update this Complaints Policy from time to time to reflect changes in our
                processes, legal requirements, or best practice. The most recent version will always be
                available on our website and will apply from the date it is published.
              </p>
              <p className="text-xs text-white/50 mt-2">
                Last updated: {new Date().getFullYear()}
              </p>
            </div>

            {/* Contact footer */}
            <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#d4af37]" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-white/60 font-bold">
                    Still concerned?
                  </p>
                  <p className="text-xs text-white/70">
                    If you feel something has not been addressed, please contact us so we can review it.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:info@divinusgratia.co.uk"
                  className="px-4 py-2 rounded-full border border-[#d4af37]/60 text-[11px] font-black uppercase tracking-[0.2em] text-[#d4af37] hover:bg-[#d4af37] hover:text-teal-900 transition-colors"
                >
                  Email our team
                </a>
                <a
                  href="https://wa.me/447877048585"
                  target="_blank"
                  className="px-4 py-2 rounded-full border border-white/20 text-[11px] font-black uppercase tracking-[0.2em] text-white/80 hover:bg-white/10 transition-colors flex items-center gap-2"
                >
                  <Phone className="w-3 h-3" />
                  WhatsApp Support
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
