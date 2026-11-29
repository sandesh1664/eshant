"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useIntro } from "@/components/providers/Intro";
import { SocialGlyph } from "@/components/ui/Social";
import { externalLinkProps, whatsappContact } from "@/lib/social";

/**
 * Fixed WhatsApp contact — bottom-right, offset by the device safe areas
 * (requires `viewport-fit=cover`, set in app/layout.tsx).
 */
export function FloatingWhatsApp() {
  const { ready } = useIntro();
  const show = ready;

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          key="fab"
          href={whatsappContact.url}
          {...externalLinkProps}
          aria-label={whatsappContact.ariaLabel}
          data-social="whatsapp-floating"
          className="group fixed z-[92] flex h-14 items-center rounded-full border border-champagne/50 bg-ink text-bone shadow-[0_10px_40px_-12px_rgba(0,0,0,0.6)] transition-colors duration-500 hover:border-champagne hover:bg-bone hover:text-ink focus-visible:bg-bone focus-visible:text-ink"
          style={{
            right: "max(1rem, calc(env(safe-area-inset-right) + 0.75rem))",
            bottom: "max(1rem, calc(env(safe-area-inset-bottom) + 0.75rem))",
          }}
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.9 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <span className="grid h-14 w-14 shrink-0 place-items-center">
            <SocialGlyph social={whatsappContact} size={20} />
          </span>
          <span className="meta grid max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-[max-width,opacity,padding] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:max-w-[12rem] group-hover:pr-5 group-hover:opacity-100 group-focus-visible:max-w-[12rem] group-focus-visible:pr-5 group-focus-visible:opacity-100">
            {whatsappContact.cta}
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
