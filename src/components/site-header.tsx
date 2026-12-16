"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mainNav } from "@/lib/site";

export function SiteHeader() {
  return <HeaderView pathname={usePathname()} />;
}

/** Rendered directly (pathname=null) as the Suspense fallback, so the static shell still has a working header. */
export function HeaderView({ pathname }: { pathname: string | null }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  // Lock page scroll only while the mobile menu is open; Escape closes it and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const links = mainNav.map(({ href, label }) => {
    const current = pathname === href || Boolean(pathname?.startsWith(`${href}/`));
    return (
      <li key={href}>
        <Link href={href} aria-current={current ? "page" : undefined} onClick={close}>
          {label}
        </Link>
      </li>
    );
  });

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="wordmark" aria-label="ÉLAN, home" onClick={close}>
          ÉLAN.
        </Link>
        <nav aria-label="Main" className="site-nav">
          <ul>{links}</ul>
        </nav>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="mobile-nav" aria-label="Main" className="mobile-nav" hidden={!open}>
        <ul className="container">{links}</ul>
      </nav>
    </header>
  );
}
