"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ALL_SERVICES, ADD_ON_PRICES } from "@/constants/service";
import { Bed, Plus } from "lucide-react";

export default function ServiceOverview() {
  const featuredServices = ALL_SERVICES.slice(0, 3);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-teal-600 text-sm uppercase tracking-[0.3em] font-bold mb-4">
            Our Expertise
          </h2>
          <h3 className="text-4xl md:text-5xl text-gray-900 mb-6 font-serif italic tracking-tight leading-tight">
            Consistent High-Quality{" "}
            <span className="text-teal-700 not-italic font-sans font-black">
              Results.
            </span>
          </h3>
          <p className="text-gray-500 text-lg leading-relaxed">
            Professional cleaning solutions designed to meet the highest
            standards of hygiene and luxury.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
          {featuredServices.map(service => (
            <div
              key={service.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col border border-gray-100">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-teal-900/90 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h4 className="text-xl font-bold tracking-wide uppercase">
                    {service.title}
                  </h4>
                </div>
              </div>
              <div className="p-8 flex flex-col grow">
                <p className="text-gray-600 mb-8 leading-relaxed text-sm">
                  {service.description}
                </p>
                <Link
                  href={service.href}
                  className="mt-auto inline-flex items-center text-teal-700 font-black tracking-widest text-xs uppercase group/link">
                  Book Now{" "}
                  <span className="ml-2 transition-transform duration-300 group-hover/link:translate-x-2">
                    →
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mb-24">
          <Link
            href="/services"
            className="group relative px-12 py-4 bg-white border-2 border-teal-700 text-teal-700 font-black rounded-xl uppercase tracking-widest text-xs overflow-hidden transition-all hover:text-white">
            <span className="relative z-10">View All Services</span>
            <div className="absolute inset-0 bg-teal-700 translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
          </Link>
        </div>

        <div className="bg-teal-50/50 rounded-[3rem] p-8 md:p-16 border border-teal-100">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h4 className="text-[#d4af37] text-xs font-black uppercase tracking-[0.3em] mb-2">
                Add-on
              </h4>
              <h5 className="text-3xl font-serif italic text-teal-900">
                Services
              </h5>
            </div>
            <p className="text-teal-800/60 text-sm font-medium max-w-xs">
              We show up on time and deliver what we promise
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {ADD_ON_PRICES.map((addon, i) => (
              <div
                key={i}
                className="bg-white p-5 rounded-2xl shadow-sm border border-teal-100/50 hover:border-teal-300 transition-all group/addon">
                <div className="flex justify-between items-start mb-4">
                  <div
                    className={`p-2 rounded-lg ${
                      addon.isDropdown
                        ? "bg-teal-50 text-teal-600"
                        : "bg-slate-50 text-slate-400"
                    }`}>
                    {addon.isDropdown ? (
                      <Bed className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </div>
                  <span className="text-[10px] font-bold text-teal-700/50 bg-teal-50 px-2 py-0.5 rounded-full uppercase tracking-tighter">
                    {addon.isDropdown ? "Selectable" : "Fixed"}
                  </span>
                </div>

                <p className="font-black text-gray-900 text-[12px] mb-1 uppercase tracking-tight leading-tight">
                  {addon.name}
                </p>

                <p className="text-[11px] text-teal-600 font-bold uppercase tracking-widest">
                  {addon.isDropdown ? "From £15" : addon.price}
                </p>

                {addon.isDropdown && (
                  <p className="mt-2 text-[9px] text-gray-400 font-medium leading-none">
                    Multiple sizes available
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
