"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowLeft,
  Calendar,
  ShieldCheck,
  Sparkles,
  Briefcase,
  Ruler,
  Clock,
  Zap,
} from "lucide-react";

import { ALL_SERVICES } from "@/constants/service";

const IconMap = {
  ShieldCheck: <ShieldCheck className="w-5 h-5" />,
  Sparkles: <Sparkles className="w-5 h-5" />,
  Calendar: <Calendar className="w-5 h-5" />,
  Briefcase: <Briefcase className="w-5 h-5" />,
  Ruler: <Ruler className="w-5 h-5" />,
  Zap: <Zap className="w-5 h-5" />,
  Clock: <Clock className="w-5 h-5" />,
};

export default function ServiceDetailPage(props) {
  const params = React.use(props.params);
  const slug = params.slug;


  const data = ALL_SERVICES.find(s => s.id === slug) || ALL_SERVICES[0];

  return (
    <main className="min-h-screen bg-white">
      {/* HERO */}
      <section className="relative h-[65vh] min-h-125 w-full overflow-hidden">
        <Image
          src={data.image}
          alt={data.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-6">
            <Link
              href="/services"
              className="inline-flex items-center text-white/70 font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs group hover:text-white transition-colors mb-4">
              <ArrowLeft className="mr-2 w-4 h-4 transition-transform group-hover:-translate-x-2" />
              Back to Services
            </Link>

            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-none drop-shadow-2xl uppercase">
              {data.title}
            </h1>

            <div className="h-1.5 w-24 bg-teal-500 mx-auto rounded-full" />

            <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto font-medium tracking-wide pt-2">
              {data.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* BRAND LINE */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-teal-700 text-sm font-black uppercase tracking-[0.3em]">
            Clean homes, calm hearts, happy faces.
          </h2>

          <p className="text-2xl md:text-3xl text-gray-800 leading-relaxed font-serif italic">
            {data.longDescription || data.description}
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* LEFT COLUMN */}
            <div className="lg:col-span-7 space-y-16">
              {/* WHAT'S INCLUDED */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-teal-900 flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-teal-600" />
                  What’s Included
                </h3>

                <ul className="space-y-4">
                  {data.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-4 text-gray-700 font-semibold group">
                      <CheckCircle2 className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
                      <span className="text-sm md:text-base">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* WHAT'S NOT INCLUDED */}
              {data.notIncluded && (
                <div className="space-y-6 pt-10 border-t border-gray-100">
                  <h3 className="text-2xl font-bold text-teal-900 flex items-center gap-2">
                    <ShieldCheck className="w-6 h-6 text-teal-600" />
                    What’s Not Included
                  </h3>

                  <ul className="space-y-3">
                    {data.notIncluded.map((item, idx) => (
                      <li
                        key={idx}
                        className="text-gray-600 text-sm md:text-base flex items-start gap-3">
                        <span className="text-teal-500 font-bold">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN — STATS + CTA */}
            <div className="lg:col-span-5">
              <div className="bg-[#fcfcf9] rounded-[2.5rem] p-8 md:p-12 border border-teal-50 shadow-sm sticky top-32">
                {/* STATS */}
                <div className="grid grid-cols-1 gap-8 mb-10">
                  {data.stats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                      <div className="flex items-center gap-3">
                        <div className="text-teal-700">
                          {typeof stat.icon === "string"
                            ? IconMap[stat.icon]
                            : stat.icon}
                        </div>
                        <span className="text-gray-700 font-semibold">
                          {stat.label}
                        </span>
                      </div>
                      {stat.value === "Quote Required" ? (
  <a
    href="mailto:info@divinusgratia.co.uk?subject=Quote%20Request%20-%20Heavy%20Dust%20Cleaning"
    className="px-4 py-2 bg-teal-600 text-white text-xs font-bold rounded-lg hover:bg-teal-700 transition-all"
  >
    Request Quote
  </a>
) : (
  <span className="text-teal-900 font-black text-lg">
    {stat.value}
  </span>
)}

                    </div>
                  ))}
                </div>

                {/* CTA */}
                <Link
                  href={`/booking?service=${data.id}`}
                  className="mt-10 w-full bg-teal-700 text-white text-center py-5 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-teal-800 transition-all block shadow-lg shadow-teal-900/10">
                  Book This Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NOTICE BOX */}
      <section className="py-16 bg-gray-50 border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h3 className="text-xl font-bold text-teal-900">
            Important Information
          </h3>
          <p className="text-gray-600 leading-relaxed text-sm md:text-base">
            All services follow a strict checklist to ensure consistency and
            quality. Properties must be accessible, safe, and free of occupants
            during the appointment. Additional charges may apply for heavily
            soiled areas or conditions outside standard scope.
          </p>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 px-4 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto bg-teal-950 rounded-[3rem] p-12 lg:p-20 relative overflow-hidden text-center text-white">
          <div className="relative z-10 max-w-2xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Ready for a{" "}
              <span className="text-teal-400 italic font-serif">spotless</span>{" "}
              space?
            </h2>
            <p className="text-teal-100/70 text-lg">
              Experience the premium standard that hundreds of UK clients trust
              every week.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Link
                href="/booking"
                className="px-10 py-5 bg-white text-teal-950 font-black rounded-2xl hover:bg-teal-50 transition-colors uppercase tracking-widest text-xs shadow-xl">
                Book Now
              </Link>
              <Link
                href="/contact"
                className="px-10 py-5 border border-white/20 text-white font-black rounded-2xl hover:bg-white/10 transition-colors uppercase tracking-widest text-xs">
                Get a Quote
              </Link>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-125 h-125 bg-teal-800/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        </div>
      </section>
    </main>
  );
}
