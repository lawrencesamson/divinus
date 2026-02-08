"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Shield, ArrowRight } from "lucide-react";

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("dg-cookie-consent");
    if (!consent) {
      // Show immediately on page load
      setIsVisible(true);
      // Disable scrolling while modal is open
      document.body.style.overflow = "hidden";
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("dg-cookie-consent", "accepted");
    setIsVisible(false);
    document.body.style.overflow = "auto";
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-10 text-center border border-teal-900/10 relative">

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-14 h-14 rounded-full border border-[#d4af37]/40 flex items-center justify-center">
            <Shield className="w-6 h-6 text-[#d4af37]" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl font-black uppercase tracking-widest text-teal-900 mb-4">
          Privacy & Policy Agreement
        </h2>

        {/* Text */}
    <p className="text-sm text-gray-600 leading-relaxed mb-6">
  To continue using this website, you must agree to our{" "}
  <Link href="/privacy-policy" className="text-[#d4af37] font-bold hover:opacity-70">
    Privacy Policy
  </Link>,{" "}
  <Link href="/terms-and-conditions" className="text-[#d4af37] font-bold hover:opacity-70">
    Terms & Conditions
  </Link>,{" "}
  <Link href="/service-agreement" className="text-[#d4af37] font-bold hover:opacity-70">
    Service Agreement
  </Link>,{" "}
  <Link href="/website-use-policy" className="text-[#d4af37] font-bold hover:opacity-70">
    Website Use Policy
  </Link>,{" "}
  and{" "}
  <Link href="/cancellation-policy" className="text-[#d4af37] font-bold hover:opacity-70">
    Cancellation Policy
  </Link>.
  <br /><br />
  These documents will open behind this notice so you can review them before accepting.
</p>


        {/* Buttons */}
        <div className="flex flex-col gap-3">
          <button
            onClick={handleAccept}
            className="group w-full bg-teal-900 text-white py-3 rounded-xl font-black uppercase tracking-[0.2em] hover:bg-[#d4af37] hover:text-teal-900 transition-all flex items-center justify-center gap-2"
          >
            Accept & Continue
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
  onClick={() => console.log("Preferences modal coming soon")}
  className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-black uppercase tracking-[0.2em] hover:bg-gray-200 transition-all"
>
  View Preferences
</button>


          <button
  onClick={() => {
    localStorage.setItem("dg-cookie-consent", "rejected-non-essential");
    // Do NOT close the banner
  }}
  className="text-[10px] text-gray-400 font-bold uppercase tracking-widest hover:text-gray-600 transition-colors"
>
  Reject Non‑Essential Cookies
</button>

        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
