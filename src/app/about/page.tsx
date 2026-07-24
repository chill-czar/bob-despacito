import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <div className="flex-grow relative z-10 w-full max-w-container-max mx-auto px-md md:px-lg py-xl">
      {/* Hero Section */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-lg items-center mb-xl relative z-10">
        <div className="md:col-span-7 space-y-md">
          <div className="inline-flex items-center gap-sm px-sm py-xs border border-on-secondary-container rounded-full bg-surface/80 backdrop-blur-sm shadow-sm">
            <span className="material-symbols-outlined text-primary text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
            <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Serving Philadelphia Since 1980</span>
          </div>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
            Master Craftsmanship. <br/><span className="text-primary">Local Reliability.</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
            Bob Esposito is a dedicated Licensed Electrician with decades of experience. Deeply rooted in South Philly, Esposito Electric was built on a foundation of long-standing community service, ensuring every home and business is wired for safety and success.
          </p>
          <div className="flex flex-col sm:flex-row gap-md pt-sm">
            <Link href="/contact" className="bg-primary text-on-primary hover:bg-[#003882] transition-all px-lg py-3 rounded-lg font-label-caps text-label-caps uppercase tracking-wider shadow-ambient w-full sm:w-auto text-center hover:scale-105">
              Request Estimate
            </Link>
            <Link href="/services" className="bg-transparent border-2 border-primary text-primary hover:bg-primary/5 transition-all px-lg py-3 rounded-lg font-label-caps text-label-caps uppercase tracking-wider w-full sm:w-auto text-center hover:scale-105">
              View Services
            </Link>
          </div>
        </div>
        <div className="md:col-span-5 relative mt-xl md:mt-0">
          <div className="relative rounded-xl overflow-hidden border border-outline-variant shadow-ambient aspect-square bg-surface-container-high group">
            <Image
              alt="A professional portrait of an experienced master electrician in a workspace."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtRlvbqCuAAN5NH0VowmpTZcW52ZrAuacWkGN2165StUeda-acMaw-mKko1AdXrA9Yok0spltf0MV3xBu22DEcj8ZkivnWk_5MZhjS_BQgfVyEG6dqb287NsOhHyUrTBAsLyIpv7QAKIhAfHz244d22AC1EG8NEc4yRS1Mqi6frDkmpWp3xmLiDyq-TgW-oFTUGz-YZ0dHLXXYYosjk9J5G8rU621LDzSD0zYJl8Xd3PxpqHGguUvvXwS39g0N4CMUsGSyepDNctlR"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-xl"></div>
            {/* Technical Accent */}
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary"></div>
          </div>
          {/* Decorative Badge */}
          <div className="absolute -bottom-md -left-md bg-surface p-md border border-outline-variant rounded-xl shadow-ambient flex items-center gap-sm">
            <span className="material-symbols-outlined text-primary text-[36px]" style={{ fontVariationSettings: "'FILL' 1" }}>electric_bolt</span>
            <div>
              <div className="font-headline-sm text-headline-sm text-on-surface leading-tight">40+</div>
              <div className="font-label-caps text-label-caps text-secondary">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Values (Bento Grid) */}
      <section className="mb-xl relative z-10 pt-xl">
        <div className="text-center mb-lg">
          <h2 className="font-headline-md text-headline-md text-on-surface mb-xs">Professional Core Values</h2>
          <div className="h-1 w-16 bg-primary mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
          {/* Value Card 1 */}
          <div className="bg-surface border border-outline-variant p-lg rounded-xl hover:shadow-ambient transition-all relative overflow-hidden group hover:-translate-y-1">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-outline-variant group-hover:bg-primary transition-colors"></div>
            <span className="material-symbols-outlined text-primary mb-md text-[40px]" style={{ fontVariationSettings: "'FILL' 0" }}>health_and_safety</span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface mb-xs">Uncompromising Safety</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Every circuit, panel, and fixture is installed to exceed local codes. We prioritize the physical safety of your property above all else.
            </p>
          </div>
          {/* Value Card 2 */}
          <div className="bg-surface border border-outline-variant p-lg rounded-xl hover:shadow-ambient transition-all relative overflow-hidden group hover:-translate-y-1">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-outline-variant group-hover:bg-primary transition-colors"></div>
            <span className="material-symbols-outlined text-primary mb-md text-[40px]" style={{ fontVariationSettings: "'FILL' 0" }}>architecture</span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface mb-xs">Quality Workmanship</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Precision engineering meets practical application. Our work is meticulous, cleanly organized, and built for long-term durability.
            </p>
          </div>
          {/* Value Card 3 */}
          <div className="bg-surface border border-outline-variant p-lg rounded-xl hover:shadow-ambient transition-all relative overflow-hidden group hover:-translate-y-1">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-outline-variant group-hover:bg-primary transition-colors"></div>
            <span className="material-symbols-outlined text-primary mb-md text-[40px]" style={{ fontVariationSettings: "'FILL' 0" }}>handshake</span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface mb-xs">Absolute Integrity</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Honest estimates, transparent communication, and a commitment to doing what&apos;s right for the client, every single time.
            </p>
          </div>
        </div>
      </section>

      {/* The Esposito Difference (Asymmetric Layout) */}
      <section className="bg-surface-container-low rounded-2xl p-md md:p-xl border border-outline-variant relative z-10 overflow-hidden mt-xl shadow-sm">
        {/* Background accent */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-xl items-center relative">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface mb-md">The Esposito Difference</h2>
            <div className="space-y-md">
              <div className="flex gap-sm">
                <span className="material-symbols-outlined text-primary shrink-0 text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_box</span>
                <p className="font-body-md text-body-md text-on-surface-variant"><strong>Deep South Philly Roots:</strong> We understand the unique architectural and electrical challenges of historic Philadelphia homes and businesses.</p>
              </div>
              <div className="flex gap-sm">
                <span className="material-symbols-outlined text-primary shrink-0 text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_box</span>
                <p className="font-body-md text-body-md text-on-surface-variant"><strong>Direct Master Oversight:</strong> Bob isn&apos;t just an owner; he oversees the technical quality of every major project, ensuring master-level execution.</p>
              </div>
              <div className="flex gap-sm">
                <span className="material-symbols-outlined text-primary shrink-0 text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_box</span>
                <p className="font-body-md text-body-md text-on-surface-variant"><strong>Established Since 1980:</strong> Over four decades of continuous operation means we stand behind our work, and we aren&apos;t going anywhere.</p>
              </div>
              <div className="flex gap-sm">
                <span className="material-symbols-outlined text-primary shrink-0 text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_box</span>
                <p className="font-body-md text-body-md text-on-surface-variant"><strong>Commercial &amp; Residential Expertise:</strong> Bridging the gap between heavy-duty commercial schematics and refined residential finishing.</p>
              </div>
            </div>
          </div>
          <div className="relative h-[340px] md:h-[420px] border border-outline-variant rounded-xl overflow-hidden bg-surface-container-high mt-lg md:mt-0 shadow-md">
            <Image
              alt="A close-up shot of a highly organized, professional electrical breaker box panel."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0A10mr-l0jvnUkZ-ZfZhaujwK6s0DkolcsVJuGl48jRRchv6SBw_VyRbyGt4sl3_EBLTxVALaJCfFyuDvYWh6XvfexpjYaXa1YTHC4o2ogPPH1PosaBE6mLWl5Xh66pxJhwQuoI4hEzBCCoNkbPDhzj8udFqb-Bfdc7Vik_hOP93liym235oiO4AFa1zzyBOnmA30FC0vfZsNB0tj1twN-pbZQ15ASOtdV-tkDPokmz_qq2EkzlwK23KDD7CfFfmYpFoTcMHAqxx4"
              fill
              className="object-cover"
            />
            {/* Tech Overlay Lines */}
            <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(0,91,211,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(0,91,211,0.5)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
