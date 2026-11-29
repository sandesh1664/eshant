"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useIntro } from "@/components/providers/Intro";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { SocialIcons } from "@/components/ui/Social";
import { navItems, site, whatsappLink } from "@/lib/content";
import { externalLinkProps, whatsappContact } from "@/lib/social";

export function Nav() {
  const { ready } = useIntro();
  const { scrollTo, stop, start } = useSmoothScroll();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const firstLink = useRef<HTMLAnchorElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // active section tracking
  useEffect(() => {
    const ids = navItems.map((n) => n.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // mobile menu: lock scroll + keyboard
  useEffect(() => {
    if (!open) return;
    stop();
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => firstLink.current?.focus(), 350);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      start();
    };
  }, [open, stop, start]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    // allow the overlay to unlock scrolling before travelling
    setTimeout(() => scrollTo(href), open ? 450 : 0);
    history.replaceState(null, "", href);
  };

  return (
    <>
      <motion.header
        className="pointer-events-none fixed inset-x-0 top-0 z-[100] text-bone mix-blend-difference"
        initial={{ y: -40, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
      >
        <div className="shell flex items-center justify-between py-5 md:py-6">
          <a
            href="#top"
            onClick={(e) => go(e, "#top")}
            className="pointer-events-auto flex items-center gap-3"
            aria-label="Arun KC — back to cover"
          >
            <span className="display grid h-9 w-9 place-items-center border border-current text-[0.95rem] tracking-normal">
              {site.monogram}
            </span>
            <span className="meta hidden sm:inline">Arun KC</span>
          </a>

          <nav aria-label="Primary" className="pointer-events-auto hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-10">
              {navItems.map((item) => {
                const isActive = active === item.href.slice(1);
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => go(e, item.href)}
                      className="meta group relative inline-flex items-center gap-2 py-2"
                      aria-current={isActive ? "true" : undefined}
                    >
                      <span
                        className={`h-1 w-1 rounded-full bg-current transition-all duration-500 ${isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
                        aria-hidden
                      />
                      <span className="link-underline">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="pointer-events-auto flex items-center gap-5">
            <SocialIcons variant="nav" className="hidden lg:flex" label="Social profiles" />
            <span aria-hidden className="hidden h-4 w-px bg-current opacity-30 lg:block" />
            <a
              href={whatsappLink("Hello Arun, I would like to book you.")}
              target="_blank"
              rel="noopener noreferrer"
              className="meta hidden items-center gap-1.5 sm:inline-flex"
            >
              <span className="link-underline">Book</span>
              <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden />
            </a>
            <button
              ref={toggleRef}
              onClick={() => setOpen((v) => !v)}
              className="meta flex items-center gap-2 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span>{open ? "Close" : "Menu"}</span>
              {open ? <X size={18} strokeWidth={1.25} /> : <Menu size={18} strokeWidth={1.25} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[95] flex flex-col bg-ink text-bone lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="shell flex flex-1 flex-col justify-between pb-8 pt-28">
              <nav aria-label="Mobile">
                <ul className="flex flex-col">
                  {navItems.map((item, i) => (
                    <li key={item.href} className="overflow-hidden border-b hairline">
                      <motion.a
                        ref={i === 0 ? firstLink : undefined}
                        href={item.href}
                        onClick={(e) => go(e, item.href)}
                        className="flex items-baseline justify-between py-3"
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.06 }}
                      >
                        <span className="display text-[clamp(2.6rem,11vw,4.5rem)]">{item.label}</span>
                        <span className="meta text-ash">{String(i + 1).padStart(2, "0")}</span>
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </nav>
              <motion.div
                className="flex flex-col gap-5 pt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <SocialIcons variant="menu" label="Social profiles" />
                  <a
                    href={whatsappContact.url}
                    {...externalLinkProps}
                    aria-label={whatsappContact.ariaLabel}
                    className="meta inline-flex min-h-11 items-center gap-2 self-start text-champagne sm:self-auto"
                  >
                    {whatsappContact.cta} <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden />
                  </a>
                </div>
                <p className="meta text-ash">
                  {site.location} · {site.country} — {site.brand}
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
