"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Check,
  HelpCircle,
  Star,
  Clock,
  AlertTriangle,
  ArrowRight,
  Briefcase,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import {
  PRICING_DATA,
  ADD_ON_PRICES,
  OTHER_POLICIES,
  COMING_SOON,
} from "@/constants/service";

export default function PricingPage() {
  const mainServices = Object.entries(PRICING_DATA);

  return (
    <main className="min-h-screen bg-[#fcfcf9] pb-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-125 flex items-center justify-center overflow-hidden mb-20">
        <Image
          src="/specialized-cleaning.png"
          alt="Luxury Interior"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-teal-950/80" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <h1 className="text-white text-[10px] font-black uppercase tracking-[0.5em] mb-6 animate-fade-in">
            Investment in Quality
          </h1>
          <h2 className="text-5xl md:text-6xl text-white font-serif italic mb-6">
            Transparent Rates, <br />
            <span className="not-italic font-sans text-teal-400 font-black">
              No Hidden Fees.
            </span>
          </h2>
          <p className="text-teal-50/80 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            From routine maintenance to intensive restorations. <br />
            Professional care tailored to DIVINUSGRATIA standards.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Main Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-24">
          {mainServices.map(([key, service]) => (
            <div
              key={key}
              className="bg-white rounded-[40px] border border-gray-100 shadow-sm hover:shadow-2xl transition-all flex flex-col group">
              <div className="p-8 border-b border-gray-50 bg-gray-50/30">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-black text-teal-950 uppercase tracking-tight">
                    {service.title}
                  </h3>
                  {key === "airbnb" && (
                    <Star className="w-5 h-5 text-teal-500 fill-teal-500" />
                  )}
                </div>
                <p className="text-teal-600 font-bold text-sm">
                  {service.priceInfo}
                </p>
              </div>

              <div className="p-8 space-y-6 grow">
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">
                    Service Inclusions
                  </h4>
                  <ul className="space-y-3">
                    {service.included.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-xs text-gray-600 leading-relaxed">
                        <Check className="w-3.5 h-3.5 text-teal-500 shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-teal-50/50 rounded-3xl p-5 border border-teal-100/50">
                  <h4 className="text-[9px] font-black uppercase tracking-widest text-teal-800 mb-3 text-center">
                    Standard Rates
                  </h4>
                  <div className="space-y-2">
                    {service.rates.map((rate, i) => (
                      <div
                        key={i}
                        className="flex justify-between text-xs border-b border-teal-100/30 pb-1 last:border-0">
                        <span className="text-gray-500">{rate.label}</span>
                        <span className="font-bold text-teal-950">
                          {rate.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-8 pt-0">
                <Link
                  href={`/booking?service=${key}`}
                  className="w-full py-4 bg-teal-950 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] text-center block hover:bg-teal-800 transition-all active:scale-95">
                  Book This Service
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Add-Ons Section */}
        <div className="bg-white rounded-[50px] p-10 lg:p-16 border border-gray-100 shadow-xl mb-24">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-serif italic text-teal-950">
                Add-Ons{" "}
                <span className="text-teal-600 not-italic font-sans font-black uppercase text-2xl tracking-tighter">
                  Services
                </span>
              </h3>
              <p className="text-gray-400 text-sm mt-1">
                Deep clean these specific items for a complete restoration.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {ADD_ON_PRICES.map((addon, i) => (
              <div
                key={i}
                className={`p-6 rounded-3xl transition-all border ${
                  addon.isDropdown
                    ? "bg-teal-50/30 border-teal-100 col-span-2 md:col-span-1"
                    : "bg-gray-50/30 border-transparent hover:border-teal-100"
                }`}>
                <p className="text-[9px] font-black uppercase text-gray-400 mb-2">
                  {addon.name}
                </p>

                {addon.isDropdown ? (
                  <div className="space-y-1 mt-2">
                    {addon.subOptions?.map(opt => (
                      <div
                        key={opt.label}
                        className="flex justify-between items-center group/opt">
                        <span className="text-[10px] text-gray-500">
                          {opt.label.split(" ")[0]}
                        </span>
                        <span className="text-sm font-black text-teal-900">
                          {opt.price}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-lg font-black text-teal-900">
                    {addon.price}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Future Services Section */}
        <div className="mb-24">
          <h3 className="text-center text-gray-400 text-[10px] font-black uppercase tracking-[0.4em] mb-10">
            Future Services
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMING_SOON.map((item, i) => (
              <div
                key={i}
                className="bg-white/50 border border-dashed border-gray-200 p-8 rounded-[35px] relative group overflow-hidden">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-gray-300" />
                  <span className="text-[9px] font-black text-teal-600 uppercase tracking-widest">
                    {item.status}
                  </span>
                </div>
                <h4 className="text-lg font-serif italic text-gray-400">
                  {item.name}
                </h4>
                <p className="text-gray-300 font-bold text-sm">{item.price}</p>
                <div className="absolute -bottom-2 -right-2 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Briefcase className="w-20 h-20" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Policies & CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8 bg-teal-50/30 p-10 rounded-[40px] border border-teal-100/50">
            <h3 className="text-3xl font-serif italic text-teal-950 flex items-center gap-3">
              <AlertTriangle className="text-teal-600 w-8 h-8" />
              Important Policies
            </h3>
            <div className="space-y-6">
              <div>
                <p className="text-teal-900 font-black text-[10px] uppercase tracking-widest mb-2">
                  Pet Policy
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {OTHER_POLICIES.pets}
                </p>
              </div>
              <div>
                <p className="text-teal-900 font-black text-[10px] uppercase tracking-widest mb-2">
                  Guarantee Conditions
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {OTHER_POLICIES.guarantee}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-teal-900 rounded-[40px] p-12 text-center text-white relative shadow-2xl flex flex-col justify-center items-center">
            <h4 className="text-4xl font-serif italic mb-4">
              Request a Custom Quote
            </h4>
            <p className="text-teal-100/70 mb-8 max-w-sm font-light">
              For commercial spaces, multi-property portfolios, or properties in
              extreme condition.
            </p>
            <Link
              href="/contact"
              className="px-12 py-5 bg-white text-teal-950 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all shadow-xl">
              Contact Specialist
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
