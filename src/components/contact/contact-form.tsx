"use client";

import { ChevronDown, LoaderCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { EASE_OUT } from "@/lib/motion";

type Field = "name" | "email" | "service" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "success" | "error";

function validate(data: Record<string, string>): Errors {
  const errors: Errors = {};
  if (data.name.trim().length < 2) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
    errors.email = "Enter a valid email address, like you@company.com.";
  if (!services.some((s) => s.id === data.service))
    errors.service = "Pick the service you need.";
  if (data.message.trim().length < 10)
    errors.message = "Tell us a little about your setup (at least 10 characters).";
  return errors;
}

const fieldClass =
  "w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-base text-ink outline-none " +
  "placeholder:text-ink-soft/50 transition-[border-color,box-shadow] duration-200 ease-out " +
  "focus:border-azure focus:ring-4 focus:ring-azure/15 aria-[invalid=true]:border-red-500 aria-[invalid=true]:focus:ring-red-500/15";

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-[0.95rem] font-medium">
      {children}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-sm text-red-600">
      {message}
    </p>
  );
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const preselected =
    services.find((s) => s.id === searchParams.get("service"))?.id ?? "";

  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [sentName, setSentName] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // Move focus to the first field that needs fixing.
      const first = (["name", "email", "service", "message"] as Field[]).find(
        (f) => found[f],
      );
      const target = first ? form.elements.namedItem(first) : null;
      if (target instanceof HTMLElement) target.focus();
      return;
    }

    setStatus("sending");
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? "Something went wrong. Please try again.");
      setSentName(data.name.trim());
      setStatus("success");
      form.reset();
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : `Something went wrong. Email us at ${site.email}.`,
      );
      setStatus("error");
    }
  }

  return (
    <div className="rounded-3xl border border-line bg-white p-6 shadow-[0_30px_70px_-40px_rgb(11_29_49/0.35)] sm:p-9">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            role="status"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="flex min-h-[28rem] flex-col items-start justify-center"
          >
            <span className="grid size-16 place-items-center rounded-full bg-signal/15 text-signal">
              <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <motion.path
                  d="M5 12.5l4.5 4.5L19 7.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.2 }}
                />
              </svg>
            </span>
            <h2 className="mt-8 text-3xl font-semibold tracking-[-0.02em]">Message sent</h2>
            <p className="mt-3 max-w-sm text-lg leading-relaxed text-ink-soft">
              Thanks, {sentName} — someone from our team will reach out shortly.
            </p>
            <Button
              variant="outline"
              className="mt-8"
              onClick={() => setStatus("idle")}
            >
              Send another message
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <div>
              <Label htmlFor="name">Full name</Label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Umesh Yadav"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                className={fieldClass}
              />
              <FieldError id="name-error" message={errors.name} />
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                spellCheck={false}
                autoCapitalize="none"
                placeholder="you@company.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={fieldClass}
              />
              <FieldError id="email-error" message={errors.email} />
            </div>

            <div>
              <Label htmlFor="service">Which service do you need?</Label>
              <div className="relative">
                <select
                  id="service"
                  name="service"
                  defaultValue={preselected}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? "service-error" : undefined}
                  className={cn(fieldClass, "appearance-none pr-11")}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-ink-soft"
                />
              </div>
              <FieldError id="service-error" message={errors.service} />
            </div>

            <div>
              <Label htmlFor="message">Tell us about your setup</Label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="What are you running today, and what's not working?"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={cn(fieldClass, "resize-y")}
              />
              <FieldError id="message-error" message={errors.message} />
            </div>

            {/* Honeypot: real people never see or fill this. */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Website
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            {status === "error" && serverError ? (
              <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-[0.95rem] text-red-700">
                {serverError}
              </p>
            ) : null}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={status === "sending"}
              className="w-full sm:w-auto"
            >
              {status === "sending" ? (
                <>
                  <LoaderCircle className="size-5 animate-spin" />
                  Sending…
                </>
              ) : (
                "Send message"
              )}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
