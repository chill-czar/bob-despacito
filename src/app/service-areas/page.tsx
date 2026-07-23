import React from "react";
import Link from "next/link";

export default function ServiceAreas() {
  return (
    <div className="flex-grow flex flex-col w-full px-md md:px-lg xl:px-xl py-xl max-w-container-max mx-auto gap-xl">
      {/* Header Section */}
      <section className="flex flex-col gap-sm md:gap-md items-start max-w-[800px]">
        <div className="inline-flex items-center gap-xs border border-outline px-sm py-xs rounded bg-surface-container-low">
          <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 0" }}>bolt</span>
          <span className="font-label-caps text-label-caps text-on-surface">LOCAL EXPERTISE</span>
        </div>
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background">
          Service Areas in Philadelphia
        </h1>
        <p className="font-body-lg text-body-lg text-secondary">
          Serving South Philly and Philadelphia County with technical precision and unwavering reliability since 1980.
        </p>
      </section>
      
      {/* Bento Grid Layout */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter w-full">
        {/* Coverage Map / Image */}
        <div className="md:col-span-8 bg-surface-container rounded-xl overflow-hidden border border-outline-variant shadow-[0_12px_24px_rgba(0,91,211,0.08)] relative h-[400px] md:h-[500px]">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBSDcNTQP6gjmDDCpUGa8-zK6QkKj6JcNM3B_ggDf3JEXjdF9KVxjflVFoWZgKYLrk5f22upk8D6c3UnSA5zUXTYjqcjG6ciNPa3jfc9Eov_kFisC3NLhkMulhnbUkNtXWTQjDkfzU1UJ4z9XZ5iEBApRTmY7fTBj7Qxt2qG9u2eSPCGgebC7cgHDbEZuQmrkfgn5PrYp0OG_Ax89lNLTaSgmucvBqkCffjQ2qgXLQN8Rdv0jfS2eZQ3NvYzXqwGGw_ZKZ4WysjIWLO')" }}></div>
          {/* Technical Overlay */}
          <div className="absolute bottom-0 left-0 w-full p-md bg-gradient-to-t from-on-background/80 to-transparent">
            <div className="flex items-center gap-sm text-surface-bright">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
              <span className="font-headline-sm text-headline-sm">South Philly &amp; Beyond</span>
            </div>
          </div>
        </div>
        
        {/* Details Sidebar */}
        <div className="md:col-span-4 flex flex-col gap-md">
          {/* Core Location Card */}
          <div className="bg-surface rounded-xl border border-outline-variant p-md border-l-4 border-l-primary shadow-[0_12px_24px_rgba(0,91,211,0.08)] hover:bg-surface-container-low transition-colors duration-300">
            <h3 className="font-headline-sm text-headline-sm text-on-background mb-sm border-b border-outline-variant pb-xs">Headquarters</h3>
            <div className="flex items-start gap-sm mb-sm">
              <span className="material-symbols-outlined text-primary mt-xs" style={{ fontVariationSettings: "'FILL' 0" }}>business</span>
              <div>
                <p className="font-body-md text-body-md text-on-surface">2118 S. Front Street</p>
                <p className="font-body-md text-body-md text-on-surface">Philadelphia, PA 19148</p>
              </div>
            </div>
            <div className="bg-primary-container/10 p-sm rounded border border-primary/20">
              <p className="font-label-caps text-label-caps text-primary">Coverage Radius</p>
              <p className="font-body-md text-body-md text-on-surface mt-xs">Fast dispatch within a 5-10 mile radius.</p>
            </div>
          </div>
          
          {/* Zip Codes Card */}
          <div className="bg-surface rounded-xl border border-outline-variant p-md flex-grow shadow-[0_12px_24px_rgba(0,91,211,0.08)]">
            <h3 className="font-headline-sm text-headline-sm text-on-background mb-sm border-b border-outline-variant pb-xs">Primary Zip Codes</h3>
            <ul className="flex flex-wrap gap-sm">
              <li className="bg-surface-container px-sm py-xs rounded border border-outline-variant font-label-caps text-label-caps text-on-surface-variant flex items-center gap-xs">
                <span className="material-symbols-outlined text-primary text-[16px]" style={{ fontVariationSettings: "'FILL' 0" }}>fiber_manual_record</span> 19148
              </li>
              <li className="bg-surface-container px-sm py-xs rounded border border-outline-variant font-label-caps text-label-caps text-on-surface-variant flex items-center gap-xs">
                <span className="material-symbols-outlined text-primary text-[16px]" style={{ fontVariationSettings: "'FILL' 0" }}>fiber_manual_record</span> 19147
              </li>
              <li className="bg-surface-container px-sm py-xs rounded border border-outline-variant font-label-caps text-label-caps text-on-surface-variant flex items-center gap-xs">
                <span className="material-symbols-outlined text-primary text-[16px]" style={{ fontVariationSettings: "'FILL' 0" }}>fiber_manual_record</span> 19146
              </li>
              <li className="bg-surface-container px-sm py-xs rounded border border-outline-variant font-label-caps text-label-caps text-on-surface-variant flex items-center gap-xs">
                <span className="material-symbols-outlined text-primary text-[16px]" style={{ fontVariationSettings: "'FILL' 0" }}>fiber_manual_record</span> 19145
              </li>
            </ul>
            <p className="font-body-md text-body-md text-secondary mt-md italic">
              Not in these zones? Contact us to confirm availability in your Philadelphia County neighborhood.
            </p>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="bg-on-background text-surface-bright rounded-xl p-lg md:p-xl flex flex-col md:flex-row items-center justify-between gap-md relative overflow-hidden mt-md">
        {/* Subtle background pattern for technical feel */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,#e9ecef_1px,transparent_1px),radial-gradient(circle,#e9ecef_1px,transparent_1px)] bg-[size:32px_32px] bg-[position:0_0,16px_16px]"></div>
        <div className="relative z-10 flex flex-col gap-sm max-w-2xl">
          <h2 className="font-headline-md text-headline-md">Local Service You Can Count On</h2>
          <p className="font-body-lg text-body-lg text-secondary-fixed-dim">Need emergency repairs or commercial upgrades? Our licensed master electricians are ready to deploy to your location.</p>
        </div>
        <Link href="/contact" className="relative z-10 bg-primary text-on-primary font-label-caps text-label-caps px-lg py-sm rounded hover:bg-primary/90 transition-colors shadow-lg whitespace-nowrap flex items-center gap-sm">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>call</span>
          Request Estimate
        </Link>
      </section>
    </div>
  );
}
