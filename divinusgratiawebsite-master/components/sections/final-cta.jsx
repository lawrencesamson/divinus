import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

const FinalCTA = () => {
  return (
    <section className="relative py-10 px-4 overflow-hidden bg-white">
      <div className="absolute top-0 right-0 w-125 h-125 bg-teal-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-125 h-125 bg-teal-50/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-6xl mx-auto">
        <div className="relative z-10 bg-teal-900 rounded-[3rem] p-8 md:p-20 overflow-hidden shadow-2xl">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />

          <div className="relative z-20 flex flex-col items-center text-center max-w-3xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-teal-100 text-xs font-bold uppercase tracking-[0.2em] mb-8 animate-pulse">
              <Sparkles className="w-4 h-4" />
              January Premium Clean Offer Available
            </div>

            <h3 className="text-4xl md:text-4xl font-extrabold text-white leading-tight mb-6">
              Experience the{" "}
              <span className="text-teal-400 italic font-serif">Luxury</span> of
              a Spotless Space
            </h3>

            <p className="text-lg md:text-xl text-teal-100/80 mb-12 max-w-2xl leading-relaxed">
              Join{" "}
              <span className="text-white font-bold"> happy clients</span>{" "}
              in UK. Book your clean in under 2 minutes
              with no hidden fees.
            </p>

            {/* CTA Button Group */}
            <div className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto">
              <Link
                href="/booking"
                className="group w-full sm:w-auto px-10 py-5 bg-white text-teal-900 text-lg font-bold rounded-2xl hover:bg-teal-50 transition-all duration-300 shadow-xl flex items-center justify-center gap-3">
                Book Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Link>

              <a
  href="mailto:info@divinusgratia.co.uk?subject=Custom%20Quote%20Request"
  className="w-full sm:w-auto px-10 py-5 bg-transparent text-white border border-white/30 text-lg font-bold rounded-2xl hover:bg-white/10 transition-all duration-300">
  Get a Custom Quote
</a>

            </div>

            {/* Social Proof Mini-Footer */}
            <div className="mt-12 pt-8 border-t border-white/10 w-full flex flex-col items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-teal-900 object-cover"
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    alt="User"
                  />
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-teal-900 bg-teal-800 flex items-center justify-center text-[10px] text-white font-bold">
                  +4.9
                </div>
              </div>
              <p className="text-teal-200/60 text-xs font-bold uppercase tracking-widest">
                Avg rating 4.9/5 based on 4 reviews
              </p>
            </div>
          </div>

          {/* Abstract Glass Shapes */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/5 rounded-full blur-2xl" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-teal-400/10 rounded-full blur-3xl" />
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
