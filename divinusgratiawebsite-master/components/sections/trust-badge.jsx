import React from "react";
import { ShieldCheck, CheckCircle, Clock, Sparkles } from "lucide-react";

const TrustBadges = () => {
  const badges = [
    {
      icon: <ShieldCheck className="w-6 h-6 md:w-8 md:h-8" />,
      label: "Insured",
    },
    { icon: <Clock className="w-6 h-6 md:w-8 md:h-8" />, label: "Unbeatable Price" },
    {
      icon: <Sparkles className="w-6 h-6 md:w-8 md:h-8" />,
      label: "Eco-Friendly Products",
    },
  ];

  return (
    <section className="w-full bg-[#FDFDF2] py-8 md:py-12 border-y border-gray-100 overflow-hidden flex justify-center items-center">
      <div className="w-[80%] px-4 md:px-12">
        {/* Single Row with increased gap and size */}
        <div className="flex flex-row items-center justify-between md:justify-center gap-4 md:gap-14">
          {badges.map((badge, index) => (
            <React.Fragment key={index}>
              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 group transition-transform duration-300 hover:-translate-y-1">
                {/* Larger Icon Container */}
                <div className="text-teal-700 bg-teal-50 p-2.5 md:p-4 rounded-full group-hover:bg-teal-600 group-hover:text-white transition-all duration-300 shrink-0 shadow-sm group-hover:shadow-md">
                  {badge.icon}
                </div>

                {/* Larger Text Label */}
                <span className="text-[11px] md:text-[16px] font-extrabold text-gray-800 uppercase tracking-widest whitespace-nowrap">
                  {badge.label}
                </span>
              </div>

              {/* Robust Divider for Desktop */}
              {index !== badges.length - 1 && (
                <div className="hidden lg:block h-12 w-0.5 bg-gray-200/60 self-center" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
