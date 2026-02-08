"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ALL_SERVICES, ADD_ON_PRICES, PRICING_DATA, COMING_SOON } from "@/constants/service";
import * as Icons from "lucide-react";

export default function ServiceOverview() {
  const featuredServices = ALL_SERVICES;

  // Extract price from service.stats or PRICING_DATA
  const getPrice = service => {
  const hourlyServices = ["regular", "one-off"];

  // HOURLY SERVICES
  if (hourlyServices.includes(service.id)) {
    const pricingKey = service.id.replace("-", "_");
    return PRICING_DATA[pricingKey]?.priceInfo || "£—/hr";
  }

  // FIXED-PRICE SERVICES (Deep, Tenancy, After-Builders)
  const pricingKey = service.id.replace("-", "_");
  const fixedPrice = PRICING_DATA[pricingKey]?.priceInfo;

  if (fixedPrice) return fixedPrice;

  // AIRBNB TURNOVER
  if (service.id === "airbnb") {
    return "From £30";
  }

  // ADD-ONS (flat rate)
  return "Fixed Price";
};


  // Extract icon from service.stats
  const getIcon = service => {
    const iconName = service.stats?.[0]?.icon;
    if (!iconName) return Icons.Sparkles;

    return Icons[iconName] || Icons.Sparkles;
  };

  return (
    <main className="min-h-screen bg-[#fcfcf9] pb-20">
      {/* HERO */}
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
            Quality & Professionalism
          </h1>
          <h2 className="text-5xl md:text-6xl text-white font-serif italic mb-6">
            Meticulous Care for <br />
            <span className="not-italic font-sans text-teal-400 font-black">
              Every Space.
            </span>
          </h2>
          <p className="text-teal-50/80 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Professional cleaning solutions designed to meet the highest <br />
            standards of hygiene and luxury.
          </p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-24">
          {featuredServices.map(service => {
            const PriceBadge = getPrice(service);
            const IconComponent = getIcon(service);

            return (
              <div
                key={service.id}
                className="group bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col border border-gray-100 relative"
              >
                {/* ICON BADGE */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-2xl shadow-md">
                  <IconComponent className="w-5 h-5 text-teal-900" />
                </div>

                {/* PRICE BADGE */}
                <div className="absolute top-4 right-4 bg-teal-900 text-white px-4 py-2 rounded-2xl text-xs font-black tracking-widest shadow-md">
                  {PriceBadge}
                </div>

                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-teal-950/90 via-transparent to-transparent" />
                  <div className="absolute bottom-8 left-8 text-white">
                    <h4 className="text-2xl font-black tracking-tight uppercase">
                      {service.title}
                    </h4>
                  </div>
                </div>

                <div className="p-10 flex flex-col grow">
                  <p className="text-gray-500 mb-8 leading-relaxed text-sm font-medium">
                    {service.description}
                  </p>

                  <Link
                    href={service.href}
                    className="mt-auto inline-flex items-center text-teal-700 font-black tracking-[0.2em] text-[10px] uppercase group/link"
                  >
                    Explore Details{" "}
                    <Icons.ArrowRight className="ml-2 w-3 h-3 transition-transform duration-300 group-hover/link:translate-x-2" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* ADD-ON SERVICES */}
        <div className="bg-white rounded-[50px] p-10 lg:p-16 border border-gray-100 shadow-xl mb-24">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 text-center md:text-left">
            <div>
              <h3 className="text-3xl font-serif italic text-teal-950">
                Add-on{" "}
                <span className="text-teal-600 not-italic font-sans font-black uppercase text-2xl tracking-tighter">
                  Services
                </span>
              </h3>
              <p className="text-gray-400 text-sm mt-1 uppercase tracking-widest font-bold">
                Reliable Cleaning That Brings Comfort.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {ADD_ON_PRICES.map((addon, i) => (
              <div
                key={i}
                className={`p-6 rounded-[30px] transition-all border flex flex-col justify-center text-center ${
                  addon.isDropdown
                    ? "bg-teal-50/30 border-teal-100 col-span-2 md:col-span-1"
                    : "bg-gray-50/30 border-transparent hover:border-teal-100 hover:bg-white"
                }`}
              >
                <p className="text-[9px] font-black uppercase text-gray-400 mb-3 tracking-widest">
                  {addon.name}
                </p>

                {addon.isDropdown ? (
                  <div className="space-y-1">
                    {addon.subOptions?.map(opt => (
                      <div
                        key={opt.label}
                        className="flex justify-between items-center text-[10px]"
                      >
                        <span className="text-gray-400">
                          {opt.label.split(" ")[0]}
                        </span>
                        <span className="font-black text-teal-900">
                          {opt.price}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xl font-black text-teal-900 tracking-tighter">
                    {addon.price}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
        
{/* COMING SOON SERVICES */}
<div className="bg-white rounded-[50px] p-10 lg:p-16 border border-gray-100 shadow-xl mb-24">
  <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 text-center md:text-left">
    <div>
      <h3 className="text-3xl font-serif italic text-teal-950">
        Coming{" "}
        <span className="text-teal-600 not-italic font-sans font-black uppercase text-2xl tracking-tighter">
          Soon
        </span>
      </h3>
      <p className="text-gray-400 text-sm mt-1 uppercase tracking-widest font-bold">
        New services launching shortly.
      </p>
    </div>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
    {COMING_SOON.map((item, index) => (
      <div
        key={index}
        className="p-8 rounded-[40px] bg-gray-50/50 border border-gray-100 hover:bg-white hover:shadow-xl transition-all"
      >
        <h4 className="text-xl font-black text-teal-900 mb-2">
          {item.name}
        </h4>

        <p className="text-[11px] font-black uppercase text-green-600 tracking-widest mb-4">
          {item.status}
        </p>

        <p className="text-lg font-black text-teal-900 mb-4">
          {item.priceInfo}
        </p>

        <ul className="text-gray-500 text-sm space-y-1">
          {item.details.map((detail, i) => (
            <li key={i}>• {detail}</li>
          ))}
        </ul>
      </div>
    ))}
  </div>
</div>


        {/* FOOTER CTA */}
        <div className="bg-teal-900 rounded-[40px] p-12 text-center text-white relative shadow-2xl overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-400/10 blur-3xl -mr-32 -mt-32 group-hover:bg-teal-400/20 transition-colors" />
          <div className="relative z-10">
            <h4 className="text-4xl font-serif italic mb-4">
              Ready For Trial?
            </h4>
            <p className="text-teal-100/70 mb-8 max-w-sm mx-auto font-light">
              Secure your booking.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/booking"
                className="px-10 py-5 bg-white text-teal-950 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all shadow-xl"
              >
                Book a Session
              </Link>
              <Link
                href="/contact"
                className="px-10 py-5 bg-teal-800 text-white border border-teal-700 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-teal-700 transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
