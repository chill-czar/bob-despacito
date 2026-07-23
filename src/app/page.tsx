import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <section className="relative pt-xl pb-xl md:pt-[120px] md:pb-[120px] overflow-hidden" id="home">
      <div className="max-w-container-max mx-auto px-md grid grid-cols-1 md:grid-cols-12 gap-gutter items-center relative z-10">
        <div className="col-span-1 md:col-span-6 flex flex-col gap-lg z-10">
          <div className="flex items-center gap-base">
            <div className="border border-outline px-sm py-xs rounded-sm inline-flex items-center gap-xs bg-surface/80 backdrop-blur-sm">
              <span className="material-symbols-outlined text-primary text-[14px]">verified</span>
              <span className="font-label-caps text-label-caps text-on-surface">LICENSED &amp; INSURED</span>
            </div>
          </div>
          <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-background leading-tight">
            Professional Electrical Services in South Philly <span className="text-primary relative inline-block">Since 1980
              <svg className="absolute -bottom-2 left-0 w-full h-2 text-primary" preserveAspectRatio="none" viewBox="0 0 100 10"><path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="2"></path></svg>
            </span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Master electrician Bob Esposito provides safe, precise, and reliable residential and commercial electrical solutions across Philadelphia.
          </p>
          <div className="flex flex-col sm:flex-row gap-sm items-start sm:items-center pt-base">
            <a className="bg-primary text-on-primary px-lg py-sm rounded flex items-center justify-center gap-sm font-label-caps text-label-caps hover:bg-primary-container transition-colors shadow-ambient w-full sm:w-auto" href="tel:+12672515880">
              <span className="material-symbols-outlined">call</span>
              CALL NOW: (267) 251-5880
            </a>
            <Link className="border-2 border-primary text-primary px-lg py-sm rounded flex items-center justify-center gap-sm font-label-caps text-label-caps hover:bg-primary/5 transition-colors w-full sm:w-auto" href="/services">
              VIEW SERVICES
            </Link>
          </div>
        </div>
        <div className="col-span-1 md:col-span-6 relative mt-xl md:mt-0">
          <div className="relative rounded-lg overflow-hidden border border-outline-variant shadow-ambient technical-accent bg-surface-container h-[400px] md:h-[600px] group">
            <div className="absolute inset-0 bg-primary/10 mix-blend-multiply z-10 group-hover:bg-transparent transition-all duration-500 z-10 pointer-events-none"></div>
            <Image
              alt="A highly detailed close-up shot of an experienced master electrician's hands working meticulously on a complex commercial breaker box."
              src="https://lh3.googleusercontent.com/aida/AP1WRLvAseav4NVUvcaMjEesn7VX7RtymiDQskiz-8heyj-PwfTTmsg3JNhpUJfXqhlO3hBMxgYD0qI0FQ9KwZ225m_5APPCG2CO5JGZwweQiNcjiDKNz0TXJCmz8czkIdj5BL72oB2VvSy0IqmVUGKPHXsoJ6DZGUiAvlW5SxkQ2mE4tP_Vw2BcbLagAbGTthaClrfIspTB2TWsfDkyhtLJLfaC6Z71dBfKtMBekwsPz85Tvfq7mLCV_kkHm76c"
              fill
              className="object-cover filter grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
            />
            {/* Tech overlay elements */}
            <div className="absolute bottom-md left-md bg-surface/90 backdrop-blur border border-outline-variant p-sm rounded z-20 font-label-caps text-label-caps text-on-surface flex items-center gap-sm">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              SYSTEM ACTIVE
            </div>
          </div>
          {/* Circuit decoration */}
          <svg className="absolute -right-lg -top-lg w-32 h-32 text-primary opacity-20 pointer-events-none hidden md:block z-0" viewBox="0 0 100 100">
            <path d="M10,90 L10,50 L50,50 L50,10 L90,10" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2"></path>
            <circle cx="10" cy="90" fill="currentColor" r="3"></circle>
            <circle cx="90" cy="10" fill="currentColor" r="3"></circle>
          </svg>
        </div>
      </div>
    </section>
  );
}
