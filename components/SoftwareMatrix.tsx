import React from "react";
import { SOFTWARE_GROUPS } from "@/data/portfolio";

export function SoftwareMatrix() {
  return (
    <section className="py-20 md:py-24 bg-[#151515] text-[#FAF8F4] border-b border-white/10">
      <div className="arch-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-white/15">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF5900] mb-3">
              Digital Toolkit · No Arbitrary Ratings
            </p>
            <h2 className="font-condensed text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-[0.95]">
              Tools That Turn Ideas Into Reality
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-sm text-[#A6A6A6]">
              Software verified directly from portfolio documentation across BIM, parametric modeling, real-time visualization, and print production.
            </p>
          </div>
        </div>

        <div className="mt-10 space-y-8">
          {SOFTWARE_GROUPS.map((group) => (
            <div
              key={group.code}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 pb-8 border-b border-white/10 last:border-b-0 last:pb-0"
            >
              <div className="lg:col-span-4 flex items-baseline gap-3">
                <span className="font-mono text-xs text-[#FF5900]">{group.code}</span>
                <h3 className="font-display text-lg font-medium">{group.category}</h3>
              </div>

              <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {group.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="card-3d-lift group border border-white/15 bg-white/[0.02] hover:border-[#FF5900] hover:bg-[#FF5900]/10 p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-white/50 group-hover:text-[#FF5900] border border-white/15 group-hover:border-[#FF5900]/60 px-2 py-0.5 transition-colors">
                        {tool.abbr}
                      </span>
                      <span className="w-1.5 h-1.5 bg-white/20 group-hover:bg-[#FF5900] transition-colors" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-medium text-[#FAF8F4]">{tool.name}</p>
                      <p className="text-[10px] text-[#A6A6A6] mt-1 leading-snug">{tool.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
