"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  Instagram,
  Facebook,
  Linkedin,
  ArrowRight,
  Twitter,
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "Instagram",
      Icon: Instagram,
      href: "https://instagram.com/divinusgratiaofficial",
    },
    {
      name: "Facebook",
      Icon: Facebook,
      href: "https://facebook.com/divinusgratiacleaning",
    },
    {
      name: "Twitter",
      Icon: Twitter,
      href: "https://twitter.com/divinus_gratia",
    },
  ];

  const footerLinks = {
    services: [
      { name: "Regular Cleaning", href: "/services/regular" },
      { name: "One-Off Cleaning", href: "/services/one-off" },
      { name: "Deep Cleaning", href: "/services/deep" },
      { name: "End of Tenancy", href: "/services/tenancy" },
      { name: "After-Builders", href: "/services/after-builders" },
      { name: "Airbnb Turnover", href: "/services/airbnb" },
    ],
    company: [
      { name: "Our Story", href: "/about" },
      { name: "Pricing Guide", href: "/pricing" },
      { name: "Book a Service", href: "/booking" },
      { name: "Client Reviews", href: "/reviews" },
      { name: "Contact Us", href: "/contact" },
    ],
  };

  return (
    <footer className="bg-[#00151a] text-white pt-24 pb-12 overflow-hidden relative">

      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-100 h-100 bg-teal-900/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />

      {/* Main Container */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10">

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-20">

          {/* Brand & Socials */}
          <div className="lg:col-span-4 space-y-8">
            <Link href="/" className="inline-block">
              <div className="flex flex-col">
                <span className="text-2xl font-serif font-bold tracking-tighter text-teal-400">
                  DIVINUS<span className="text-[#d4af37]">GRATIA</span>
                </span>
                <span className="text-[10px] tracking-[0.4em] uppercase text-white/40 font-bold -mt-1">
                  Cleaning Service
                </span>
              </div>
            </Link>

            <p className="text-white/50 leading-relaxed text-sm max-w-sm">
              Transforming homes, offices, and rental properties with
              high-quality, eco-friendly cleaning solutions tailored to your
              needs.
            </p>

            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${social.name}`}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:bg-[#d4af37] hover:border-[#d4af37] hover:text-white hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all duration-300"
                >
                  <social.Icon className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[#d4af37]">
              Services
            </h4>
            <ul className="space-y-4">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center text-sm text-white/50 hover:text-white transition-colors"
                  >
                    <span className="w-0 group-hover:w-4 transition-all duration-300 overflow-hidden text-[#d4af37] inline-block">
                      <ArrowRight className="w-3 h-3" />
                    </span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[#d4af37]">
              Company
            </h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center text-sm text-white/50 hover:text-white transition-colors"
                  >
                    <span className="w-0 group-hover:w-4 transition-all duration-300 overflow-hidden text-[#d4af37] inline-block">
                      <ArrowRight className="w-3 h-3" />
                    </span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4 space-y-8">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[#d4af37]">
              Get in Touch
            </h4>

            <div className="space-y-6">

              {/* Email */}
              <a
                href="mailto:info@divinusgratia.co.uk"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-teal-900/30 group-hover:border-teal-700 transition-all duration-300">
                  <Mail className="w-5 h-5 text-[#d4af37]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
                    Email Us
                  </p>
                  <p className="text-sm text-white/80 font-medium group-hover:text-teal-400 transition-colors">
                    info@divinusgratia.co.uk
                  </p>
                </div>
              </a>

              {/* WhatsApp Support */}
              <div className="flex items-center gap-4 group cursor-default">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-[#d4af37]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
                    WhatsApp Support
                  </p>
                  <p className="text-sm text-white/80 font-medium">
                    Mon-Sat, 9am-6pm
                  </p>
                </div>
              </div>
            </div>

            {/* Quote */}
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:rotate-12 transition-transform duration-500">
                <Image
                  src="/sparkle.svg"
                  alt=""
                  width={40}
                  height={40}
                  className="invert brightness-0"
                />
              </div>
              <p className="text-xs leading-relaxed text-white/60 italic relative z-10">
                "We don't just clean; we restore the peace and clarity of your environment."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/447877048585"
        target="_blank"
        aria-label="Chat on WhatsApp"
        className="hidden md:flex items-center justify-center w-14 h-14 rounded-full bg-green-600 hover:bg-green-700 shadow-xl border border-white/10 absolute right-8 -top-0 transition-all"
      >
        <Phone className="w-6 h-6 text-white" />
      </a>

      {/* Bottom Bar */}
      <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] font-bold uppercase tracking-widest text-white/30">
          © {currentYear} Divinus Gratia Mega Biz Ltd. All rights reserved.
        </p>

        <div className="flex flex-wrap justify-center gap-6 text-[10px] font-bold uppercase tracking-widest text-white/30">
          {[
            { name: "Legal Hub", href: "/legal" },
            { name: "FAQ", href: "/faq" },
            { name: "Privacy Policy", href: "/privacy-policy" },
            { name: "Terms & Conditions", href: "/terms-and-conditions" },
            { name: "Service Agreement", href: "/service-agreement" },
            { name: "Cancellation Policy", href: "/cancellation-policy" },
            { name: "Complaints Policy", href: "/complaints-policy" },
            { name: "Cookie Policy", href: "/cookie-policy" },
            { name: "Website Use Policy", href: "/website-use-policy" },
            { name: "Refund Policy", href: "/refund-policy" },
          ].map((policy) => (
            <Link
              key={policy.name}
              href={policy.href}
              className="hover:text-[#d4af37] transition-colors"
            >
              {policy.name}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
