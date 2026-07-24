import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative pt-xl pb-xl md:pt-[100px] md:pb-[100px] overflow-hidden" id="home">
        <div className="max-w-container-max mx-auto px-md grid grid-cols-1 md:grid-cols-12 gap-gutter items-center relative z-10">
          <div className="col-span-1 md:col-span-6 flex flex-col gap-lg z-10">
            <div className="flex items-center gap-base">
              <div className="border border-outline px-sm py-xs rounded-full inline-flex items-center gap-xs bg-surface/80 backdrop-blur-sm shadow-sm">
                <span className="material-symbols-outlined text-primary text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                <span className="font-label-caps text-label-caps text-on-surface uppercase tracking-wider">Licensed &amp; Insured Master Electrician</span>
              </div>
            </div>
            
            <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-background leading-tight">
              Master Electrical Craftsmanship in South Philly <span className="text-primary relative inline-block">Since 1980
                <svg className="absolute -bottom-2 left-0 w-full h-2 text-primary" preserveAspectRatio="none" viewBox="0 0 100 10">
                  <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="2"></path>
                </svg>
              </span>
            </h1>

            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Master electrician Bob Esposito provides safe, precise, and reliable residential and commercial electrical solutions across Philadelphia.
            </p>

            <div className="flex flex-col sm:flex-row gap-sm items-start sm:items-center pt-base">
              <a className="bg-primary text-on-primary px-lg py-3 rounded flex items-center justify-center gap-sm font-label-caps text-label-caps hover:bg-[#003c8f] transition-all shadow-ambient w-full sm:w-auto hover:scale-[1.02]" href="tel:+12672515880">
                <span className="material-symbols-outlined text-[18px]">call</span>
                CALL NOW: (267) 251-5880
              </a>
              <Link className="border-2 border-primary text-primary px-lg py-3 rounded flex items-center justify-center gap-sm font-label-caps text-label-caps hover:bg-primary/5 transition-all w-full sm:w-auto hover:scale-[1.02]" href="/services">
                EXPLORE SERVICES
              </Link>
            </div>

            {/* Quick Stat Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-outline-variant/60 mt-4">
              <div>
                <div className="font-headline-sm text-headline-sm text-primary font-bold">40+</div>
                <div className="font-label-caps text-[11px] text-secondary">Years Experience</div>
              </div>
              <div>
                <div className="font-headline-sm text-headline-sm text-primary font-bold">100%</div>
                <div className="font-label-caps text-[11px] text-secondary">Code Compliant</div>
              </div>
              <div>
                <div className="font-headline-sm text-headline-sm text-primary font-bold">24/7</div>
                <div className="font-label-caps text-[11px] text-secondary">Emergency Response</div>
              </div>
            </div>
          </div>

          <div className="col-span-1 md:col-span-6 relative mt-xl md:mt-0">
            <div className="relative rounded-xl overflow-hidden border border-outline-variant shadow-ambient technical-accent bg-surface-container h-[420px] md:h-[540px] group">
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply z-10 group-hover:bg-transparent transition-all duration-500 pointer-events-none"></div>
              <Image
                alt="A detailed close-up shot of an experienced master electrician working on a complex breaker box."
                src="https://lh3.googleusercontent.com/aida/AP1WRLvAseav4NVUvcaMjEesn7VX7RtymiDQskiz-8heyj-PwfTTmsg3JNhpUJfXqhlO3hBMxgYD0qI0FQ9KwZ225m_5APPCG2CO5JGZwweQiNcjiDKNz0TXJCmz8czkIdj5BL72oB2VvSy0IqmVUGKPHXsoJ6DZGUiAvlW5SxkQ2mE4tP_Vw2BcbLagAbGTthaClrfIspTB2TWsfDkyhtLJLfaC6Z71dBfKtMBekwsPz85Tvfq7mLCV_kkHm76c"
                fill
                className="object-cover filter grayscale-[15%] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                priority
              />
              
              {/* Technical Badge Overlay */}
              <div className="absolute bottom-md left-md bg-surface/90 backdrop-blur border border-outline-variant p-sm rounded-lg z-20 font-label-caps text-label-caps text-on-surface flex items-center gap-sm shadow-md">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                ACTIVE DISPATCH • SOUTH PHILLY
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Services Highlights Bento Grid */}
      <section className="w-full bg-surface-container-low py-xl border-y border-outline-variant">
        <div className="max-w-container-max mx-auto px-md">
          <div className="text-center max-w-2xl mx-auto mb-xl">
            <div className="inline-flex items-center gap-xs border border-outline px-sm py-xs rounded-full mb-xs bg-surface">
              <span className="material-symbols-outlined text-primary text-[16px]">electrical_services</span>
              <span className="font-label-caps text-label-caps text-secondary uppercase">CORE SPECIALTIES</span>
            </div>
            <h2 className="font-headline-md text-headline-md text-on-background mb-xs">Professional Electrical Solutions</h2>
            <p className="font-body-md text-body-md text-secondary">From 200 AMP panel upgrades to full commercial fit-outs, we deliver master-level execution.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {/* Card 1 */}
            <div className="bg-surface border border-outline-variant rounded-xl p-lg flex flex-col justify-between hover:shadow-ambient transition-all duration-300 group hover:-translate-y-1">
              <div>
                <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-md group-hover:bg-primary group-hover:text-on-primary transition-colors">
                  <span className="material-symbols-outlined text-[28px]">power</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-background mb-xs">Panel Upgrades</h3>
                <p className="font-body-md text-body-md text-secondary mb-md">
                  100 &amp; 200 AMP electrical panel upgrades engineered for modern power demands and code compliance.
                </p>
              </div>
              <Link href="/services" className="inline-flex items-center gap-xs font-label-caps text-label-caps text-primary hover:text-primary-fixed-variant transition-colors pt-2 border-t border-outline-variant/50">
                Learn More <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </div>

            {/* Card 2 */}
            <div className="bg-surface border border-outline-variant rounded-xl p-lg flex flex-col justify-between hover:shadow-ambient transition-all duration-300 group hover:-translate-y-1">
              <div>
                <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-md group-hover:bg-primary group-hover:text-on-primary transition-colors">
                  <span className="material-symbols-outlined text-[28px]">home</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-background mb-xs">Residential Wiring</h3>
                <p className="font-body-md text-body-md text-secondary mb-md">
                  Complete interior lighting, outlet installations, ceiling fans, smoke detectors, and historic home rewiring.
                </p>
              </div>
              <Link href="/services" className="inline-flex items-center gap-xs font-label-caps text-label-caps text-primary hover:text-primary-fixed-variant transition-colors pt-2 border-t border-outline-variant/50">
                Learn More <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </div>

            {/* Card 3 */}
            <div className="bg-surface border border-outline-variant rounded-xl p-lg flex flex-col justify-between hover:shadow-ambient transition-all duration-300 group hover:-translate-y-1">
              <div>
                <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-md group-hover:bg-primary group-hover:text-on-primary transition-colors">
                  <span className="material-symbols-outlined text-[28px]">domain</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-background mb-xs">Commercial Upgrades</h3>
                <p className="font-body-md text-body-md text-secondary mb-md">
                  Dedicated circuits, tenant fit-outs, safety inspections, and high-capacity system maintenance for businesses.
                </p>
              </div>
              <Link href="/services" className="inline-flex items-center gap-xs font-label-caps text-label-caps text-primary hover:text-primary-fixed-variant transition-colors pt-2 border-t border-outline-variant/50">
                Learn More <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Callout Section */}
      <section className="max-w-container-max mx-auto px-md py-xl">
        <div className="bg-on-background text-surface-bright rounded-2xl p-lg md:p-xl flex flex-col md:flex-row items-center justify-between gap-lg relative overflow-hidden shadow-2xl">
          <div className="relative z-10 flex flex-col gap-xs max-w-2xl">
            <div className="inline-flex items-center gap-xs text-error mb-xs">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
              <span className="font-label-caps text-label-caps uppercase tracking-wider">24/7 RAPID DISPATCH</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-white">Need Urgent Electrical Repairs?</h3>
            <p className="font-body-md text-[#b0bac6]">
              Power outage, burning odor, or tripping breakers? Speak directly with Master Electrician Bob Esposito for immediate assistance.
            </p>
          </div>
          <a
            href="tel:+12672515880"
            className="relative z-10 bg-error hover:bg-[#990000] text-white px-lg py-3 rounded-lg font-label-caps text-label-caps uppercase tracking-wider flex items-center gap-sm transition-all shadow-lg hover:scale-105 shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]">phone_in_talk</span>
            Call (267) 251-5880
          </a>
        </div>
      </section>
    </div>
  );
}
