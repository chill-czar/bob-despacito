import React from "react";

export default function Contact() {
  return (
    <div className="flex-grow w-full max-w-container-max mx-auto px-md py-xl md:py-[120px] relative">

      
      {/* Header Section */}
      <div className="mb-xl text-center md:text-left relative z-10">
        <div className="inline-flex items-center gap-xs px-3 py-1 border border-outline rounded-full text-secondary mb-md bg-surface-container-low">
          <span className="material-symbols-outlined text-[14px]">history</span>
          <span className="font-label-caps text-label-caps uppercase">Licensed Electrician Since 1980</span>
        </div>
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background mb-sm">Contact Bob Esposito</h1>
        <p className="font-body-lg text-body-lg text-secondary max-w-2xl">Professional, safe, and reliable electrical services for Philadelphia. Get in touch for estimates or emergency repairs.</p>
      </div>
      
      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter relative z-10">
        {/* Primary Contact Card (Spans 8 columns on desktop) */}
        <div className="md:col-span-8 bg-white/95 dark:bg-surface-container-high/95 backdrop-blur-[10px] border border-outline-variant shadow-[0_12px_24px_rgba(0,91,211,0.04)] rounded-xl p-lg border-l-4 border-l-primary relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
          {/* Abstract blueprint decoration */}
          <div className="absolute right-[-10%] top-[-10%] opacity-5 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
            <span className="material-symbols-outlined text-[300px] text-primary">engineering</span>
          </div>
          <h2 className="font-headline-sm text-headline-sm text-on-surface mb-lg border-b border-outline-variant pb-xs inline-block">Direct Line</h2>
          <div className="space-y-lg relative z-10">
            {/* Phone */}
            <div className="flex items-start gap-md">
              <div className="bg-surface-container rounded p-sm text-primary flex-shrink-0">
                <span className="material-symbols-outlined text-[28px]">phone_in_talk</span>
              </div>
              <div>
                <p className="font-label-caps text-label-caps text-secondary uppercase mb-xs">Primary Phone</p>
                <a className="font-headline-md text-headline-md text-primary hover:text-on-primary-fixed-variant transition-colors block" href="tel:+12672515880">+1 (267) 251-5880</a>
                <p className="font-body-md text-body-md text-secondary mt-xs">Call today for professional electrical service.</p>
              </div>
            </div>
            {/* Email */}
            <div className="flex items-start gap-md">
              <div className="bg-surface-container rounded p-sm text-primary flex-shrink-0">
                <span className="material-symbols-outlined text-[28px]">mail</span>
              </div>
              <div>
                <p className="font-label-caps text-label-caps text-secondary uppercase mb-xs">Email Address</p>
                <a className="font-body-lg text-body-lg text-on-surface hover:text-primary transition-colors block" href="mailto:bob.esposito1@gmail.com">bob.esposito1@gmail.com</a>
              </div>
            </div>
            {/* Address */}
            <div className="flex items-start gap-md">
              <div className="bg-surface-container rounded p-sm text-primary flex-shrink-0">
                <span className="material-symbols-outlined text-[28px]">location_on</span>
              </div>
              <div>
                <p className="font-label-caps text-label-caps text-secondary uppercase mb-xs">Base of Operations</p>
                <p className="font-body-lg text-body-lg text-on-surface">2118 S. Front Street<br/>Philadelphia, PA 19148</p>
              </div>
            </div>
          </div>
          <div className="mt-xl pt-md border-t border-outline-variant flex flex-col sm:flex-row gap-sm items-center">
            <a className="w-full sm:w-auto text-center bg-primary text-on-primary px-xl py-3 rounded font-label-caps text-label-caps uppercase hover:bg-on-primary-fixed-variant transition-colors shadow-[0_12px_24px_rgba(0,91,211,0.08)]" href="tel:+12672515880">Call For Service</a>
          </div>
        </div>
        
        {/* Secondary Info Column (Spans 4 columns) */}
        <div className="md:col-span-4 flex flex-col gap-gutter">
          {/* Business Hours Card */}
          <div className="bg-white/95 dark:bg-surface-container-high/95 backdrop-blur-[10px] border border-outline-variant shadow-[0_12px_24px_rgba(0,91,211,0.04)] rounded-xl p-md flex-grow">
            <div className="flex items-center gap-xs mb-md text-primary">
              <span className="material-symbols-outlined">schedule</span>
              <h3 className="font-label-caps text-label-caps uppercase font-bold">Business Hours</h3>
            </div>
            <ul className="space-y-sm font-body-md text-body-md">
              <li className="flex justify-between items-center py-2 border-b border-outline-variant border-dashed">
                <span className="text-on-surface">Monday</span>
                <span className="text-secondary font-mono">08:00 - 18:00</span>
              </li>
              <li className="flex justify-between items-center py-2 border-b border-outline-variant border-dashed">
                <span className="text-on-surface">Tuesday</span>
                <span className="text-secondary font-mono">08:00 - 18:00</span>
              </li>
              <li className="flex justify-between items-center py-2 border-b border-outline-variant border-dashed">
                <span className="text-on-surface">Wednesday</span>
                <span className="text-secondary font-mono">08:00 - 18:00</span>
              </li>
              <li className="flex justify-between items-center py-2 border-b border-outline-variant border-dashed">
                <span className="text-on-surface">Thursday</span>
                <span className="text-secondary font-mono">08:00 - 18:00</span>
              </li>
              <li className="flex justify-between items-center py-2 border-b border-outline-variant border-dashed">
                <span className="text-on-surface">Friday</span>
                <span className="text-secondary font-mono">08:00 - 18:00</span>
              </li>
              <li className="flex justify-between items-center py-2 border-b border-outline-variant border-dashed">
                <span className="text-on-surface">Saturday</span>
                <span className="text-secondary font-mono">08:00 - 18:00</span>
              </li>
              <li className="flex justify-between items-center py-2">
                <span className="text-on-surface">Sunday</span>
                <span className="text-error font-medium">Closed</span>
              </li>
            </ul>
          </div>
          
          {/* Payments Card */}
          <div className="bg-surface-container-low backdrop-blur-[10px] border border-outline-variant shadow-[0_12px_24px_rgba(0,91,211,0.04)] rounded-xl p-md">
            <div className="flex items-center gap-xs mb-sm text-on-surface">
              <span className="material-symbols-outlined">payments</span>
              <h3 className="font-label-caps text-label-caps uppercase font-bold">Accepted Payments</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="bg-surface px-3 py-1 rounded border border-outline-variant text-sm font-medium text-secondary">Cash</span>
              <span className="bg-surface px-3 py-1 rounded border border-outline-variant text-sm font-medium text-secondary">Check</span>
              <span className="bg-surface px-3 py-1 rounded border border-outline-variant text-sm font-medium text-secondary">Venmo</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Map Visual Placeholder */}
      <div className="mt-xl h-[400px] w-full rounded-xl overflow-hidden relative border border-outline-variant shadow-sm grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
        <div className="bg-cover bg-center w-full h-full" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDMBrWw07n6KR5DPnmoCGVOmvxM8n9lFChtf6F35wX_iRcukeLdDjW431rBcmKZ_j9yqCeksaUhIPw1RaqpXGy76H-qsbE10IUmHzyrllvTOhRgW-a2E8wbUybWhUUxYtQsXVHJcXcH71ADHI4lVb0Rz4wSfUJfd5ZgOVsxXtu2go5BZBbUdqlduFY4FE6_rjIelBz8KILSZcJYSoy3gByD8SU-3ZEF9Q2FuuHisnDrB1VnFtCNUJ9zm_t05SAALWHdKCYtk4TlgaQF')" }}></div>
        {/* Map Overlay UI */}
        <div className="absolute bottom-md left-md bg-surface p-sm rounded shadow-sm border border-outline-variant flex items-center gap-sm">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
          <span className="font-label-caps text-label-caps text-on-surface uppercase">Service Area: Philadelphia County</span>
        </div>
      </div>
    </div>
  );
}
