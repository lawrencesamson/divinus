"use client";

import { useState } from "react";
import {
  HelpCircle,
  ChevronDown,
  Home,
  Star,
  Clock,
  Sparkles,
  Building2,
  Wrench,
  BedDouble,
  Plus,
  Truck,
  Key,
  AlertTriangle,
  Shield,
  ShieldCheck,
  Search,
} from "lucide-react";

const categoryIcons = {
  "General Questions": Home,
  "Pricing & Payment": Star,
  "Hourly Cleaning": Clock,
  "Deep Cleaning": Sparkles,
  "End of Tenancy Cleaning": Building2,
  "After‑Builders Cleaning": Wrench,
  "Airbnb Turnover Cleaning": BedDouble,
  "Add‑On Services": Plus,
  "Parking Policy": Truck,
  "Access & Entry": Key,
  "Cancellations & Refunds": AlertTriangle,
  "Safety & Conduct": Shield,
  "Insurance & Liability": ShieldCheck,
};

const faqData = [
  {
    category: "General Questions",
    items: [
      {
        q: "What areas do you cover?",
        a: "We currently operate across London and surrounding areas. If you’re unsure whether we cover your location, contact us before booking.",
      },
      {
        q: "Do I need to be home during the clean?",
        a: "No. As long as access is arranged (keys, codes, concierge), you do not need to be present.",
      },
      {
        q: "Do you bring your own cleaning products?",
        a: "Yes, we bring standard cleaning products and equipment. If you prefer your own products, let us know in advance.",
      },
      {
        q: "Do you use bleach?",
        a: "We do not use bleach unless specifically requested.",
      },
    ],
  },

  {
    category: "Pricing & Payment",
    items: [
      {
        q: "How does your pricing work?",
        a: "We offer hourly pricing for Regular & One‑Off Cleaning, and fixed‑price options for Deep Cleaning, End of Tenancy, After‑Builders, and Airbnb Turnover Cleaning.",
      },
      {
        q: "Why are some services fixed‑price instead of hourly?",
        a: "Fixed‑price services follow a full checklist and are not limited by time, ensuring consistent results regardless of how long the job takes.",
      },
      {
        q: "How do you calculate fixed‑price services?",
        a: "All fixed‑price services start with a studio rate, plus £14 per additional bedroom. Final pricing may vary based on condition, access, or additional tasks.",
      },
      {
        q: "When do I pay?",
        a: "Payment is required at the time of booking unless otherwise agreed.",
      },
      {
        q: "Are payment processing fees refundable?",
        a: "No. Processing fees are non‑refundable.",
      },
    ],
  },

  {
    category: "Hourly Cleaning",
    items: [
      {
        q: "What can be done in an hourly clean?",
        a: "We clean as many areas as possible within the booked time. You may prioritise specific rooms or tasks.",
      },
      {
        q: "Is there a minimum booking time?",
        a: "Yes — 2 hours.",
      },
      {
        q: "Can I book an hourly clean for a very dirty property?",
        a: "No. Heavily soiled or neglected properties require Deep Cleaning, not hourly cleaning.",
      },
    ],
  },

  {
    category: "Deep Cleaning",
    items: [
      {
        q: "What’s included in a Deep Clean?",
        a: "Deep Cleaning includes all Regular Cleaning tasks plus skirting boards, switches, cabinet exteriors, limescale removal, detailed bathroom cleaning, cobweb removal, and behind small movable items.",
      },
      {
        q: "What’s not included?",
        a: "Oven interior, fridge/freezer interior, inside cabinets, carpet shampooing, upholstery cleaning, mattress cleaning, heavy grease removal, after‑builders dust, and end of tenancy tasks.",
      },
    ],
  },

  {
    category: "End of Tenancy Cleaning",
    items: [
      {
        q: "Do you follow a landlord/agency checklist?",
        a: "Yes — our End of Tenancy Cleaning is designed to meet professional inventory standards.",
      },
      {
        q: "Is the oven included?",
        a: "Yes — oven interior cleaning is included.",
      },
      {
        q: "Are carpets included?",
        a: "No. Carpet shampooing is an add‑on.",
      },
      {
        q: "Do you offer a guarantee?",
        a: "Yes — if issues are reported within 48 hours, no one has moved in, and the property remains empty.",
      },
    ],
  },

  {
    category: "After‑Builders Cleaning",
    items: [
      {
        q: "Why is After‑Builders Cleaning more expensive?",
        a: "Construction dust requires specialised cleaning, multiple passes, and additional equipment.",
      },
      {
        q: "Is paint or cement removal included?",
        a: "No — these require specialist services.",
      },
      {
        q: "Why is the price 'from £126'?",
        a: "Every building project leaves different levels of dust and debris. Final pricing depends on condition.",
      },
    ],
  },

  {
    category: "Airbnb Turnover Cleaning",
    items: [
      {
        q: "How is Airbnb cleaning priced?",
        a: "Studio/1‑bed: £30, plus £14 per additional bedroom.",
      },
      {
        q: "What’s included?",
        a: "General cleaning, bathroom cleaning, kitchen surfaces, bins emptied, staging, linen change (clean linens must be provided), towels replaced, damage checks, and host reporting.",
      },
      {
        q: "Do you provide laundry?",
        a: "Laundry is not included unless booked as an add‑on.",
      },
      {
        q: "Do you restock toiletries?",
        a: "We can restock items you provide.",
      },
    ],
  },

  {
    category: "Add‑On Services",
    items: [
      {
        q: "What add‑ons can I book?",
        a: "Oven cleaning (£28), fridge/freezer cleaning (£17.50 each), inside cabinets (£21 per room), interior windows (£21 per room), mattress cleaning (£15–£25), carpet cleaning (coming soon), upholstery cleaning (coming soon).",
      },
      {
        q: "Can I add these to any service?",
        a: "Yes — add‑ons can be added to any booking.",
      },
    ],
  },

  {
    category: "Parking Policy",
    items: [
      {
        q: "Do I need to provide parking?",
        a: "Yes — you must confirm parking arrangements during booking.",
      },
      {
        q: "What if I don’t have free parking?",
        a: "You must provide a permit, cover paid parking, or allow us to handle parking and invoice you.",
      },
      {
        q: "What is the 72‑hour parking rule?",
        a: "If parking is not arranged 72 hours before the appointment, the booking may be cancelled (refund minus fees).",
      },
      {
        q: "What happens if the cleaner arrives and there is no parking?",
        a: "This is treated as a late cancellation.",
      },
    ],
  },

  {
    category: "Access & Entry",
    items: [
      {
        q: "What if the cleaner cannot access the property?",
        a: "If access is delayed or denied due to incorrect codes, keys, or instructions, a £30 call‑out fee or late‑cancellation fee may apply.",
      },
      {
        q: "Can I leave keys with a neighbour or concierge?",
        a: "Yes — as long as access is guaranteed.",
      },
    ],
  },

  {
    category: "Cancellations & Refunds",
    items: [
      {
        q: "Can I cancel my booking?",
        a: "Yes — cancellations made 24 hours before the appointment are free.",
      },
      {
        q: "What counts as a late cancellation?",
        a: "Cancelling on the day, no access, no parking, unsafe environment, or misrepresentation.",
      },
      {
        q: "Are refunds issued?",
        a: "Refunds are assessed case‑by‑case and exclude processing fees.",
      },
    ],
  },

  {
    category: "Safety & Conduct",
    items: [
      {
        q: "What is your behaviour policy?",
        a: "We operate a strict zero‑tolerance policy for abuse, aggression, harassment, threats, racism, or unsafe environments.",
      },
      {
        q: "What happens if a cleaner feels unsafe?",
        a: "They may leave immediately. No refund will be issued.",
      },
    ],
  },

  {
    category: "Insurance & Liability",
    items: [
      {
        q: "Are you insured?",
        a: "Yes — we hold public liability insurance for accidental damage caused by our cleaners.",
      },
      {
        q: "What is not covered?",
        a: "Wear and tear, pre‑existing damage, unsecured or fragile items, and items over £500 not declared in writing.",
      },
    ],
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);
  const [search, setSearch] = useState("");

  const filteredData = faqData.map((section) => {
    const filteredItems = section.items.filter(
      (item) =>
        item.q.toLowerCase().includes(search.toLowerCase()) ||
        item.a.toLowerCase().includes(search.toLowerCase())
    );
    return { ...section, items: filteredItems };
  });

  const hasResults = filteredData.some((section) => section.items.length > 0);

  return (
    <main className="min-h-screen bg-[#00151a] text-white pt-32 pb-24">
      <div className="container mx-auto px-4 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#d4af37] mb-3">
            Help Center
          </p>
          <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-white mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-sm md:text-base text-white/70 leading-relaxed">
            Search our knowledge base for quick answers to common questions.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-xl mb-12 relative">
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-white/40" />
          <input
            type="text"
            placeholder="Search for answers..."
            className="w-full pl-12 pr-5 py-3 rounded-2xl bg-white/10 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#d4af37] transition-all"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* No Results */}
        {!hasResults && (
          <div className="text-center text-white/60 text-sm mb-20">
            No results found. Try different keywords.
          </div>
        )}

        {/* FAQ Categories */}
        <div className="space-y-12 max-w-4xl">
          {filteredData.map((section, sectionIndex) => {
            if (section.items.length === 0) return null;

            const Icon = categoryIcons[section.category];

            return (
              <div key={sectionIndex}>
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-3 text-[#d4af37]">
                  <Icon className="w-5 h-5 text-[#d4af37]" />
                  {section.category}
                </h2>

                <div className="space-y-4">
                  {section.items.map((item, itemIndex) => {
                    const index = `${sectionIndex}-${itemIndex}`;
                    const isOpen = openIndex === index;

                    return (
                      <div
                        key={index}
                        className="rounded-3xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all"
                      >
                        <button
                          onClick={() =>
                            setOpenIndex(isOpen ? null : index)
                          }
                          className="w-full flex items-center justify-between p-6 text-left"
                        >
                          <span className="text-sm font-semibold flex items-center gap-2">
                            <HelpCircle className="w-5 h-5 text-[#d4af37]" />
                            {item.q}
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 text-white/60 transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="px-6 pb-6 text-white/60 text-sm leading-relaxed">
                            {item.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Still Need Help */}
        <div className="mt-20 text-center">
          <h2 className="text-2xl font-serif font-bold mb-3">Still need help?</h2>
          <p className="text-white/60 text-sm mb-6">
            If you couldn’t find the answer you were looking for, our team is here to help.
          </p>

          <a
            href="mailto:info@divinusgratia.co.uk"
            className="inline-block px-8 py-3 rounded-full bg-[#d4af37] text-black font-semibold hover:bg-[#c19b2f] transition-all"
          >
            Contact Support
          </a>
        </div>
      </div>
    </main>
  );
}
