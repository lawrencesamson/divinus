"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  Send,
  Globe,
  Clock,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [serviceType, setServiceType] = useState("General Support");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, serviceType, message }),
      });

      if (res.ok) {
        setStatus("Message sent successfully.");
        setName("");
        setEmail("");
        setServiceType("General Support");
        setMessage("");
      } else {
        setStatus("Something went wrong. Try again.");
      }
    } catch (err) {
      console.error(err);
      setStatus("Server error. Please try again later.");
    }
  }

  return (
    <main className="h-screen max-h-screen bg-[#fcfcf9] overflow-hidden font-sans selection:bg-teal-100 flex flex-col">
      <div className="h-24 md:h-32 shrink-0" />

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 w-full max-w-7xl mx-auto px-6 pb-6 gap-8 overflow-hidden">
        <div className="lg:col-span-5 flex flex-col justify-between py-4">
          <div className="space-y-8">
            <div>
              <h4 className="text-[#d4af37] text-[10px] font-black uppercase tracking-[0.4em] mb-4">
                Global Enquiries
              </h4>
              <h1 className="text-5xl md:text-4xl font-serif italic text-teal-950 leading-[0.9] tracking-tight">
                Refined{" "}
                <span className="not-italic font-sans font-black uppercase tracking-tighter">
                  Support
                </span>
              </h1>
            </div>

            <div className="space-y-6">
              <a
                href="mailto:info@divinusgratia.co.uk"
                className="group flex items-center justify-between p-6 bg-white border border-teal-900/5 rounded-2xl hover:border-[#d4af37] transition-all shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center">
                    <Mail className="w-4 h-4 text-teal-800" />
                  </div>
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-widest text-teal-900/40">
                      Email
                    </p>
                    <p className="text-sm font-bold text-teal-950">
                      info@divinusgratia.co.uk
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-teal-900/20 group-hover:text-[#d4af37] transition-colors" />
              </a>

              <div className="flex items-center gap-6 px-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-3 h-3 text-[#d4af37]" />
                  <span className="text-[10px] font-bold text-teal-950/60 uppercase tracking-widest">
                    08:00 — 18:00
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-3 h-3 text-[#d4af37]" />
                  <span className="text-[10px] font-bold text-teal-950/60 uppercase tracking-widest">
                    London Based
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* <div className="bg-teal-950 p-6 rounded-3xl text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#d4af37]" />
              <p className="text-[9px] font-black uppercase tracking-[0.2em] leading-tight">
                Fully Insured & <br /> Signature Vetted
              </p>
            </div>
            <Link
              href="/faq"
              className="text-[9px] font-black uppercase tracking-widest py-2 px-4 border border-white/20 rounded-full hover:bg-white hover:text-teal-950 transition-all">
              Help Center
            </Link>
          </div> */}
        </div>

        {/* RIGHT SIDE — FORM */}
        <div className="lg:col-span-7 bg-white rounded-[2.5rem] border border-teal-900/5 shadow-sm flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-8 md:p-12 custom-scrollbar">
            <div className="mb-10">
              <h3 className="text-2xl font-serif italic text-teal-950">
                Weekly bulletin
              </h3>
              <p className="text-[10px] text-teal-900/40 font-bold uppercase tracking-widest mt-2">
                Typical Response: 120 Minutes
              </p>
            </div>

            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-widest text-teal-950/30 ml-1">
                    Identity
                  </label>
                  <input
                    type="text"
                    placeholder="FULL NAME"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full bg-transparent border-b border-teal-900/10 py-3 text-xs focus:outline-none focus:border-[#d4af37] transition-all placeholder:text-teal-900/20"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-widest text-teal-950/30 ml-1">
                    Contact
                  </label>
                  <input
                    type="email"
                    placeholder="EMAIL ADDRESS"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full bg-transparent border-b border-teal-900/10 py-3 text-xs focus:outline-none focus:border-[#d4af37] transition-all placeholder:text-teal-900/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-teal-950/30 ml-1">
                  Service Type
                </label>
                <select
                  value={serviceType}
                  onChange={e => setServiceType(e.target.value)}
                  className="w-full bg-transparent border-b border-teal-900/10 py-3 text-xs focus:outline-none focus:border-[#d4af37] appearance-none uppercase font-bold tracking-widest text-teal-900/60">
                  <option>General Support</option>
                  <option>Corporate Partnership</option>
                  <option>Employment</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-teal-950/30 ml-1">
                  Details
                </label>
                <textarea
                  rows={3}
                  placeholder="HOW MAY WE ASSIST YOU?"
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  className="w-full bg-transparent border-b border-teal-900/10 py-3 text-xs focus:outline-none focus:border-[#d4af37] resize-none placeholder:text-teal-900/20"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-teal-950 text-white py-5 rounded-xl flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] hover:bg-[#d4af37] hover:text-teal-950 transition-all active:scale-[0.98]">
                Send Message <Send className="w-3 h-3" />
              </button>

              {status && (
                <p className="text-[10px] mt-2 text-teal-900/60 text-center">
                  {status}
                </p>
              )}
            </form>
          </div>

          <div className="bg-teal-50/50 p-6 border-t border-teal-900/5 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[9px] font-bold text-teal-900/40 uppercase tracking-widest">
              Join our Work updates
            </p>
            <div className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                placeholder="EMAIL"
                className="bg-white border border-teal-900/5 px-4 py-2 text-[10px] rounded-lg focus:outline-none focus:border-[#d4af37] w-full md:w-40"
              />
              <button className="bg-teal-900/10 text-teal-900 px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-teal-900 hover:text-white transition-all">
                Join
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
