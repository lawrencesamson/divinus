"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
  { name: "FAQ", href: "/faq" },
  { name: "Join Us", href: "/join-us" },
  // { name: "Review", href: "/review" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b flex justify-center items-center group ${
        isScrolled
          ? "bg-white border-gray-200 shadow-sm py-2"
          : "bg-transparent py-4 border-transparent"
      }`}>
      <div
        className={`absolute inset-0 bg-white transition-transform duration-500 ease-in-out origin-top -z-10 ${
          isScrolled ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"
        }`}
      />

      <div className="w-[90%] mx-auto relative z-10">
        <nav className="flex items-center justify-between">
          <Link href="/" className="relative z-10">
            <div className="flex items-center gap-2">
              <Image
                src="/dark-logo.png"
                alt="DivinusGratia"
                width={300}
                height={150}
                className={`h-16 w-auto object-contain transition-all duration-500`}
              />
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8 ml-28">
            {navLinks.map(link => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-bold tracking-wider uppercase transition-colors duration-500 hover:text-teal-600 ${
                  pathname === link.href
                    ? "text-teal-600"
                    : isScrolled
                    ? "text-gray-800"
                    : "text-teal-600 group-hover:text-gray-800"
                }`}>
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a
  href="https://wa.me/447877048585"
  target="_blank"
  className={`flex items-center px-4 py-2 rounded-md font-bold transition-all duration-500 ${
    isScrolled
      ? "text-gray-800 hover:bg-gray-100"
      : "text-teal-400 group-hover:text-gray-800 hover:bg-gray-100"
  }`}
>
  <Phone className="w-4 h-4 mr-2 text-green-600" />
  Phone
</a>

          </div>

          <button
            className={`md:hidden p-2 z-10 transition-colors duration-500 ${
              isScrolled
                ? "text-gray-800"
                : "text-white group-hover:text-gray-800"
            }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu">
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </nav>
      </div>

      <div
        className={`fixed inset-0 bg-white z-40 flex flex-col pt-24 px-8 transition-transform duration-500 ease-in-out md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}>
        <div className="flex flex-col gap-6">
          {navLinks.map(link => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-2xl font-serif font-bold transition-colors ${
                pathname === link.href
                  ? "text-teal-600 border-l-4 border-teal-600 pl-4"
                  : "text-gray-800 pl-4"
              }`}>
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
