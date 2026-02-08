import React from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="pb-0 px-4 h-screen flex items-center relative overflow-hidden">
      <Image
        src="/hro.png"
        alt="Professional Cleaning Services"
        fill
        className="object-cover z-0"
        priority
      />
      <div className="absolute inset-0 bg-black/70 z-10 h-full w-full" />
      <div className="max-w-7xl w-full relative z-20 flex items-center h-full mx-auto">
        <div className="max-w-2xl mx-auto">
          <div className="space-y-8">
            <div className="space-y-4 flex justify-center items-center flex-col">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-400/10 border border-teal-400/30 rounded-full">
                <span className="w-2 h-2.5 bg-teal-400 rounded-full animate-pulse" />
                <p className="text-xs font-bold text-teal-400 uppercase tracking-widest">
                  Premium Service
                </p>
              </div>

              <h1 className="text-4xl md:text-6xl lg:text-3xl font-black leading-tight text-balance uppercase text-white text-center">
                Clean Homes, Clean hearts, Happy faces
              </h1>

              <p className="text-lg text-white/90 leading-relaxed max-w-lg font-semibold text-center mx-auto">
                Transforming homes, offices, and rental properties with
                high-quality, eco-friendly cleaning solutions tailored to your
                needs.
              </p>
            </div>

            <div className="flex gap-4 flex-wrap justify-center">
              <Link
                href="/booking"
                className="h-12 w-64 bg-teal-600 text-white hover:bg-teal-700 font-bold text-base px-6 flex items-center justify-center rounded-lg transition-all duration-200">
                Schedule Your Cleaning
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>

              <Link
                href="/services"
                className="h-12 w-64 border border-white/40 text-white hover:bg-white/10 font-bold text-base px-8 bg-transparent flex items-center justify-center rounded-lg transition-all duration-200">
                View Our Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
