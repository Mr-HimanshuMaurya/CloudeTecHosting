"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { site } from "@/data/site";
import { EASE_OUT } from "@/lib/motion";

/** Floating WhatsApp shortcut, bottom-right on every page. */
export function WhatsAppFab() {
  return (
    <motion.a
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE_OUT, delay: 1.4 }}
      whileTap={{ scale: 0.94 }}
      className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgb(37_211_102/0.6)] transition-shadow duration-200 hover:shadow-[0_16px_36px_-6px_rgb(37_211_102/0.75)] sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="size-6" />
    </motion.a>
  );
}
