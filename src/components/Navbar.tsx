"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Service Areas", href: "/service-areas" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* TopNavBar */}
      <nav
        id="main-nav"
        className={`bg-surface dark:bg-on-background docked full-width top-0 sticky border-b border-outline-variant dark:border-on-surface-variant z-50 transition-all duration-300 ${
          isScrolled ? "shadow-ambient" : "shadow-sm"
        }`}
      >
        <div className="flex justify-between items-center w-full px-md py-sm max-w-container-max mx-auto">
          <div className="flex items-center gap-sm">
            <span
              className="material-symbols-outlined text-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              bolt
            </span>
            <Link
              href="/"
              className="font-headline-sm text-headline-sm font-extrabold text-on-surface dark:text-surface-bright tracking-tight"
            >
              Esposito Electric
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-md">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`font-label-caps text-label-caps px-2 py-1 transition-all rounded ${
                    isActive
                      ? "text-primary dark:text-primary-fixed font-bold border-b-2 border-primary dark:border-primary-fixed rounded-none"
                      : "text-secondary dark:text-secondary-fixed-dim hover:text-primary dark:hover:text-primary-fixed hover:bg-primary-container/10 dark:hover:bg-primary-container/20"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
          <div className="flex items-center gap-sm">
            <a
              href="tel:+12672515880"
              className="hidden md:inline-flex bg-on-surface text-on-primary px-sm py-base rounded font-label-caps text-label-caps items-center gap-xs hover:bg-on-surface-variant transition-colors hover:scale-95 duration-150 ease-in-out"
            >
              <span className="material-symbols-outlined text-[16px]">call</span>
              Call Now
            </a>
            <button
              id="mobile-menu-btn"
              className="md:hidden text-on-surface p-base"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className="material-symbols-outlined">
                {menuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 bg-surface z-40 flex-col pt-[80px] px-md pb-xl ${
          menuOpen ? "flex" : "hidden"
        }`}
      >
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              className={`py-md border-b border-outline-variant font-headline-sm text-headline-sm ${
                isActive ? "text-primary font-bold" : "text-on-surface"
              }`}
            >
              {link.name}
            </Link>
          );
        })}
        <a
          href="tel:+12672515880"
          className="mt-lg bg-primary text-on-primary p-sm text-center rounded font-label-caps text-label-caps"
        >
          Call Now: +12672515880
        </a>
      </div>
    </>
  );
}
