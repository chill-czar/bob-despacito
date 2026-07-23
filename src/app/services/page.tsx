import Image from "next/image";
import Link from "next/link";

export default function Services() {
  return (
    <div className="flex-grow flex flex-col items-center w-full bg-[radial-gradient(circle_at_2px_2px,rgba(115,119,133,0.1)_1px,transparent_0)] bg-[size:24px_24px]">
      {/* Page Header Section */}
      <section className="w-full max-w-container-max mx-auto px-md py-xl flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-sm border border-outline px-sm py-xs rounded-full mb-md bg-surface-container-low">
          <span className="material-symbols-outlined text-primary text-[16px]">electric_meter</span>
          <span className="font-label-caps text-label-caps text-secondary">Expert Solutions</span>
        </div>
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background mb-sm">Our Electrical Services</h1>
        <p className="font-body-lg text-body-lg text-secondary max-w-[600px]">Comprehensive residential and commercial electrical solutions delivered with precision and safety by licensed professionals.</p>
      </section>
      
      {/* Services Bento Grid */}
      <section className="w-full max-w-container-max mx-auto px-md pb-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Service 1: Panel Upgrades (Large Card) */}
          <article className="col-span-1 md:col-span-8 bg-surface border border-outline-variant rounded-lg overflow-hidden flex flex-col md:flex-row hover:shadow-ambient transition-shadow duration-300 technical-accent">
            <div className="w-full md:w-1/2 h-64 md:h-auto bg-surface-container relative">
              <Image
                alt="Electrician upgrading a residential breaker panel"
                src="https://lh3.googleusercontent.com/aida/AP1WRLvAseav4NVUvcaMjEesn7VX7RtymiDQskiz-8heyj-PwfTTmsg3JNhpUJfXqhlO3hBMxgYD0qI0FQ9KwZ225m_5APPCG2CO5JGZwweQiNcjiDKNz0TXJCmz8czkIdj5BL72oB2VvSy0IqmVUGKPHXsoJ6DZGUiAvlW5SxkQ2mE4tP_Vw2BcbLagAbGTthaClrfIspTB2TWsfDkyhtLJLfaC6Z71dBfKtMBekwsPz85Tvfq7mLCV_kkHm76c"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-lg flex flex-col justify-center w-full md:w-1/2">
              <div className="flex items-center gap-sm mb-sm text-primary">
                <span className="material-symbols-outlined">power</span>
              </div>
              <h2 className="font-headline-md text-headline-md text-on-background mb-md">Panel Upgrades</h2>
              <p className="font-body-md text-body-md text-secondary mb-md">Modernize your electrical infrastructure with 100 &amp; 200 AMP service upgrades. Ensure your home or business can handle today&apos;s power demands safely and efficiently, reducing the risk of overloads and ensuring code compliance.</p>
              <ul className="space-y-sm mb-lg">
                <li className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-primary text-[20px]">check_box</span>
                  <span className="text-on-surface-variant font-body-md">100 AMP &amp; 200 AMP Service</span>
                </li>
                <li className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-primary text-[20px]">check_box</span>
                  <span className="text-on-surface-variant font-body-md">Code Compliance Updates</span>
                </li>
              </ul>
              <Link className="inline-flex items-center gap-xs font-label-caps text-label-caps text-primary hover:text-primary-fixed-variant transition-colors mt-auto w-fit border-b border-transparent hover:border-primary" href="/contact">
                Request Estimate <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </article>
          
          {/* Service 2: Emergency (Highlight Card) */}
          <article className="col-span-1 md:col-span-4 bg-inverse-surface text-inverse-on-surface border border-outline-variant rounded-lg p-lg flex flex-col hover:shadow-ambient transition-shadow duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-error/10 rounded-bl-full -mr-8 -mt-8"></div>
            <div className="flex items-center gap-sm mb-sm text-error relative z-10">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
              <span className="font-label-caps text-label-caps">24/7 Response</span>
            </div>
            <h2 className="font-headline-sm text-headline-sm text-surface-bright mb-sm relative z-10">Emergency Electrician</h2>
            <p className="font-body-md text-body-md text-surface-variant mb-lg flex-grow relative z-10">Power outages, sparking outlets, or sudden electrical failures? We provide rapid response emergency services to restore safety and power when you need it most.</p>
            <a className="inline-flex items-center justify-center gap-xs bg-error text-on-error px-md py-sm rounded hover:bg-on-error-container transition-colors font-label-caps text-label-caps w-full text-center relative z-10" href="tel:+12672515880">
              <span className="material-symbols-outlined text-[16px]">phone_in_talk</span>
              Call Emergency Line
            </a>
          </article>
          
          {/* Service 3: Residential */}
          <article className="col-span-1 md:col-span-6 bg-surface border border-outline-variant rounded-lg overflow-hidden flex flex-col hover:shadow-ambient transition-shadow duration-300 technical-accent">
            <div className="w-full h-48 bg-surface-container relative border-b border-outline-variant">
              <Image
                alt="Modern residential interior lighting installation"
                src="https://lh3.googleusercontent.com/aida/AP1WRLtWOSsyulNBFCARZl37ULCDipjKY_p5d2E5OPtYBPfCMeDn0hmnpRo1c07GAUR3oFmlxNDSfwktlo1cbvSjUGKj2ni1uh8aZK-Q7KLbXoTReoLeeTbQ9MeiMN89waVWcR64P9YhdJY0HgKMWGKobKR5nmngY9I6iO_dUBaRj_hhfdrmIDUSHjnjygTx3XHCCkTZtJo3aRGMzynFSS1HxwuB7dL2nR2XOxVY4YssVsyCWtfxfIJP8KJ7QE5o"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-lg flex flex-col flex-grow">
              <div className="flex items-center gap-sm mb-sm text-primary">
                <span className="material-symbols-outlined">home</span>
              </div>
              <h2 className="font-headline-sm text-headline-sm text-on-background mb-sm">Residential Electrical</h2>
              <p className="font-body-md text-body-md text-secondary mb-md">From minor repairs to major installations, we keep your home safe and well-lit. We handle all aspects of residential wiring and fixturing.</p>
              <div className="grid grid-cols-2 gap-sm mb-lg mt-auto">
                <div className="flex items-center gap-xs text-sm text-on-surface-variant">
                  <span className="w-1.5 h-1.5 bg-primary rounded-sm"></span> Lighting
                </div>
                <div className="flex items-center gap-xs text-sm text-on-surface-variant">
                  <span className="w-1.5 h-1.5 bg-primary rounded-sm"></span> Receptacles
                </div>
                <div className="flex items-center gap-xs text-sm text-on-surface-variant">
                  <span className="w-1.5 h-1.5 bg-primary rounded-sm"></span> Ceiling Fans
                </div>
                <div className="flex items-center gap-xs text-sm text-on-surface-variant">
                  <span className="w-1.5 h-1.5 bg-primary rounded-sm"></span> Smoke Detectors
                </div>
              </div>
              <Link className="inline-flex items-center gap-xs font-label-caps text-label-caps text-primary hover:text-primary-fixed-variant transition-colors mt-auto w-fit" href="/contact">
                Learn More <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </article>
          
          {/* Service 4: Commercial */}
          <article className="col-span-1 md:col-span-6 bg-surface border border-outline-variant rounded-lg p-lg flex flex-col hover:shadow-ambient transition-shadow duration-300 technical-accent">
            <div className="flex items-center justify-between mb-lg border-b border-outline-variant pb-md">
              <div className="flex items-center gap-sm text-primary">
                <span className="material-symbols-outlined">domain</span>
              </div>
              <div className="border border-outline px-sm py-xs rounded font-label-caps text-label-caps text-secondary text-[10px]">
                B2B SERVICES
              </div>
            </div>
            <h2 className="font-headline-sm text-headline-sm text-on-background mb-sm">Commercial Services</h2>
            <p className="font-body-md text-body-md text-secondary mb-lg">Reliable electrical solutions for businesses, offices, and retail spaces. We understand that downtime costs money, providing efficient service to keep your operations running smoothly.</p>
            <ul className="space-y-sm mb-lg mt-auto border-l border-outline-variant pl-md">
              <li className="flex items-center gap-sm">
                <span className="material-symbols-outlined text-outline text-[16px]">commit</span>
                <span className="text-on-surface-variant font-body-md text-sm">Tenant Fit-Outs</span>
              </li>
              <li className="flex items-center gap-sm">
                <span className="material-symbols-outlined text-outline text-[16px]">commit</span>
                <span className="text-on-surface-variant font-body-md text-sm">Lighting Maintenance</span>
              </li>
              <li className="flex items-center gap-sm">
                <span className="material-symbols-outlined text-outline text-[16px]">commit</span>
                <span className="text-on-surface-variant font-body-md text-sm">Dedicated Circuits</span>
              </li>
            </ul>
            <Link className="inline-flex items-center gap-xs font-label-caps text-label-caps text-primary hover:text-primary-fixed-variant transition-colors w-fit" href="/contact">
              Contact for Commercial <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </article>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="w-full bg-surface-container border-y border-outline-variant py-xl mt-md">
        <div className="max-w-container-max mx-auto px-md flex flex-col md:flex-row items-center justify-between gap-lg">
          <div className="flex-1">
            <h3 className="font-headline-md text-headline-md text-on-background mb-sm">Expert Service for Your Home or Business</h3>
            <p className="font-body-md text-body-md text-secondary">Fully licensed, insured, and ready to handle your next electrical project with technical precision.</p>
          </div>
          <div className="flex-shrink-0">
            <a className="inline-flex items-center justify-center gap-sm bg-primary text-on-primary px-lg py-md rounded hover:bg-[#003882] transition-colors font-headline-sm text-headline-sm shadow-sm" href="tel:+12672515880">
              <span className="material-symbols-outlined">call</span>
              Call Bob: (267) 251-5880
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
