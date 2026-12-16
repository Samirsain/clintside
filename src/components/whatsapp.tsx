"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/site";

function WhatsAppMark() {
  return (
    <svg
      viewBox="0 0 32 32"
      width="30"
      height="30"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M27 15.5a11 11 0 0 1-16.5 9.6L4 27l1.8-6.2A11 11 0 1 1 27 15.5Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M12 9.7c-.4-.8-1-.8-1.5-.6-1 .4-1.7 1.5-1.6 2.8.2 3.9 5.5 9 9.5 9.1 1.4 0 2.6-.7 2.9-1.9.1-.5 0-.8-.4-1l-2.5-1.3c-.4-.2-.7-.1-1 .3l-.7.9c-.2.2-.4.2-.7.1-1.7-.7-3.3-2.1-4.2-3.6-.2-.3-.2-.6.1-.9l.7-.8c.2-.3.2-.6.1-.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function WhatsApp({
  locale,
  number,
}: {
  locale: Locale;
  number: string;
}) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const hi = locale === "hi";
  useEffect(() => {
    if (!open) return;
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  if (/^[1-9]\d{7,14}$/.test(number))
    return (
      <a
        className="wa"
        href={`https://wa.me/${number}`}
        aria-label={hi ? "WhatsApp par chat karein" : "Chat on WhatsApp"}
      >
        <WhatsAppMark />
      </a>
    );
  return (
    <aside className="waBox" aria-label="WhatsApp">
      {open && (
        <div className="waPanel" id="wa-status" role="status">
          <strong>WhatsApp</strong>
          <p dir="ltr">00000000</p>
          <small>
            {hi
              ? "Yeh number abhi active nahi hai."
              : "This number is not active yet."}
          </small>
        </div>
      )}
      <button
        ref={toggle}
        type="button"
        className="wa"
        aria-label={
          hi ? "WhatsApp contact dekhein" : "WhatsApp contact details"
        }
        aria-expanded={open}
        aria-controls={open ? "wa-status" : undefined}
        onClick={() => setOpen(!open)}
      >
        <WhatsAppMark />
      </button>
    </aside>
  );
}
