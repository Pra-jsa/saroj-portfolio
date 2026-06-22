import { Instagram, Youtube, Facebook, Mail } from "lucide-react";
import { PROFILE, NAV_LINKS } from "../data/content";
import { TikTokIcon } from "./icons/TikTokIcon";

export default function Footer() {
  const year = new Date().getFullYear();

  const socials = [
    { icon: Mail, href: `mailto:${PROFILE.email}`, label: "Email" },
    { icon: Instagram, href: PROFILE.social.instagram.url, label: "Instagram" },
    { icon: TikTokIcon, href: PROFILE.social.tiktok.url, label: "TikTok" },
    { icon: Youtube, href: PROFILE.social.youtube1.url, label: "YouTube" },
    { icon: Facebook, href: PROFILE.social.facebook.url, label: "Facebook" },
  ];

  return (
    <footer className="relative border-t border-charcoal-border py-14">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <div>
            <a href="#top" className="font-display italic text-2xl text-ivory">
              Saroj Acharya
            </a>
            <p className="mt-2 text-sm text-smoke max-w-sm">
              Content Creator &middot; Videographer &middot; Photographer &middot; Digital Marketing Specialist
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[12px] uppercase tracking-[0.18em] text-smoke hover:text-wine-light transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={s.label}
                className="flex items-center justify-center w-10 h-10 rounded-full border border-charcoal-border text-smoke hover:text-wine-light hover:border-wine-light/40 transition-colors"
              >
                <s.icon size={16} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-charcoal-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-smoke">
            &copy; {year} Saroj Acharya. All rights reserved.
          </p>
          <p className="text-[11px] text-smoke">
            Available for brand collaborations &amp; promotions
          </p>
        </div>
      </div>
    </footer>
  );
}
