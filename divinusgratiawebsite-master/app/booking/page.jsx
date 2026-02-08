"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, Lock, MoveRight, ShieldCheck, Calendar } from "lucide-react";

export default function BookingPage() {
  const SQUARE_BOOKING_URL =
    "https://app.squareup.com/appointments/book/3tdaz85oiymaml/LSF4VV9ZNJ8PJ/start";

  const [agreed, setAgreed] = useState(false);

  const handleBooking = () => {
    if (!agreed) return;
    window.location.href = SQUARE_BOOKING_URL;
  };

  return (
    <main className="h-screen max-h-screen bg-[#fcfcf9] overflow-hidden font-sans selection:bg-teal-100 flex flex-col">
      <div className="h-24 md:h-32 shrink-0" />

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 w-full max-w-7xl mx-auto px-6 pb-8 gap-8">
        <div className="lg:col-span-7 flex flex-col justify-between py-4">
          <div>
            <h4 className="text-[#d4af37] text-[10px] font-black uppercase tracking-[0.4em] mb-4">
              Booking Portal
            </h4>

            <h1 className="text-5xl md:text-5xl font-serif italic text-teal-950 leading-[0.9] mb-8">
              Confirm Your{" "}
              <span className="not-italic font-sans font-black uppercase tracking-tighter">
                Service
              </span>
            </h1>

            <div className="space-y-6 max-w-md">
              <div className="flex gap-4">
                <Calendar className="w-5 h-5 text-[#d4af37] shrink-0" />
                <p className="text-sm text-teal-900/60 leading-relaxed">
                  Premium cleaning delivered with consistency and care.
                </p>
              </div>

              <div className="flex gap-4">
                <ShieldCheck className="w-5 h-5 text-[#d4af37] shrink-0" />
                <p className="text-sm text-teal-900/60 leading-relaxed">
                  Flexible scheduling that fits your routine.
                </p>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-[#fcfcf9] bg-teal-50 flex items-center justify-center">
                  <Sparkles className="w-3 h-3 text-teal-300" />
                </div>
              ))}
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-teal-950/40">
              Reliable & Professional service
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
          <div className="bg-white p-8 rounded-2xl border border-teal-900/5 shadow-sm">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-teal-950 mb-4">
              Booking Confirmation
            </h4>

            <label className="flex gap-3 items-start mb-8 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={e => setAgreed(e.target.checked)}
                className="mt-1 accent-teal-950"
              />

              <span className="text-[11px] text-teal-900/60 leading-relaxed">
                I have read and agree to the{" "}
                <Link
                  href="/terms-and-conditions"
                  className="text-teal-950 font-bold">
                  Terms & Conditions
                </Link>
                ,{" "}
                <Link
                  href="/service-agreement"
                  className="text-teal-950 font-bold">
                  Service Agreement
                </Link>
                ,{" "}
                <Link
                  href="/privacy-policy"
                  className="text-teal-950 font-bold">
                  Privacy Policy
                </Link>
                , and{" "}
                <Link
                  href="/website-use-policy"
                  className="text-teal-950 font-bold">
                  Website Use Policy
                </Link>
                .
              </span>
            </label>

            <button
              onClick={handleBooking}
              disabled={!agreed}
              className={`group flex items-center justify-between w-full p-5 rounded-xl transition-all
                ${
                  agreed ?
                    "bg-teal-950 text-white hover:bg-teal-900 active:scale-[0.98]"
                  : "bg-teal-900/30 text-white/40 cursor-not-allowed"
                }`}>
              <span className="text-xs font-black uppercase tracking-widest">
                Start Booking
              </span>
              <MoveRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>

            <div className="mt-4 flex items-center justify-center gap-2">
              <Lock className="w-3 h-3 text-teal-900/20" />
              <span className="text-[8px] font-black uppercase tracking-widest text-teal-900/20">
                Secure Checkout
              </span>
            </div>
          </div>

          <div className="bg-teal-950 rounded-2xl p-8 text-white relative overflow-hidden flex-1 flex flex-col justify-center">
            <div className="relative z-10">
              <h3 className="text-xl font-serif italic mb-2">
                Newsletter{" "}
                <span className="text-[#d4af37] not-italic font-sans font-black text-sm uppercase"></span>
              </h3>

              <p className="text-teal-100/40 text-[11px] mb-6 leading-relaxed">
                Receive updates and occasional offers.
              </p>

              <form className="flex gap-2" onSubmit={e => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="EMAIL"
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-[10px] text-white focus:outline-none focus:border-[#d4af37]"
                />
                <button className="bg-[#d4af37] text-teal-950 px-4 py-3 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-white transition-colors">
                  Join
                </button>
              </form>
            </div>

            <div className="absolute -right-4 -bottom-4 w-24 h-24 border border-white/5 rounded-full" />
          </div>
        </div>
      </div>
    </main>
  );
}
