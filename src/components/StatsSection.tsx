"use client";

import { useEffect, useRef } from "react";
import { CLINIC_DATA } from "@/data/clinic";
import { Award, Star, Users, Smile } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".stat-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 30,
        stagger: 0.15,
        duration: 0.8,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const icons = [
    <Award key="0" className="h-6 w-6 text-[#1B5E20] dark:text-[#4AB426]" />,
    <Star key="1" className="h-6 w-6 text-amber-500 fill-amber-500" />,
    <Smile key="2" className="h-6 w-6 text-[#1B5E20] dark:text-[#4AB426]" />,
    <Users key="3" className="h-6 w-6 text-[#1B5E20] dark:text-[#4AB426]" />,
  ];

  return (
    <section
      ref={sectionRef}
      className="border-y border-gray-200/80 bg-[#F4F7F5] py-14 transition-colors duration-300 dark:border-white/10 dark:bg-[#121614]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {CLINIC_DATA.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className="stat-card flex flex-col items-center justify-center rounded-2xl border border-gray-200/80 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:shadow-md dark:border-white/10 dark:bg-[#181C1A]"
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F7F5] dark:bg-white/5">
                {icons[idx]}
              </div>
              <span className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
                {stat.value}
              </span>
              <p className="mt-1 text-xs font-medium text-gray-600 sm:text-sm dark:text-gray-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
