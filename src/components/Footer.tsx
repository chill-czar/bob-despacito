import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-[#10171d] text-surface-bright border-t border-[#232d37] mt-xl overflow-hidden">
      {/* Top Electric Accent Line */}
      <div className="h-1 w-full bg-gradient-to-r from-primary via-[#0070f3] to-primary"></div>

      {/* Main Footer Container */}
      <div className="max-w-container-max mx-auto px-md py-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Brand & Credibility Column (5 cols) */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center text-primary shadow-[0_0_15px_rgba(0,91,211,0.3)]">
                <span
                  className="material-symbols-outlined text-[24px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  bolt
                </span>
              </div>
              <span className="font-headline-md text-headline-md text-white font-extrabold tracking-tight">
                Esposito Electric
              </span>
            </div>

            <p className="font-body-md text-[#a0aab5] max-w-2xl leading-relaxed">
              Licensed &amp; Insured Master Electrician serving Philadelphia with 
              uncompromising safety, master-level craftsmanship, and technical precision since 1980.
            </p>

            {/* Credibility Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#1a232c] border border-[#2d3947] font-label-caps text-[11px] text-primary-fixed uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Est. 1980
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#1a232c] border border-[#2d3947] font-label-caps text-[11px] text-[#c0c8d4] uppercase tracking-wider">
                <span className="material-symbols-outlined text-[14px] text-primary">verified</span>
                Licensed &amp; Insured
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#1a232c] border border-[#2d3947] font-label-caps text-[11px] text-[#c0c8d4] uppercase tracking-wider">
                PA Master Electrician
              </span>
            </div>
          </div>

          {/* Navigation Links (4 cols) */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6">
            {/* Column 1: Services */}
            <div className="flex flex-col gap-4">
              <h4 className="font-label-caps text-xs text-primary-fixed uppercase tracking-widest font-semibold border-b border-[#232d37] pb-2">
                Services
              </h4>
              <ul className="flex flex-col gap-2.5 font-body-md text-sm">
                <li>
                  <Link
                    href="/services"
                    className="group flex items-center gap-1.5 text-[#b0bac6] hover:text-white transition-colors duration-200"
                  >
                    <span className="material-symbols-outlined text-[14px] text-primary/60 group-hover:text-primary group-hover:translate-x-0.5 transition-all">chevron_right</span>
                    Panel Upgrades
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="group flex items-center gap-1.5 text-[#b0bac6] hover:text-white transition-colors duration-200"
                  >
                    <span className="material-symbols-outlined text-[14px] text-primary/60 group-hover:text-primary group-hover:translate-x-0.5 transition-all">chevron_right</span>
                    Residential Wiring
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="group flex items-center gap-1.5 text-[#b0bac6] hover:text-white transition-colors duration-200"
                  >
                    <span className="material-symbols-outlined text-[14px] text-primary/60 group-hover:text-primary group-hover:translate-x-0.5 transition-all">chevron_right</span>
                    Commercial Fit-Outs
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="group flex items-center gap-1.5 text-[#b0bac6] hover:text-white transition-colors duration-200"
                  >
                    <span className="material-symbols-outlined text-[14px] text-primary/60 group-hover:text-primary group-hover:translate-x-0.5 transition-all">chevron_right</span>
                    Emergency Service
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Navigation */}
            <div className="flex flex-col gap-4">
              <h4 className="font-label-caps text-xs text-primary-fixed uppercase tracking-widest font-semibold border-b border-[#232d37] pb-2">
                Explore
              </h4>
              <ul className="flex flex-col gap-2.5 font-body-md text-sm">
                <li>
                  <Link
                    href="/"
                    className="group flex items-center gap-1.5 text-[#b0bac6] hover:text-white transition-colors duration-200"
                  >
                    <span className="material-symbols-outlined text-[14px] text-primary/60 group-hover:text-primary group-hover:translate-x-0.5 transition-all">chevron_right</span>
                    Home Page
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="group flex items-center gap-1.5 text-[#b0bac6] hover:text-white transition-colors duration-200"
                  >
                    <span className="material-symbols-outlined text-[14px] text-primary/60 group-hover:text-primary group-hover:translate-x-0.5 transition-all">chevron_right</span>
                    About Bob
                  </Link>
                </li>
                <li>
                  <Link
                    href="/service-areas"
                    className="group flex items-center gap-1.5 text-[#b0bac6] hover:text-white transition-colors duration-200"
                  >
                    <span className="material-symbols-outlined text-[14px] text-primary/60 group-hover:text-primary group-hover:translate-x-0.5 transition-all">chevron_right</span>
                    Service Areas
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="group flex items-center gap-1.5 text-[#b0bac6] hover:text-white transition-colors duration-200"
                  >
                    <span className="material-symbols-outlined text-[14px] text-primary/60 group-hover:text-primary group-hover:translate-x-0.5 transition-all">chevron_right</span>
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Quick Contact & Action Card (3 cols) */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="font-label-caps text-xs text-primary-fixed uppercase tracking-widest font-semibold border-b border-[#232d37] pb-2">
              Direct Contact
            </h4>
            
            <div className="bg-[#182129] border border-[#2a3644] rounded-lg p-4 flex flex-col gap-3 shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all pointer-events-none"></div>

              <a
                href="tel:+12672515880"
                className="w-full bg-primary hover:bg-[#0050be] text-white px-4 py-2.5 rounded font-label-caps text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200 shadow-md hover:shadow-primary/30"
              >
                <span className="material-symbols-outlined text-[18px]">phone_in_talk</span>
                (267) 251-5880
              </a>

              <div className="space-y-2 pt-1 font-body-md text-xs text-[#a0aab5]">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-primary">location_on</span>
                  <span>2118 S. Front St, Philadelphia, PA</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-primary">schedule</span>
                  <span>Mon - Fri: 8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-emerald-400">electrical_services</span>
                  <span className="text-emerald-400 font-medium">24/7 Emergency Dispatch</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar Divider */}
        <div className="mt-12 pt-6 border-t border-[#202933] flex flex-col md:flex-row items-center justify-between gap-4 font-body-md text-xs text-[#808b98]">
          <div className="flex flex-wrap items-center gap-4 text-center md:text-left">
            <span>© {new Date().getFullYear()} Esposito Electric. All rights reserved.</span>
            <span className="hidden md:inline text-[#354250]">•</span>
            <span>South Philadelphia, PA</span>
          </div>

          <div className="flex items-center gap-6 font-label-caps text-[11px] text-[#a0aab5]">
            <Link href="/contact" className="hover:text-white transition-colors">
              Request Estimate
            </Link>
            <span className="text-[#354250]">•</span>
            <Link href="/service-areas" className="hover:text-white transition-colors">
              Philadelphia County
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
