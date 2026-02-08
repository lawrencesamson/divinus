"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Sparkles,
  Target,
  Eye,
  Heart,
  CheckCircle2,
  ArrowRight,
  TrendingDown,
  Clock,
  Settings,
} from "lucide-react";

const values = [
  {
    title: "Professionalism",
    description:
      "We operate with structure, clarity, and respect — ensuring every clean meets the highest standard.",
    icon: <ShieldCheck className="w-6 h-6" />,
  },
  {
    title: "Quality",
    description:
      "Precision is our signature. We don’t just clean — we restore comfort, clarity, and peace of mind.",
    icon: <Sparkles className="w-6 h-6" />,
  },
  {
    title: "Trust",
    description:
      "Transparent communication and dependable service form the foundation of our long‑term client relationships.",
    icon: <Heart className="w-6 h-6" />,
  },
  {
    title: "Unbeatable Price",
    description:
      "Premium service should be accessible. We commit to beating any genuine quote you receive.",
    icon: <TrendingDown className="w-6 h-6" />,
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#fcfcf9]">
      {/* HERO */}
      <section className="relative h-[60vh] min-h-125 flex items-center justify-center overflow-hidden mb-20">
        <Image
          src="/team.png"
          alt="Divinus Gratia Team"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-teal-950/80" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <h2 className="text-5xl md:text-6xl text-white font-serif italic mb-6">
            Clean homes, calm hearts, <br />
            <span className="not-italic font-sans text-teal-400 font-black">
              happy faces.
            </span>
          </h2>
          <p className="text-teal-50/80 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Divinus Gratia Mega Biz Ltd delivers a higher standard of cleaning —
            built on reliability, transparency, and exceptional attention to
            detail.
          </p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="py-24 bg-white rounded-t-[5rem]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* LEFT */}
            <div className="space-y-8">
              <div>
                <h2 className="text-[#d4af37] text-[10px] font-black uppercase tracking-[0.4em] mb-4">
                  Our Beginnings
                </h2>
                <h3 className="text-4xl md:text-5xl font-serif italic text-teal-950 leading-tight">
                  Premium Care, <br />
                  <span className="not-italic font-sans font-black uppercase text-teal-900 tracking-tighter">
                    Tailored to You.
                  </span>
                </h3>
              </div>

              <div className="space-y-6 text-gray-600 leading-relaxed text-base md:text-lg font-medium">
                <p>
                  <span className="text-teal-900 font-bold">
                    Divinus Gratia Mega Biz Ltd
                  </span>{" "}
                  was founded with a clear purpose: to deliver a higher standard
                  of cleaning — one built on trust, precision, and genuine care.
                </p>

                <p>
                  We understand the demands of modern life — long work hours,
                  busy families, and the need for a clean, healthy environment.
                  That’s why we created a service that is flexible, reliable,
                  and tailored to your lifestyle.
                </p>

                <p>
                  Every space we enter is treated with respect, professionalism,
                  and attention to detail. We don’t just clean; we restore
                  comfort and peace.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
                  {[
                    "Professional, System‑Driven Processes",
                    "Transparent, Honest Communication",
                    "Precision‑Focused Cleaning Standards",
                  ].map(check => (
                    <div key={check} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-teal-500 shrink-0" />
                      <span className="text-sm font-bold text-teal-900 uppercase tracking-tight">
                        {check}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT — IMAGE + QUOTE */}
            <div className="relative h-150 rounded-[4rem] overflow-hidden shadow-2xl group">
              <Image
                src="/team.png"
                alt="Founder of Divinus Gratia"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-teal-950/60 to-transparent" />
              <div className="absolute bottom-12 left-12 right-12 text-white">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-teal-400 mb-2">
                  The Mission
                </p>
                <p className="text-xl font-serif italic leading-relaxed">
                  "We don't just clean; we restore the peace"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-24 bg-[#fcfcf9]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-white p-16 rounded-[4rem] shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500">
              <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 mb-8">
                <Target className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-black text-teal-950 uppercase tracking-tighter mb-4">
                Our Mission
              </h4>
              <p className="text-gray-500 leading-relaxed font-medium">
                To provide exceptional cleaning services that create healthier,
                happier living spaces — delivered with integrity, consistency,
                and a commitment to excellence in every detail.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-teal-950 p-16 rounded-[4rem] shadow-xl text-white relative overflow-hidden group">
              <div className="relative z-10">
                <div className="w-16 h-16 bg-teal-800 rounded-2xl flex items-center justify-center text-teal-400 mb-8">
                  <Eye className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-black uppercase tracking-tighter mb-4">
                  Our Vision
                </h4>
                <p className="text-teal-100/70 leading-relaxed font-light">
                  To become one of London’s most trusted and respected cleaning
                  brands — known for premium service, transparent operations,
                  and a dedication to excellence in every detail.
                </p>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-teal-400/5 blur-3xl -mr-32 -mt-32" />
            </div>
          </div>
        </div>
      </section>

      {/* VALUES GRID */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
          <h3 className="text-4xl md:text-5xl font-serif italic text-teal-950 mb-16">
            Values that{" "}
            <span className="not-italic font-sans font-black uppercase text-teal-900 tracking-tighter">
              Define Us
            </span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {values.map((val, idx) => (
              <div
                key={idx}
                className="group p-10 rounded-[3rem] bg-[#fcfcf9] border border-transparent hover:border-teal-100 hover:bg-white hover:shadow-2xl transition-all duration-500">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-teal-600 mb-8 shadow-sm group-hover:bg-teal-600 group-hover:text-white transition-all">
                  {val.icon}
                </div>
                <h5 className="text-sm font-black text-teal-950 uppercase tracking-tight mb-3">
                  {val.title}
                </h5>
                <p className="text-gray-500 text-xs leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT MAKES US DIFFERENT */}
      <section className="py-24 bg-teal-50/30">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="bg-white rounded-[4rem] p-12 lg:p-20 shadow-sm border border-teal-100/50 overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
              {/* LEFT */}
              <div className="lg:col-span-4">
                <h3 className="text-3xl font-serif italic text-teal-950 mb-6">
                  What makes us <br />
                  <span className="not-italic font-sans font-black uppercase text-teal-900">
                    Different
                  </span>
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Divinus Gratia Mega Biz Ltd is built on integrity,
                  consistency, and a commitment to long‑term client
                  relationships.
                </p>
              </div>

              {/* RIGHT */}
              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 shrink-0">
                      <Settings className="w-5 h-5" />
                    </div>
                    <div>
                      <h6 className="font-black text-teal-900 uppercase text-xs tracking-widest mb-1">
                        System‑Driven
                      </h6>
                      <p className="text-gray-500 text-xs leading-relaxed">
                        Modern booking tools, automated reminders, and
                        structured processes for a seamless experience.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h6 className="font-black text-teal-900 uppercase text-xs tracking-widest mb-1">
                        Reliability You Can Count On
                      </h6>
                      <p className="text-gray-500 text-xs leading-relaxed">
                        We show up on time, deliver what we promise, and
                        maintain the highest standards of professionalism.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h6 className="font-black text-teal-900 uppercase text-xs tracking-widest mb-1">
                        Best Rates
                      </h6>
                      <p className="text-gray-500 text-xs leading-relaxed">
                        Transparent pricing with a commitment to beat any
                        genuine quote.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 shrink-0">
                      <Heart className="w-5 h-5" />
                    </div>
                    <div>
                      <h6 className="font-black text-teal-900 uppercase text-xs tracking-widest mb-1">
                        Tailored Care
                      </h6>
                      <p className="text-gray-500 text-xs leading-relaxed">
                        Every clean is designed around your schedule, lifestyle,
                        and unique needs.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 right-0 p-12 opacity-[0.03] scale-150 rotate-12">
              <Image
                src="/sparkle.svg"
                alt=""
                width={200}
                height={200}
                className="invert"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 lg:px-8">
        <div className="max-w-7xl mx-auto bg-teal-900 rounded-[4rem] p-12 lg:p-24 relative overflow-hidden text-center text-white shadow-2xl">
          <div className="relative z-10 max-w-3xl mx-auto space-y-10">
            <h2 className="text-4xl md:text-5xl font-serif italic leading-none">
              Experience the <br />
              <span className="text-teal-400 not-italic font-sans font-black uppercase tracking-tighter">
                Divinus Difference
              </span>
            </h2>
            <p className="text-teal-100/60 text-lg md:text-xl font-light">
              Ready for a fresh start? Let us restore the peace and clarity your
              environment deserves with our premium cleaning standards.
            </p>
            <div className="flex flex-wrap justify-center gap-6 pt-4">
              <Link
                href="/booking"
                className="px-12 py-6 bg-white text-teal-950 font-black rounded-2xl hover:bg-teal-50 transition-all uppercase tracking-widest text-[10px] shadow-2xl flex items-center gap-3 active:scale-95">
                Book Your Service <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-400/10 rounded-full blur-[100px] -mr-48 -mt-48" />
        </div>
      </section>
    </main>
  );
}
