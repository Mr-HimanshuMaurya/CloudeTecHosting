"use client";

import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { services } from "@/data/services";
import { cn } from "@/lib/cn";
import { EASE_IN_OUT } from "@/lib/motion";

/**
 * Accordion of all services — one open at a time.
 * Supports deep links: /services#cctv opens and scrolls to that row.
 */
export function ServiceList() {
  const [openId, setOpenId] = useState<string | null>(services[0].id);

  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.slice(1);
      if (!services.some((s) => s.id === id)) return;
      requestAnimationFrame(() => {
        setOpenId(id);
        document.getElementById(id)?.scrollIntoView({ block: "start" });
      });
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <ul className="border-t border-line">
      {services.map((service) => {
        const isOpen = openId === service.id;
        const triggerId = `${service.id}-trigger`;
        const panelId = `${service.id}-panel`;

        return (
          <li key={service.id} id={service.id} className="scroll-mt-28 border-b border-line">
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                data-open={isOpen}
                onClick={() => {
                  setOpenId(isOpen ? null : service.id);
                  // Keep the URL shareable: /services#cctv reopens this row.
                  window.history.replaceState(
                    null,
                    "",
                    isOpen ? window.location.pathname : `#${service.id}`,
                  );
                }}
                className="group flex w-full items-center gap-5 py-7 text-left sm:gap-8 sm:py-9"
              >
                <span className="hidden w-16 shrink-0 text-sm text-ink-soft/70 tabular-nums sm:block">
                  {service.index}
                </span>
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-mist text-azure transition-[background-color,color] duration-300 ease-out group-hover:bg-ink group-hover:text-sky group-data-[open=true]:bg-ink group-data-[open=true]:text-sky">
                  <service.icon className="size-6" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-[clamp(1.3rem,2.5vw,1.95rem)] leading-tight font-semibold tracking-[-0.02em]">
                    {service.name}
                  </span>
                  <span className="mt-1.5 block text-ink-soft sm:text-lg">
                    {service.short}
                  </span>
                </span>
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition-[background-color,border-color,color] duration-300 ease-out group-hover:border-ink group-data-[open=true]:border-ink group-data-[open=true]:bg-ink group-data-[open=true]:text-white">
                  <Plus
                    className={cn(
                      "size-5 transition-transform duration-300 ease-out",
                      isOpen && "rotate-45",
                    )}
                  />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  key="panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE_IN_OUT }}
                  className="overflow-hidden"
                >
                  <div className="pb-9 pl-[4.25rem] sm:pb-11 sm:pl-44">
                    <p className="max-w-2xl text-lg leading-relaxed text-ink-soft">
                      {service.detail}
                    </p>
                    <ButtonLink
                      href={`/contact?service=${service.id}`}
                      variant="primary"
                      className="mt-6"
                    >
                      Ask about {service.name}
                    </ButtonLink>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
