// components/ProcessLoop.tsx
"use client";
import React from "react";

function StepBlock({
  n, title, desc, align = "left",
}: { n:number; title:string; desc:string; align?: "left"|"center"|"right" }) {
  const alignCls = align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left";
  return (
    <div className={`relative ${alignCls} rounded-xl bg-white/95 p-4 md:p-5 shadow-sm`}>
      <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-1">{title}</h3>
      <p className="text-slate-600 text-sm md:text-base leading-relaxed">{desc}</p>
      <div className="mt-3 inline-flex md:hidden items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 text-white font-bold">{n}</div>
    </div>
  );
}

export default function ProcessLoop() {
  return (
    <section className="bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 text-center mb-10 md:mb-14">
          Our Development Process
        </h2>

        <div className="relative isolate">
          {/* loop background */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <svg viewBox="0 0 1200 520" className="w-full h-[520px] mx-auto">
              <defs>
                <linearGradient id="gDark" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#0b1220" />
                  <stop offset="50%" stopColor="#0e1526" />
                  <stop offset="100%" stopColor="#0b1220" />
                </linearGradient>
                <linearGradient id="gCyan" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#08d1c7" />
                  <stop offset="100%" stopColor="#0a66a3" />
                </linearGradient>
              </defs>
              <rect x="120" y="120" width="960" height="280" rx="180" ry="180"
                fill="none" stroke="url(#gDark)" strokeWidth="72" strokeLinecap="round" />
              <rect x="120" y="120" width="960" height="280" rx="180" ry="180"
                fill="none" stroke="url(#gCyan)" strokeWidth="72"
                strokeDasharray="520 240 420 240" strokeDashoffset="60"
                strokeLinecap="round" opacity="0.9" />
            </svg>
          </div>

          {/* badges */}
          <div className="absolute inset-0 -z-0 hidden md:block">
            {[
              { n: 1, cls: "top-[86px] left-1/2 -translate-x-1/2" },
              { n: 2, cls: "top-1/2 -translate-y-1/2 right-[26px]" },
              { n: 3, cls: "bottom-[102px] right-1/2 translate-x-1/2" },
              { n: 4, cls: "bottom-[98px] left-1/2 -translate-x-1/2" },
              { n: 5, cls: "top-1/2 -translate-y-1/2 left-[26px]" },
              { n: 6, cls: "top-[86px] left-[31%] -translate-x-1/2" },
            ].map(b => (
              <div key={b.n}
                className={`absolute z-10 flex h-12 w-12 items-center justify-center rounded-full text-white font-bold shadow-xl bg-gradient-to-br from-cyan-400 to-blue-600 ${b.cls}`}>
                {b.n}
              </div>
            ))}
          </div>

          {/* text columns */}
          <div className="relative z-20 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
            <div className="space-y-8 md:pt-10">
              <StepBlock n={6} title="Post-Launch Support & Maintenance"
                desc="After launch, we offer ongoing maintenance and support services to keep your website updated, secure, and running efficiently. We regularly monitor performance and provide enhancements as needed." />
              <StepBlock n={5} title="Launch & Deployment"
                desc="After final approvals, we deploy the website to the live environment. Our team ensures smooth migration and scaling for minimal downtime and a successful launch." />
            </div>

            <div className="space-y-8">
              <StepBlock n={1} title="Discovery & Planning"
                desc="We begin by understanding your business, goals, and target audience. Through collaborative discussions, we define project requirements, timelines, and resources to create a roadmap for success."
                align="center" />
              <StepBlock n={4} title="Testing & Quality Assurance"
                desc="Our team rigorously tests the website across multiple devices and browsers to ensure optimal functionality. We address bugs, fix issues, and ensure the site performs flawlessly under all conditions."
                align="center" />
            </div>

            <div className="space-y-8 md:pt-10">
              <StepBlock n={2} title="Design & Prototyping"
                desc="Our design team creates wireframes and prototypes that reflect the user journey and interface flow. We focus on ensuring intuitive navigation and visually appealing design to engage users from the first interaction."
                align="right" />
              <StepBlock n={3} title="Development & Coding"
                desc="Once designs are approved, we start building the website using the latest technologies and frameworks like React, Node.js, and Laravel. We ensure the website is responsive, secure, and high-performance."
                align="right" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
