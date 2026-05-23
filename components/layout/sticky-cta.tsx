"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MessageCircle, Calendar, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function StickyCta() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && !dismissed && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", damping: 22, stiffness: 240 }}
          className={cn(
            "fixed z-40 bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full border border-navy/10 bg-ivory/95 backdrop-blur-md p-1.5 shadow-luxe",
            "sm:bottom-6"
          )}
        >
          <Link
            href="/book"
            className="inline-flex items-center gap-2 rounded-full bg-navy text-ivory text-sm font-medium px-4 py-2.5 hover:bg-navy-light transition-colors"
          >
            <Calendar className="h-4 w-4" />
            <span className="hidden sm:inline">Book Consultation</span>
            <span className="sm:hidden">Book</span>
          </Link>
          <a
            href={`https://wa.me/${siteConfig.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gold-gradient text-navy-dark text-sm font-medium px-4 py-2.5 hover:brightness-110 transition-all"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
          <button
            onClick={() => setDismissed(true)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-navy/50 hover:bg-beige hover:text-navy transition-colors"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
