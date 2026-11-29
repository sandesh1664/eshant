import { externalLinkProps, socialLinks, type SocialLink } from "@/lib/social";

/** Official platform glyph rendered from its SVG path (inherits currentColor). */
export function SocialGlyph({ social, size = 16, className = "" }: { social: SocialLink; size?: number; className?: string }) {
  return (
    <svg
      role="img"
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
    >
      <path d={social.path} />
    </svg>
  );
}

type Variant = "nav" | "hero" | "footer" | "menu";

const variantStyles: Record<Variant, { list: string; link: string; size: number }> = {
  // header: tiny, hairline-free icons — sits inside the mix-blend nav
  nav: {
    list: "flex items-center gap-1",
    link: "grid h-8 w-8 place-items-center opacity-80 transition-[opacity,transform] duration-500 hover:-translate-y-0.5 hover:opacity-100",
    size: 13,
  },
  // hero: thin-bordered circular plates, 44px touch targets
  hero: {
    list: "flex flex-wrap items-center gap-2",
    link: "grid h-11 w-11 place-items-center rounded-full border border-bone/20 text-bone/80 transition-[border-color,color,background-color] duration-500 hover:border-champagne hover:bg-champagne hover:text-ink",
    size: 15,
  },
  footer: {
    list: "flex flex-wrap items-center gap-1",
    link: "grid h-11 w-11 place-items-center text-ash transition-colors duration-500 hover:text-champagne",
    size: 15,
  },
  menu: {
    list: "flex flex-wrap items-center gap-2",
    link: "grid h-11 w-11 place-items-center rounded-full border border-bone/20 text-bone transition-[border-color,color] duration-500 hover:border-champagne hover:text-champagne",
    size: 16,
  },
};

/** Icon-only row of all five profiles. */
export function SocialIcons({
  variant,
  className = "",
  label = "Arun KC on social media",
  links = socialLinks,
}: {
  variant: Variant;
  className?: string;
  label?: string;
  links?: SocialLink[];
}) {
  const v = variantStyles[variant];
  return (
    <ul className={`${v.list} ${className}`} aria-label={label}>
      {links.map((s) => (
        <li key={s.id}>
          <a href={s.url} {...externalLinkProps} aria-label={s.ariaLabel} title={s.cta} className={v.link} data-social={s.id}>
            <SocialGlyph social={s} size={v.size} />
          </a>
        </li>
      ))}
    </ul>
  );
}
