"use client";

import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { navLinks } from "@/data/site";
import { cn } from "@/lib/cn";
import { EASE_OUT, SPRING_SOFT } from "@/lib/motion";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** Floating glass pill. Works over both the dark hero and light pages. */
export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.1 }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Primary"
          className="flex items-center justify-between rounded-full border border-white/10 bg-ink/90 py-2 pr-2 pl-5 text-white shadow-[0_10px_40px_-12px_rgb(11_29_49/0.55)] backdrop-blur-xl"
        >
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative block rounded-full px-4 py-2 text-[15px] transition-colors duration-200 ease-out",
                      active ? "text-white" : "text-white/65 hover:text-white",
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="nav-pill"
                        transition={SPRING_SOFT}
                        className="absolute inset-0 rounded-full bg-white/12"
                      />
                    ) : null}
                    <span className="relative">{link.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ButtonLink
              href="/contact"
              variant="accent"
              className="hidden lg:inline-flex"
            >
              Get a quote
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-full transition-[background-color,transform] duration-200 ease-out hover:bg-white/10 active:scale-[0.94] lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open ? (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, scale: 0.97, y: -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              style={{ transformOrigin: "top right" }}
              className="mt-2 rounded-3xl border border-white/10 bg-ink/92 p-3 text-white shadow-[0_20px_60px_-20px_rgb(11_29_49/0.7)] backdrop-blur-xl lg:hidden"
            >
              <ul className="flex flex-col">
                {navLinks.map((link) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-xl tracking-tight transition-colors duration-200",
                          active
                            ? "bg-white/10 text-white"
                            : "text-white/70 hover:bg-white/5 hover:text-white",
                        )}
                      >
                        {link.label}
                        {active ? (
                          <span className="size-2 rounded-full bg-signal" />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <ButtonLink
                href="/contact"
                variant="accent"
                size="lg"
                className="mt-2 w-full"
                onClick={() => setOpen(false)}
              >
                Get a quote
              </ButtonLink>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
