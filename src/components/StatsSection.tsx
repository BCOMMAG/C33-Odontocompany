"use client";

import { useRef } from "react";
import { CLINIC_DATA } from "@/data/clinic";
import { Award, Star, Users, Smile } from "lucide-react";
import { GeometricLines } from "@/components/ui/GeometricLines";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      const cards = sectionRef.current.querySelectorAll(".stat-card");
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 24, scale: 0.98 },
          {
            y: 0,
            scale: 1,
            stagger: 0.1,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  const icons = [
    <Award key="0" className="h-6 w-6 text-[#1B5E20] dark:text-[#4AB426]" />,
    <Star key="1" className="h-6 w-6 text-amber-500 fill-amber-500" />,
    <Smile key="2" className="h-6 w-6 text-[#1B5E20] dark:text-[#4AB426]" />,
    <Users key="3" className="h-6 w-6 text-[#1B5E20] dark:text-[#4AB426]" />,
  ];

  return (
    <section
      ref={sectionRef}
      className="relative border-y border-[#E2E8F0] bg-[#F4F7F5] py-14 sm:py-18 transition-colors duration-300 dark:border-[#4AB426]/15 dark:bg-[#121614] overflow-hidden"
    >
      <GeometricLines variant="pillars" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {CLINIC_DATA.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className="stat-card flex flex-col items-center justify-center rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 text-center shadow-xs transition-all duration-300 hover:border-[#4AB426] hover-lift dark:border-[#4AB426]/20 dark:bg-[#181C1A]"
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F7F5] dark:bg-[#1F2421] border border-[#E2E8F0]/70 dark:border-[#4AB426]/15">
                {icons[idx]}
              </div>
              <span className="font-heading text-3xl font-bold tracking-tight text-[#181C1A] sm:text-4xl dark:text-[#FFFFFF]">
                {stat.value}
              </span>
              <p className="mt-1 font-body text-xs font-medium text-[#4A5568] sm:text-sm dark:text-[#CBD5E1]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
