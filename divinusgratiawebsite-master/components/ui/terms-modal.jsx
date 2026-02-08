"use client";

import { useState, useRef } from "react";
import {
  X,
  ScrollText,
  CheckCircle2,
  AlertCircle,
  Mail,
  ArrowRight,
} from "lucide-react";

const MAILCHIMP_ACTION_URL =
  "https://XXXX.us21.list-manage.com/subscribe/post?u=XXXX&id=XXXX";
const HONEYPOT_NAME = "b_xxxx_xxxx";

export default function TermsModal({ isOpen, onClose, onAccept }) {
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const termsRef = useRef(null);

  if (!isOpen) return null;

  const handleScroll = () => {
    const el = termsRef.current;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 20) {
      setHasScrolled(true);
    }
  };

  const termsData = [
    {
      label: "Services & Scope",
      content:
        "Services are provided as described on our website. Any task not listed is considered an add-on and may incur additional charges.",
    },
    {
      label: "Bookings & Access",
      content:
        "You must provide accurate booking information and ensure access to the property at the scheduled time.",
    },
    {
      label: "Pricing & Payments",
      content:
        "Payments are required at the time of booking unless otherwise agreed. Prices vary based on size and condition.",
    },
    {
      label: "Cancellations",
      content:
        "Cancellations made less than 24 hours before the appointment may incur up to 50% of the service cost.",
    },
    {
      label: "Behaviour & Safety",
      content:
        "We operate a zero-tolerance policy for abusive behavior. Cleaners may leave immediately if unsafe.",
    },
    {
      label: "Liability",
      content:
        "We are insured for accidental damage. Pre-existing wear and tear or undeclared valuables are not covered.",
    },
  ];

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-[#00151a]/90 backdrop-blur-md p-4">
      <div className="bg-white w-full max-w-2xl rounded-[60px] shadow-2xl border border-black overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-10 pt-10 pb-6 flex justify-between items-center border-b border-gray-50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-teal-50 rounded-xl">
              <ScrollText className="w-5 h-5 text-teal-700" />
            </div>
            <h2 className="text-2xl font-black text-black uppercase tracking-tighter">
              Booking{" "}
              <span className="text-teal-600 italic font-serif lowercase">
                Gateway
              </span>
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors group">
            <X className="w-5 h-5 text-gray-400 group-hover:text-black" />
          </button>
        </div>

        {!newsletterDone && (
          <div className="px-10 py-8 bg-teal-50/30 border-b border-teal-100 space-y-6 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="space-y-2">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-teal-700 flex items-center gap-2">
                <Mail className="w-3 h-3" /> Exclusive Access
              </h3>
              <p className="text-sm text-gray-600 font-medium leading-relaxed">
                Join the DivinusGratia circle for seasonal offers, home care
                tips, and service updates.
              </p>
            </div>

            <form
              action={MAILCHIMP_ACTION_URL}
              method="post"
              target="_blank"
              noValidate
              onSubmit={() => setNewsletterDone(true)}
              className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                name="EMAIL"
                required
                placeholder="Email address"
                className="flex-1 px-6 py-4 border border-teal-200 rounded-3xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all placeholder:text-gray-400"
              />

              <div
                style={{ position: "absolute", left: "-5000px" }}
                aria-hidden="true">
                <input
                  type="text"
                  name={HONEYPOT_NAME}
                  tabIndex="-1"
                  defaultValue=""
                />
              </div>

              <button
                type="submit"
                className="px-8 py-4 bg-teal-950 text-white text-[10px] font-black uppercase tracking-widest rounded-3xl hover:bg-teal-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-teal-950/20 active:scale-95">
                Join Now <ArrowRight className="w-3 h-3" />
              </button>
            </form>

            <button
              type="button"
              onClick={() => setNewsletterDone(true)}
              className="text-[10px] text-gray-400 font-bold uppercase tracking-widest hover:text-teal-700 transition-colors inline-block">
              Skip and view terms
            </button>
          </div>
        )}

        <div
          ref={termsRef}
          onScroll={handleScroll}
          className={`flex-1 overflow-y-auto px-10 py-8 space-y-6 text-gray-600 leading-relaxed transition-all duration-700 ${
            !newsletterDone
              ? "opacity-10 blur-md pointer-events-none scale-[0.98]"
              : "opacity-100 scale-100"
          }`}>
          {!hasScrolled && (
            <div className="p-4 bg-teal-50/50 rounded-3xl border border-teal-100 flex gap-3 items-start animate-pulse">
              <AlertCircle className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
              <p className="text-xs font-medium text-teal-900">
                Please scroll to the bottom to acknowledge the agreement.
              </p>
            </div>
          )}

          <div className="grid gap-6">
            {termsData.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-teal-700">
                  {item.label}
                </h4>
                <p className="text-sm text-gray-500">{item.content}</p>
              </div>
            ))}
          </div>

          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest pt-6 border-t border-gray-50">
            Last Updated: Jan 2026 • Governing Law: England & Wales
          </p>
        </div>

        <div className="px-10 py-8 bg-gray-50/50 border-t border-gray-100 space-y-6">
          <div
            className={`space-y-3 transition-all duration-500 ${
              !hasScrolled || !newsletterDone
                ? "opacity-30 grayscale pointer-events-none"
                : "opacity-100"
            }`}>
            <label className="flex items-start gap-4 cursor-pointer group">
              <div className="relative flex items-center mt-1">
                <input
                  type="checkbox"
                  checked={agreed}
                  disabled={!hasScrolled}
                  onChange={e => setAgreed(e.target.checked)}
                  className="peer hidden"
                />
                <div className="w-6 h-6 border-2 border-gray-300 rounded-lg peer-checked:border-teal-600 peer-checked:bg-teal-600 transition-all flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-white scale-0 peer-checked:scale-100 transition-transform" />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <span
                  className={`text-sm font-bold leading-tight ${
                    agreed ? "text-black" : "text-gray-500"
                  }`}>
                  I confirm that I have read and agree to the Service Agreement
                  and Terms & Conditions.
                </span>
                <p className="text-[11px] text-gray-400 leading-relaxed italic">
                  By continuing, you acknowledge the service scope, pricing
                  rules, and cancellation policies.
                </p>
              </div>
            </label>
          </div>

          <div className="flex gap-4">
            <button
              onClick={onClose}
              className="flex-1 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors">
              Go Back
            </button>

            <button
              disabled={!agreed}
              onClick={onAccept}
              className={`flex-2 py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2 ${
                agreed
                  ? "bg-teal-950 text-white shadow-teal-950/20 hover:bg-teal-800"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
              }`}>
              Continue to Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
