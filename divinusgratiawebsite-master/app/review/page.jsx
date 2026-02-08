"use client";

import React from "react";
import { Star, Quote, CheckCircle2, MessageSquarePlus } from "lucide-react";

const reviews = [
  {
    name: "Sarah Jenkins",
    location: "Kensington, London",
    date: "Dec 2025",
    rating: 5,
    text: "The attention to detail is simply unmatched. I've tried many premium services in the UK, but DivinusGratia brings a level of 'divine' care that actually lives up to the name. My home feels like a sanctuary.",
    category: "Domestic Cleaning",
  },
  {
    name: "Marcus Thorne",
    location: "Manchester City Centre",
    date: "Jan 2026",
    rating: 5,
    text: "Reliable, thorough, and professional. Their commercial cleaning team transformed our office space. The booking process via Square was seamless.",
    category: "Commercial",
  },
  {
    name: "Elena Rodriguez",
    location: "Chelsea, London",
    date: "Nov 2025",
    rating: 5,
    text: "What I love most is the consistency. It's the same high standard every single time. The team is respectful, punctual, and very efficient.",
    category: "Deep Clean",
  },
];

export default function ReviewsPage() {
  return (
    <main className="min-h-screen bg-[#00151a] pt-24 md:pt-32 pb-20 px-6 font-sans relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-100 bg-teal-500/5 blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header & Stats */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-4 h-4 fill-teal-400 text-teal-400" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-teal-400">
                Client Voices
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-[0.9]">
              The{" "}
              <span className="text-teal-500 italic font-serif lowercase">
                Divinus
              </span>{" "}
              <br /> Standard
            </h1>
          </div>

          {/* Trust Stat Card */}
          <div className="bg-white/5 border border-white/10 rounded-[40px] p-8 flex items-center gap-6 backdrop-blur-sm">
            <div className="text-center">
              <p className="text-4xl font-black text-white">4.9</p>
              <div className="flex gap-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-3 h-3 fill-teal-500 text-teal-500"
                  />
                ))}
              </div>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div>
              <p className="text-white font-bold text-sm">Excellent</p>
              <p className="text-teal-100/40 text-[10px] uppercase tracking-widest font-black">
                500+ Reviews
              </p>
            </div>
          </div>
        </div>

        {/* Reviews Layout */}
        <div className="flex flex-col md:flex-row flex-wrap gap-8 justify-center">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-white border border-black rounded-[60px] p-10 md:p-12 flex flex-col justify-between flex-1 min-w-[320px] max-w-full md:max-w-[calc(50%-1rem)] lg:max-w-[calc(33.33%-1.5rem)] shadow-xl transition-transform hover:-translate-y-2 duration-500">
              <div>
                <div className="flex justify-between items-start mb-8">
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3 h-3 fill-teal-600 text-teal-600"
                      />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-teal-50/50 fill-teal-50" />
                </div>

                <p className="text-gray-700 text-lg leading-relaxed mb-8 italic">
                  "{review.text}"
                </p>
              </div>

              <div className="pt-8 border-t border-gray-50 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-700 font-black text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-black">{review.name}</p>
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  </div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                    {review.location} • {review.category}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <button className="inline-flex items-center gap-3 bg-teal-500 text-[#00151a] px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white transition-all shadow-2xl shadow-teal-500/20 active:scale-95">
            <MessageSquarePlus className="w-4 h-4" />
            Share Your Experience
          </button>
        </div>
      </div>
    </main>
  );
}
