import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-on-background full-width bottom border-t border-on-secondary-fixed-variant mt-xl">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg w-full px-md py-xl max-w-container-max mx-auto text-primary-fixed">
        <div className="flex flex-col gap-md">
          <div className="font-headline-sm text-headline-sm text-surface-bright flex items-center gap-xs">
            <span
              className="material-symbols-outlined text-[24px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              bolt
            </span>
            Esposito Electric
          </div>
          <p className="font-body-md text-body-md text-tertiary-fixed-dim max-w-xs">
            Licensed & Insured Master Electrician serving the Philadelphia area
            with technical precision and unwavering reliability.
          </p>
          <div className="mt-auto pt-md border-t border-on-secondary-fixed-variant/50 font-label-caps text-label-caps text-tertiary-fixed-dim">
            © 2024 Esposito Electric. Licensed & Insured. Serving Philadelphia
            Since 1980.
          </div>
        </div>
        <div className="flex flex-col gap-md">
          <h3 className="font-label-caps text-label-caps text-surface-bright tracking-widest">
            SERVICES & AREAS
          </h3>
          <div className="grid grid-cols-2 gap-sm">
            <ul className="flex flex-col gap-sm font-body-md text-body-md">
              <li>
                <Link
                  href="/services"
                  className="text-tertiary-fixed-dim hover:text-surface-bright transition-colors"
                >
                  Residential Services
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-tertiary-fixed-dim hover:text-surface-bright transition-colors"
                >
                  Commercial Upgrades
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-tertiary-fixed-dim hover:text-surface-bright transition-colors"
                >
                  Emergency Repairs
                </Link>
              </li>
            </ul>
            <ul className="flex flex-col gap-sm font-body-md text-body-md">
              <li>
                <Link
                  href="/service-areas"
                  className="text-tertiary-fixed-dim hover:text-surface-bright transition-colors"
                >
                  South Philly Coverage
                </Link>
              </li>
              <li>
                <Link
                  href="/service-areas"
                  className="text-tertiary-fixed-dim hover:text-surface-bright transition-colors"
                >
                  Philadelphia County
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-tertiary-fixed-dim hover:text-surface-bright transition-colors"
                >
                  About Bob
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-md">
          <h3 className="font-label-caps text-label-caps text-surface-bright tracking-widest">
            CONTACT
          </h3>
          <div className="bg-inverse-surface border border-on-secondary-fixed-variant p-sm rounded technical-accent flex flex-col gap-sm">
            <a
              href="tel:+12672515880"
              className="flex items-center gap-sm text-surface-bright hover:text-primary-fixed transition-colors font-body-md text-body-md"
            >
              <span className="material-symbols-outlined text-[20px]">
                phone_in_talk
              </span>
              (267) 251-5880
            </a>
            <div className="flex items-center gap-sm text-tertiary-fixed-dim font-body-md text-body-md">
              <span className="material-symbols-outlined text-[20px]">
                location_on
              </span>
              South Philadelphia, PA
            </div>
            <div className="flex items-center gap-sm text-tertiary-fixed-dim font-body-md text-body-md">
              <span className="material-symbols-outlined text-[20px]">
                schedule
              </span>
              Mon-Fri: 8am - 5pm
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
