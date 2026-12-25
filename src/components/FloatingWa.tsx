"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { waLink } from "@/lib/wa";

/**
 * Tombol WhatsApp mengambang — muncul setelah melewati hero
 * agar tidak bersaing dengan CTA utama di atas.
 */
export function FloatingWa() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat WhatsApp ${siteConfig.brand.name}`}
      className={`fixed right-5 bottom-5 z-50 flex items-center gap-3 rounded-full bg-wa-500 py-3.5 pr-6 pl-4 font-semibold text-ink-950 shadow-[0_10px_36px_rgba(37,211,102,0.45)] transition-all duration-300 hover:scale-105 hover:bg-wa-400 sm:right-7 sm:bottom-7 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <span className="relative grid place-items-center">
        <span className="animate-ping-slow absolute inline-flex size-8 rounded-full bg-white/40" />
        <MessageCircle className="size-6" aria-hidden="true" />
      </span>
      <span className="hidden text-sm sm:inline">Konsultasi Gratis</span>
    </a>
  );
}
