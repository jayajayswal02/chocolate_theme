"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Menu, Sparkles, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/birthdayData";

export function Navbar() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState(
    pathname === "/livestream" ? "livestream" : "home"
  );
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (pathname === "/livestream") {
      const timer = window.setTimeout(() => setActiveId("livestream"), 0);
      return () => window.clearTimeout(timer);
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const sectionItems = NAV_ITEMS.filter((item) => !item.isRoute);
      const offsets = sectionItems.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, distance: Number.POSITIVE_INFINITY };
        const rect = el.getBoundingClientRect();
        return { id: item.id, distance: Math.abs(rect.top - 120) };
      });

      offsets.sort((a, b) => a.distance - b.distance);
      if (offsets[0] && offsets[0].distance < Number.POSITIVE_INFINITY) {
        setActiveId(offsets[0].id);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    id: string,
    isRoute?: boolean
  ) => {
    setMobileOpen(false);
    if (isRoute) {
      setActiveId(id);
      return;
    }

    // Smooth scroll directly when already on "/"
    if (pathname === "/") {
      e.preventDefault();
      setActiveId(id);
      const target = document.getElementById(id);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-3.5">
      <div
        className={`mx-auto flex max-w-[1360px] items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? "border border-[#E7B75B]/35 bg-[#2B160F]/92 shadow-[0_14px_40px_rgba(24,10,5,0.45)] backdrop-blur-xl"
            : "border border-[#E7B75B]/25 bg-[#2B160F]/82 shadow-[0_10px_30px_rgba(24,10,5,0.28)] backdrop-blur-md"
        }`}
      >
        {/* Brand Logo (Left) */}
        <Link
          href="/#home"
          onClick={(e) => handleLinkClick(e, "/#home", "home")}
          className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7B75B]/45 bg-gradient-to-br from-[#6F3E27] to-[#2B160F] text-[#E7B75B] shadow-inner transition-transform duration-300 group-hover:scale-105">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <span className="font-display block whitespace-nowrap text-sm font-semibold tracking-wide text-[#FFF1D6] sm:text-base">
              Atelier Chocolat
            </span>
            <span className="block whitespace-nowrap text-[10px] uppercase tracking-[0.2em] text-[#E7B75B]/85">
              Birthday Celebration
            </span>
          </div>
        </Link>

        {/* Center Navlinks (Desktop) */}
        <nav aria-label="Main Navigation" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={(e) =>
                      handleLinkClick(e, item.href, item.id, item.isRoute)
                    }
                    className={`relative flex flex-col items-center whitespace-nowrap rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? "text-[#E7B75B]"
                        : "text-[#FFF1D6]/85 hover:text-[#E7B75B]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-xl border border-[#E7B75B]/35 bg-[#6F3E27]/55"
                      />
                    )}
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="mt-0.5 h-1 w-1 rounded-full bg-[#E7B75B]" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Actions: RSVP Now + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/#rsvp"
            onClick={(e) => handleLinkClick(e, "/#rsvp", "rsvp")}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#FFF1D6]/35 bg-gradient-to-r from-[#C58A4A] via-[#E7B75B] to-[#C58A4A] px-3.5 py-2 text-xs font-bold text-[#2B160F] shadow-md transition hover:brightness-105 sm:px-4"
          >
            <Heart className="h-3.5 w-3.5 fill-[#2B160F]" />
            <span>RSVP Now</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close Menu" : "Open Menu"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#E7B75B]/35 bg-[#40251B]/80 text-[#FFF1D6] transition hover:border-[#E7B75B] xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-2 max-h-[75vh] max-w-[1360px] overflow-y-auto rounded-2xl border border-[#E7B75B]/30 bg-[#2B160F]/96 p-3 shadow-2xl backdrop-blur-xl xl:hidden"
          >
            <div className="grid gap-1 sm:grid-cols-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={(e) =>
                      handleLinkClick(e, item.href, item.id, item.isRoute)
                    }
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "border border-[#E7B75B]/45 bg-[#6F3E27]/65 text-[#FFF1D6]"
                        : "text-[#FFF1D6]/80 hover:bg-[#40251B]/75 hover:text-[#E7B75B]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="rounded-full bg-[#E7B75B] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2B160F]">
                        Here
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
