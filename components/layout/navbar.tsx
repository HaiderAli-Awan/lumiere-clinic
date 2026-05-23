"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronDown, Phone, MessageCircle, Calendar } from "lucide-react";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import { dentistryServices, aestheticServices } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-ivory/85 backdrop-blur-md border-b border-navy/5 shadow-soft"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {siteConfig.nav.map((item) =>
            "children" in item && item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <button
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-navy/80 hover:text-navy transition-colors",
                    pathname.startsWith("/services") && "text-navy"
                  )}
                  aria-expanded={megaOpen}
                  aria-haspopup="menu"
                >
                  {item.label}
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
                      megaOpen && "rotate-180"
                    )}
                  />
                </button>
                <AnimatePresence>
                  {megaOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-1/2 top-full -translate-x-1/2 pt-4"
                      role="menu"
                    >
                      <MegaMenu />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "text-navy"
                    : "text-navy/70 hover:text-navy"
                )}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button asChild variant="ghost" size="sm">
            <a href={`tel:${siteConfig.contact.phoneRaw}`}>
              <Phone className="h-4 w-4" />
              <span className="hidden xl:inline">{siteConfig.contact.phone}</span>
            </a>
          </Button>
          <Button asChild variant="gold" size="sm">
            <Link href="/book">
              <Calendar className="h-4 w-4" />
              Book Consultation
            </Link>
          </Button>
        </div>

        {/* Mobile button */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-navy hover:bg-beige transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-ivory border-t border-navy/5 overflow-y-auto"
          >
            <div className="px-5 py-8 space-y-1">
              {siteConfig.nav.map((item) =>
                "children" in item && item.children ? (
                  <MobileServicesGroup key={item.label} />
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      "block rounded-2xl px-4 py-3 font-display text-xl transition-colors",
                      pathname === item.href
                        ? "bg-beige text-navy"
                        : "text-navy/80 hover:bg-beige/60"
                    )}
                  >
                    {item.label}
                  </Link>
                )
              )}
              <div className="pt-6 space-y-3">
                <Button asChild variant="gold" size="lg" className="w-full">
                  <Link href="/book">
                    <Calendar className="h-4 w-4" />
                    Book Consultation
                  </Link>
                </Button>
                <div className="grid grid-cols-2 gap-3">
                  <Button asChild variant="outline" size="default" className="w-full">
                    <a href={`tel:${siteConfig.contact.phoneRaw}`}>
                      <Phone className="h-4 w-4" /> Call
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="default" className="w-full">
                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4" /> WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function MegaMenu() {
  return (
    <div className="w-[700px] rounded-3xl border border-navy/10 bg-ivory shadow-luxe overflow-hidden">
      <div className="grid grid-cols-2 divide-x divide-navy/5">
        <div className="p-6">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-gold-dark">
            Advanced Dentistry
          </p>
          <ul className="space-y-1">
            {dentistryServices.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/dentistry#${s.slug}`}
                  className="flex items-start gap-3 rounded-xl p-2.5 -mx-2.5 hover:bg-beige/60 transition-colors group"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-beige text-gold-dark group-hover:bg-gold/15 transition-colors">
                    <s.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-navy">{s.title}</p>
                    <p className="text-xs text-navy/55 line-clamp-1 mt-0.5">
                      {s.shortDescription}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/services/dentistry"
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-navy hover:text-gold-dark transition-colors"
          >
            View all dentistry services →
          </Link>
        </div>
        <div className="p-6 bg-beige/30">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-gold-dark">
            Aesthetic Medicine
          </p>
          <ul className="space-y-1">
            {aestheticServices.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/aesthetic#${s.slug}`}
                  className="flex items-start gap-3 rounded-xl p-2.5 -mx-2.5 hover:bg-ivory transition-colors group"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ivory text-gold-dark group-hover:bg-gold/15 transition-colors">
                    <s.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-navy">{s.title}</p>
                    <p className="text-xs text-navy/55 line-clamp-1 mt-0.5">
                      {s.shortDescription}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/services/aesthetic"
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-navy hover:text-gold-dark transition-colors"
          >
            View all aesthetic services →
          </Link>
        </div>
      </div>
    </div>
  );
}

function MobileServicesGroup() {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-3 font-display text-xl text-navy/80 hover:bg-beige/60 rounded-2xl transition-colors"
        aria-expanded={open}
      >
        Services
        <ChevronDown
          className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
        />
      </button>
      {open && (
        <div className="pl-4 py-1 space-y-0.5">
          <Link
            href="/services/dentistry"
            className="block px-4 py-2 text-base text-navy/70 hover:text-navy rounded-xl hover:bg-beige/40"
          >
            Advanced Dentistry
          </Link>
          <Link
            href="/services/aesthetic"
            className="block px-4 py-2 text-base text-navy/70 hover:text-navy rounded-xl hover:bg-beige/40"
          >
            Aesthetic Medicine
          </Link>
        </div>
      )}
    </div>
  );
}
