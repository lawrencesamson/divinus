"use client";

import { useState, useEffect, useRef } from "react";
import { Star, CheckCircle, ChevronLeft, ChevronRight } from "lucide-react";

const baseTestimonials = [
  {
    name: "Eleanor Sterling",
    role: "Homeowner",
    location: "Kensington",
    avatar: "https://i.pravatar.cc/150?img=32",
    message:
      "The attention to detail is unmatched. I've used several cleaning services, but none managed to maintain hotel-standard perfection every week.",
  },
  {
    name: "James Whitmore",
    role: "Operations Manager",
    location: "Canary Wharf",
    avatar: "https://i.pravatar.cc/150?img=15",
    message:
      "Professional and punctual. Our office environment has been transformed, and the team works seamlessly around our corporate schedule without compromise.",
  },
  {
    name: "Sarah Jenkins",
    role: "Tenant",
    location: "Richmond",
    avatar: "https://i.pravatar.cc/150?img=47",
    message:
      "They handled our end-of-tenancy clean with such precision that our landlord returned the full deposit within 24 hours. Truly professionals.",
  },
  {
    name: "Marcus Thorne",
    role: "Property Manager",
    location: "Mayfair",
    avatar: "https://i.pravatar.cc/150?img=12",
    message:
      "Reliability is key for our luxury rentals. This team is discreet, thorough, and the only service I trust with our antique upholstery.",
  },
];

// Loop logic
const testimonials = [
  ...baseTestimonials,
  baseTestimonials[0],
  baseTestimonials[1],
];

const Testimonial = () => {
  const [index, setIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const timeoutRef = useRef(null);

  const cardCount = baseTestimonials.length;
  const maxLoopIndex = cardCount;

  const resetTimeout = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(() => {
      setIndex(prev => prev + 1);
    }, 5000);
    return () => resetTimeout();
  }, [index]);

  useEffect(() => {
    if (index > maxLoopIndex - 1) {
      setIsTransitioning(false);
      const id = setTimeout(() => {
        setIndex(0);
      }, 50);
      return () => clearTimeout(id);
    } else {
      const id = setTimeout(() => {
        setIsTransitioning(true);
      }, 50);
      return () => clearTimeout(id);
    }
  }, [index, maxLoopIndex]);

  const nextSlide = () => setIndex(prev => prev + 1);

  const prevSlide = () => {
    if (index === 0) {
      setIsTransitioning(false);
      setIndex(maxLoopIndex);
      setTimeout(() => {
        setIsTransitioning(true);
        setIndex(maxLoopIndex - 1);
      }, 50);
    } else {
      setIndex(prev => prev - 1);
    }
  };

  const activeIndicator = index >= cardCount ? index - cardCount : index;

  return (
    <div className="w-full bg-[#fcfcf9] flex justify-center items-center py-16 md:py-24 overflow-hidden">
      <div className="w-[90%] md:w-[85%] max-w-7xl flex flex-col md:flex-row items-center gap-12 md:gap-16">
        {/* Left Section: Context */}
        <div className="w-full md:w-[35%] flex flex-col gap-4 relative">
          <div className="text-8xl md:text-9xl font-serif text-teal-600 opacity-10 absolute -left-6 -top-10 select-none">
            “
          </div>
          <h2 className="text-teal-700 text-sm font-black uppercase tracking-[0.3em] mb-2">
            Testimonials
          </h2>
          <h3 className="text-3xl md:text-4xl font-serif text-gray-900 italic leading-tight z-10">
            Words from <br />{" "}
            <span className="text-teal-600 font-sans not-italic font-black">
              Our Clients
            </span>
          </h3>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            Experience the standard of excellence that keeps the UK's most
            prestigious homes and offices coming back to us.
          </p>
        </div>

        <div className="w-full md:w-[65%] relative">
          <button
            onClick={prevSlide}
            className="absolute -left-4 md:-left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white shadow-xl border border-gray-100 hover:bg-teal-600 hover:text-white transition-all z-30 group"
            aria-label="Previous testimonial">
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute -right-4 md:-right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white shadow-xl border border-gray-100 hover:bg-teal-600 hover:text-white transition-all z-30 group"
            aria-label="Next testimonial">
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="overflow-hidden px-2 py-6">
            <div
              className={`${
                isTransitioning
                  ? "transition-transform duration-700 ease-in-out"
                  : ""
              }`}
              style={{
                transform: `translateX(-${
                  index *
                  (typeof window !== "undefined" && window.innerWidth < 768
                    ? 100
                    : 51.5)
                }%)`,
                display: "flex",
              }}>
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="w-full md:w-[48%] min-w-full md:min-w-[48%] bg-white rounded-4xl shadow-xl shadow-gray-200/40 p-6 md:p-6 mr-0 md:mr-6 flex flex-col gap-5 border border-gray-50 transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-teal-50"
                    />
                    <div className="grow">
                      <div className="flex items-center gap-1.5">
                        <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wider">
                          {t.name}
                        </h4>
                        <CheckCircle className="w-3.5 h-3.5 text-teal-600" />
                      </div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        {t.location} • {t.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-0.5 text-[#d4af37]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>

                  <p className="text-gray-600 text-sm md:text-base italic leading-relaxed">
                    "{t.message}"
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-2 justify-center mt-6">
            {baseTestimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2 w-2 rounded-full transition-all duration-500 ${
                  i === activeIndicator ? "bg-teal-700 w-10" : "bg-gray-200 w-3"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
