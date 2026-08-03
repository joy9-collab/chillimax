import logo from "@/assets/chillmax-logo.jpg.asset.json";
import { GoldDivider } from "./Decor";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Budget Meals", href: "#budget-meals" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const hours = [
  { day: "Monday – Thursday", time: "09:00 – 22:00" },
  { day: "Friday – Saturday", time: "09:00 – 00:00" },
  { day: "Sunday", time: "09:00 – 20:00" },
];

const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "TikTok", href: "https://tiktok.com" },
  { label: "Facebook", href: "https://facebook.com" },
];

export function Footer() {
  return (
    <footer className="wood-texture pt-20 pb-10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <img
              src={logo.url}
              alt="Chillmax Restaurant logo"
              loading="lazy"
              width={160}
              height={160}
              className="h-32 w-32 rounded-full object-cover ring-1 ring-gold/50"
            />
            <p className="script mt-5 text-3xl text-gold">Enjoy the vibe</p>
            <p className="mt-3 max-w-xs text-sm text-cream/65">
              37 Retief Street, Potchefstroom · 071 610 0247
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="eyebrow text-gold">Explore</h2>
            <ul className="mt-5 space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-cream/75 transition-colors duration-300 hover:text-gold"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-gold">Opening Hours</h2>
            <ul className="mt-5 space-y-3 text-sm text-cream/75">
              {hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span>{h.day}</span>
                  <span className="text-cream">{h.time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-full border border-cream/20 px-4 py-2 text-xs text-cream/80 transition-colors duration-500 hover:border-gold hover:text-gold"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <GoldDivider className="mt-14" />

        <p className="mt-8 text-center text-xs text-cream/50">
          © {new Date().getFullYear()} Chillmax Restaurant &amp; Bar. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
